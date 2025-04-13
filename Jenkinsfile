pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'vignesh1773/sample-webapp'
        EC2_IP = '65.0.24.241'  // Replace with your EC2 instance's public IP
        SSH_KEY_PATH = '/Sample-webapp/Sample-Webapp-key.pem'  // Linux-style path for EC2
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
                script {
                    sh """
                        ssh -o StrictHostKeyChecking=no -i ${SSH_KEY_PATH} ec2-user@${EC2_IP} << 'EOF'
                            docker pull ${DOCKER_IMAGE}
                            docker stop sample-webapp || true
                            docker rm sample-webapp || true
                            docker run -d --name sample-webapp -p 80:80 ${DOCKER_IMAGE}
                        EOF
                    """
                }
            }
        }
    }
}
