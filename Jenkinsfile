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

        stage('Install Dependencies') {
            steps {
                bat "npm install"
            }
        }

        stage('Code Lint') {
            steps {
                bat "npx eslint . --fix"
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    bat "docker build -t %IMAGE_NAME%:%IMAGE_TAG% ."
                }
            }
        }



        stage('List Docker Images') {
            steps {
                bat "docker images"
            }
        }

        stage('Run Docker Image') {
            steps {
                bat "docker run -d --name myapp-container -p 4000:4000 %IMAGE_NAME%:%IMAGE_TAG%"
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

// Echo is Groovy Script so we can use there ${}
// For %IMAGE_NAME% Jenkins sends the entire line to Windows CMD