const fs = require('fs');
const fsp = fs.promises;
const path = require('path');
const yaml = require('js-yaml');
const merge = require('object-assign-deep');
const {DATA_DIR, IS_PROD} = require('./consts');

const commonData = yaml.load(fs.readFileSync(path.join(DATA_DIR, 'common.yaml')));

exports.getPageContext = async function getPageContext(file) {
    const baseName = file.basename;
    const pageName = baseName.substring(0, baseName.lastIndexOf('.'));

    const templatePath = path.join(DATA_DIR, 'pages', `${pageName}.yaml`);
    const pageData = yaml.load(await fsp.readFile(templatePath));
    const context = merge({}, commonData, pageData);
    context.addMetrika = IS_PROD;

    if (context.techTalks) {
        context.techTalks = await handleVideoLinkList(context.techTalks);
    }
    return {pageName, context};
};
