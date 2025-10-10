pipeline {
    agent any

    environment {
        IMAGE_NAME = "nodejs-app"
        CONTAINER_NAME = "nodejs-app-container"
        PORT = "4000"  // Change if your app uses a different port
    }

    stages {
        stage('Clone Repo') {
            steps {
                echo "📦 Cloning repository..."
                git branch: 'main', url: 'https://github.com/SKYNEET1/jenkins-tut.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                echo "🐳 Building Docker image..."
                sh "docker build -t ${IMAGE_NAME}:latest ."
            }
        }

        stage('List Docker Images') {
            steps {
                echo "🖼️ Listing Docker images..."
                sh "docker images | grep ${IMAGE_NAME}"
            }
        }

        stage('Run Container') {
            steps {
                echo "🚀 Stopping old container (if exists)..."
                sh "docker rm -f ${CONTAINER_NAME} || true"

                echo "🚀 Running new container..."
                sh "docker run -d --name ${CONTAINER_NAME} -p ${PORT}:${PORT} ${IMAGE_NAME}:latest"
            }
        }
    }

    post {
        success {
            echo "✅ Build & Deployment successful!"
        }
        failure {
            echo "❌ Build failed. Check logs."
        }
    }
}
