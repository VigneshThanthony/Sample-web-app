
pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'vignesh1773/sample-webapp'
        EC2_IP = '65.0.24.241'  // Replace with your EC2 instance's public IP
        SSH_KEY_PATH = 'C:\Users\HP\Downloads\Login360\Sample-Webapp-key.pem'  // Path to your private key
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
                    docker.withRegistry('https://index.docker.io/v1/', 'dockerhub-credentials') {
                        docker.image(DOCKER_IMAGE).push()
                    }
                }
            }
        }

        stage('Deploy to EC2') {
            steps {
                script {
                    // SSH into EC2 and pull the Docker image
                    sh """
                        ssh -o StrictHostKeyChecking=no -i ${SSH_KEY_PATH} ec2-user@${65.0.24.241} << 'EOF'
                            docker pull ${DOCKER_IMAGE}
                            docker run -d -p 80:80 ${DOCKER_IMAGE}
                        EOF
                    """
                    echo "Deployment to EC2 complete!"
                // Add deployment script here
                echo "Deploying to EC2..."
                // For example, you can SSH into your EC2 and run Docker commands to pull and run the image
            }
        }
    }
}
