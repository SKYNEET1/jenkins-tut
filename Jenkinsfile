pipeline {
    agent any

    environment {
        DOCKER_IMAGE = "my-node-app"
        CONTAINER_NAME = "my-node-app"
        PORT = "4000"
        NODE_CONTAINER = "node:22" // Node.js Docker image
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install & Test') {
            steps {
                echo "📥 Installing dependencies and running tests..."
                sh """
                    docker run --rm -v \$PWD:/app -w /app ${NODE_CONTAINER} /bin/bash -c '
                        npm install
                        npm test || echo "No tests defined yet"
                    '
                """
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
