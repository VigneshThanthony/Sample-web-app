pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'vignesh1773/sample-webapp'
    }

    stages {
        stage('Clone Repository') {
            steps {
                git credentialsId: 'github-token-id', url: 'https://github.com/VigneshThanthony/sample-webapp.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    // Build the Docker image using the repository content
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

        stage('Build Docker Image') {
    steps {
        script {
            docker.build("vigneshdockerhub/sample-webapp") // Build the Docker image
        }
    }
}

stage('Push to DockerHub') {
    steps {
        script {
            docker.withRegistry('https://index.docker.io/v1/', 'dockerhub-creds-id') {
                docker.image("vigneshdockerhub/sample-webapp").push() // Push to DockerHub
            }
        }
    }
}

stage('Deploy to EC2') {
    steps {
        script {
            // SSH into EC2 instance and deploy
            sh """
                ssh -o StrictHostKeyChecking=no -i /home/user/.ssh/Sample-Webapp-key.pem ec2-user@65.0.24.241 << EOF
                docker pull vigneshdockerhub/sample-webapp  // Pull the image from DockerHub
                docker run -d -p 80:80 vigneshdockerhub/sample-webapp  // Run the container
                EOF
            """
        }
    }
}



