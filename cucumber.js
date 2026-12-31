module.exports = {
    default: {
        requireModule: ['tsx/cjs'],
        paths: ['features/**/*.feature'],
        require: [
            'tests/support/**/*.ts',
            'tests/step-definitions/**/*.ts'
        ],
        format: [
            'pretty',
            'summary',
            ['html', 'reports/cucumber-report.html'],
            ['json', 'reports/cucumber-report.json']
        ]
    }
};