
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
                // Add deployment script here
                echo "Deploying to EC2..."
                // For example, you can SSH into your EC2 and run Docker commands to pull and run the image
            }
        }
    }
}
