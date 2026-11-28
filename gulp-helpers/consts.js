const path = require('path');

exports.IS_PROD = process.env.NODE_ENV === 'prod';

const PROJECT_DIR = path.resolve(path.join(path.dirname(__filename), '..'));
exports.PROJECT_DIR = PROJECT_DIR;

exports.DATA_DIR = path.join(PROJECT_DIR, 'data');
exports.SRC_DIR = path.join(PROJECT_DIR, 'src');
exports.ASSET_DIR = path.join(PROJECT_DIR, 'src', 'assets');
exports.STORY_COVERS_DIR = path.join(exports.ASSET_DIR, 'story-covers');
exports.LAYOUT_FILE = path.join(PROJECT_DIR, 'src', 'templates', 'layout', 'main.hbs');
exports.BUILD_DIR = path.join(PROJECT_DIR, 'build');
