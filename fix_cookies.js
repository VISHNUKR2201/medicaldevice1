const fs = require('fs');
const path = require('path');
const dir = 'e:\\medical';

function processFile(filePath) {
    if (!filePath.endsWith('.html')) return;
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace CodePen SplitText CDN with local
    content = content.replace(/https:\/\/assets\.codepen\.io\/16327\/SplitText3\.min\.js/g, 'assets/SplitText3.min.js');
    
    fs.writeFileSync(filePath, content);
    console.log('Processed', filePath);
}

fs.readdirSync(dir).forEach(file => processFile(path.join(dir, file)));
