
export const config = {
    browser: 'chromium',
    headless: false,

    // Salesforce QA URL
    baseURL: 'https://nmsc-entryforms--nmscqa.sandbox.my.salesforce.com/',

    // Salesforce Credentials
    username:'Your username',
    password:'Your Password',

    // Timeout
    defaultTimeout: 30000,
    navigationTimeout: 60000,

    // Salesforce JWT Authentication
    jwt: {
        clientId: '3MVG9zNEjUHDE8.X7X4sIEGpbMpIBKpOnmFeRP9DEGo1qvmCi0V933wMIw6bSKCjHLD9SvkhcNqDZYQyv4RYW',
        loginUrl: 'https://nmsc-entryforms--nmscqa.sandbox.my.salesforce.com',
        privateKeyPath: 'certificates/salesforce-jwt.key',
        username: 'Your username'
    }
};