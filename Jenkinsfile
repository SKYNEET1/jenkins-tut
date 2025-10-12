pipeline {
    agent any

    environment {
        IMAGE_NAME = "myapp-image"
        IMAGE_TAG = "latest"
    }

    stages {
        stage('Clone Repo') {
            steps {
                git branch: 'main', url: 'https://github.com/SKYNEET1/jenkins-tut'
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    sh "docker build -t ${IMAGE_NAME}:${IMAGE_TAG} ."
                }
            }
        }

        stage('List Docker Images') {
            steps {
                sh "docker images"
            }
        }
    }

    post {
        success {
            echo "✅ Docker image built successfully: ${IMAGE_NAME}:${IMAGE_TAG}"
        }
        failure {
            echo "❌ Build failed!"
        }
    }
}
