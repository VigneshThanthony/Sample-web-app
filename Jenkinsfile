pipeline {
    agent any

    environment {
        DOCKER_IMAGE = "vignesh1773/sample-webapp"
        DOCKERHUB_CREDENTIALS = "dockerhub-creds" // Jenkins credential ID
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
                    sh 'docker build -t $DOCKER_IMAGE .'
                }
            }
        }

        stage('Push to DockerHub') {
            steps {
                script {
                    docker.withRegistry('https://index.docker.io/v1/', DOCKERHUB_CREDENTIALS) {
                        sh 'docker push $DOCKER_IMAGE'
                    }
                }
            }
        }

        stage('Deploy to EC2') {
            steps {
                sshagent(credentials: ['ec2-ssh-key']) {
                    sh """
                    ssh -o StrictHostKeyChecking=no ec2-user@65.0.24.241 '
                        docker rm -f sample-web-app || true &&
                        docker pull $DOCKER_IMAGE &&
                        docker run -d -p 80:80 --name sample-web-app $DOCKER_IMAGE
                    '
                    """
                }
            }
        }
    }
}
