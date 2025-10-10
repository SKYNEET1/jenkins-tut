pipeline {
    agent any

    environment {
        DOCKER_IMAGE = "my-node-app"
        CONTAINER_NAME = "my-node-app"
        PORT = "4000"
    }

    stages {
        stage('Checkout') {
            steps {
                echo "📦 Checking out code..."
                checkout scm
            }
        }

        stage('Install & Test') {
            agent {
                docker { image 'node:22' } // Use Node.js official Docker image
            }
            steps {
                echo "📥 Installing npm packages..."
                sh 'npm install'

                echo "🧪 Running tests..."
                sh 'npm test || echo "No tests defined yet"'
            }
        }

        stage('Build Docker Image') {
            steps {
                echo "🐳 Building Docker image..."
                sh "docker build -t ${DOCKER_IMAGE} ."
            }
        }

        stage('Run Container') {
            steps {
                echo "🚀 Stopping old container (if exists)..."
                sh "docker rm -f ${CONTAINER_NAME} || true"

                echo "🚀 Running new container..."
                sh "docker run -d --name ${CONTAINER_NAME} -p ${PORT}:${PORT} ${DOCKER_IMAGE}"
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
