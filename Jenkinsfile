pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'vignesh1773/sample-webapp'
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
                    docker.build("${DOCKER_IMAGE}")
                }
            }
        }

        stage('Push to DockerHub') {
            steps {
                script {
                    docker.withRegistry('https://index.docker.io/v1/', 'dockerhub-credentials') {
                        docker.image("${DOCKER_IMAGE}").push()
                    }
                }
            }
        }

        stage('Deploy to EC2') {
            steps {
                echo 'Deploying to EC2...'
                sshagent(['ec2-ssh-key']) {
                    sh '''
                        ssh -o StrictHostKeyChecking=no ec2-user@65.0.24.241 << 'EOF'
                        docker pull vignesh1773/sample-webapp:latest
                        docker stop sample-webapp || true
                        docker rm sample-webapp || true
                        docker run -d --name sample-webapp -p 80:3000 vignesh1773/sample-webapp:latest
                        EOF
                    '''
                }
            }
        }
    }
}
