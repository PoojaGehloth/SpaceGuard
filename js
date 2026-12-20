pipeline {
    agent any

    tools {
        maven 'Maven'
        jdk 'JDK25'
    }

    stages {

        // Stage 1: Checkout source code
        stage('Checkout') {
            steps {
                slackSend(
                    channel: 'C0CP1FS9P5L',
                    color: '#439FE0',
                    message: "🚀 *STARTED:* Job `${env.JOB_NAME}` [#${env.BUILD_NUMBER}] has started.\n<${env.BUILD_URL}|View Build>"
                )

                git branch: 'main',
                    url: 'https://github.com/PoojaGehloth/venn.git',
                    credentialsId: 'Github-Token'

                echo 'Source code downloaded successfully'
            }
        }

        // Stage 2: Build the application
        stage('Build') {
            steps {
                bat 'mvn clean compile'
            }
        }

        // Stage 3: Execute test cases
        stage('Test') {
            steps {
                bat 'mvn test'
            }
        }

        // Stage 4: Package the application
        stage('Package') {
            steps {
                bat 'mvn package'
            }
        }

        // Stage 5: Run the application
        stage('Run Application') {
            steps {
                bat 'mvn exec:java -Dexec.mainClass="com.example.app.App"'
            }
        }
    }

    post {
        success {
            slackSend(
                channel: 'C0CP1FS9P5L',
                color: 'good',
                message: "✅ *SUCCESS:* Job `${env.JOB_NAME}` [#${env.BUILD_NUMBER}] built and ran successfully.\n<${env.BUILD_URL}|View Build>"
            )
        }
        failure {
            slackSend(
                channel: 'C0CP1FS9P5L',
                color: 'danger',
                message: "❌ *FAILURE:* Job `${env.JOB_NAME}` [#${env.BUILD_NUMBER}] failed.\n<${env.BUILD_URL}console|View Console Logs>"
            )
        }
        unstable {
            slackSend(
                channel: 'C0CP1FS9P5L',
                color: 'warning',
                message: "⚠️ *UNSTABLE:* Job `${env.JOB_NAME}` [#${env.BUILD_NUMBER}] finished with test warnings or failures.\n<${env.BUILD_URL}|View Build>"
            )
        }
    }
}
