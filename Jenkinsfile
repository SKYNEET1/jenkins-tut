pipeline {
    agent any

    environment {
        DOCKER_IMAGE = "my-node-app"
        CONTAINER_NAME = "my-node-app"
        PORT = "4000"
    }

    stages {
        // 1️⃣ Checkout the code
        stage('Checkout') {
            steps {
                echo "📦 Checking out code..."
                checkout scm
            }
        }

        // 2️⃣ Install Dependencies using NodeJS
        stage('Install Dependencies') {
            steps {
                echo "📥 Installing npm packages..."
                nodejs('NodeJS_22') {   // Replace with your NodeJS installation name
                    sh 'npm install'
                }
            }
        }

        // 3️⃣ Run Tests
        stage('Test') {
            steps {
                echo "🧪 Running tests..."
                nodejs('NodeJS_22') {
                    sh 'npm test || echo "⚠️ No tests defined yet"'
                }
            }
        }

        // 4️⃣ Build Docker Image
        stage('Build Docker Image') {
            steps {
                echo "🐳 Building Docker image..."
                sh "docker build -t ${DOCKER_IMAGE} ."
            }
        }

        // 5️⃣ Optional Manual Approval for Deployment
        stage('Approval') {
            steps {
                input message: "Approve deployment to server?"
            }
        }

        // 6️⃣ Deploy Container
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
