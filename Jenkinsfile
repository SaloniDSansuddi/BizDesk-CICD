
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'BizDesk source code downloaded'
            }
        }

        stage('Build') {
            steps {
                bat 'docker build -t bizdesk-app .'
            }
        }

        stage('Test') {
            steps {
                bat '''
                    docker rm -f bizdesk-test 2>nul
                    docker run -d --name bizdesk-test bizdesk-app
                    timeout /t 3
                    docker inspect -f "{{.State.Running}}" bizdesk-test
                    docker rm -f bizdesk-test
                '''
            }
        }

        stage('Deploy') {
            steps {
                bat '''
                    docker rm -f bizdesk-app 2>nul
                    docker run -d --name bizdesk-app -p 8081:80 bizdesk-app
                '''
            }
        }

        stage('Verify') {
            steps {
                bat 'docker ps'
                echo 'BizDesk deployment completed!'
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: BizDesk CI/CD Pipeline completed!'
        }
        failure {
            echo 'FAILED: Check Console Output!'
        }
    }
}
