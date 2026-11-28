const js = require('@eslint/js');
const google = require('eslint-config-google');
const globals = require('globals');

module.exports = [
    js.configs.recommended,
    {
        languageOptions: {
            sourceType: 'commonjs',
            globals: {...globals.browser, ...globals.node},
        },
        rules: {
            ...google.rules,
            'indent': ['error', 4],
            'max-len': ['error', 120],
            'require-jsdoc': 'off',
            'valid-jsdoc': 'off',
        },
    },
];
