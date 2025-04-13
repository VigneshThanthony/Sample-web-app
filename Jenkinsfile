pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'vigneshdockerhub/sample-webapp'
    }

    stages {
        stage('Clone Repository') {
            steps {
                git credentialsId: 'github-token-id', url: 'https://github.com/VigneshThanthony/Sample-web-app.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    docker.build(DOCKER_IMAGE)
                }
            }
        }

        stage('Push to DockerHub') {
            steps {
                script {
                    docker.withRegistry('https://index.docker.io/v1/', 'dockerhub-creds-id') {
                        docker.image(DOCKER_IMAGE).push()
                    }
                }
            }
        }

        stage('Deploy to EC2') {
            steps {
                script {
                    sh '''
                    echo "Deploying to EC2..."
                    ssh -o StrictHostKeyChecking=no -i /path/to/your-key.pem ec2-user@<EC2_PUBLIC_IP> << EOF
                      docker pull vigneshdockerhub/sample-webapp
                      docker stop sample-webapp || true
                      docker rm sample-webapp || true
                      docker run -d -p 80:80 --name sample-webapp vigneshdockerhub/sample-webapp
                    EOF
                    '''
                }
            }
        }
    }
}
