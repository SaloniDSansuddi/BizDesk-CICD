
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'BizDesk source code is ready'
            }
        }

        stage('Build') {
            steps {
                sh 'docker build -t bizdesk-app .'
            }
        }

        stage('Test') {
            steps {
                sh '''
                    docker rm -f bizdesk-test || true

                    docker run -d --name bizdesk-test bizdesk-app

                    sleep 3

                    docker exec bizdesk-test wget -q --spider http://localhost/

                    docker rm -f bizdesk-test
                '''
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    docker rm -f bizdesk-app || true

                    docker run -d \
                    --name bizdesk-app \
                    -p 8081:80 \
                    --restart unless-stopped \
                    bizdesk-app
                '''
            }
        }
    }

    post {
        success {
            echo 'BizDesk deployed successfully!'
        }

        failure {
            echo 'BizDesk deployment failed!'
        }
    }
}
