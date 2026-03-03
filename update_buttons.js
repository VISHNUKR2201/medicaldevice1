const fs = require('fs');
let html = fs.readFileSync('e:\\medical\\home2.html', 'utf8');

// Advanced button href replacer without breaking resources
html = html.replace(/href="([^"]*)"/g, (match, url) => {
    // Keep exact section anchors, styles, cdns, scripts, tel, mailto, etc.
    if (url.includes('.css') ||
        url.includes('.webp') ||
        url.includes('.jpg') ||
        url.startsWith('http') ||
        url.startsWith('https') ||
        url.startsWith('mailto:') ||
        url.startsWith('tel:') ||
        url === 'index.html' ||
        url.startsWith('#')) {
        return match;
    }
    // We want to replace href="#" and href="home1404.html" and any other local urls that point to old pages
    // with home2404.html
    return 'href="home2404.html"';
});

// Update all forms to submit to 404
html = html.replace(/action="([^"]*)"/g, 'action="home2404.html"');

fs.writeFileSync('e:\\medical\\home2.html', html);
console.log('Update HTML complete!');
