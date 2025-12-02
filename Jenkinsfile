pipeline {
    agent any

    environment {
        DB_CONNECTION = 'sqlite'
        DB_DATABASE = 'database/database.sqlite'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('backend') {
                    sh 'composer install --no-interaction --prefer-dist'
                    sh 'cp .env.example .env'
                    sh 'php artisan key:generate'
                }
            }
        }

        stage('Setup Database') {
            steps {
                dir('backend') {
                    sh 'mkdir -p database'
                    sh 'touch database/database.sqlite'
                    sh 'php artisan migrate --force'
                }
            }
        }

        stage('Test') {
            steps {
                dir('backend') {
                    sh 'php artisan test'
                }
            }
        }
    }
}
