const fs = require('fs');
const path = require('path');

const replacements = [
    { regex: /Vadhaiyaan/g, replace: 'SharpTechWedding Events' },
    { regex: /vadhaiyaan\.com/g, replace: 'sharptechweddings.com' },
    { regex: /vadhaiyaan/gi, replace: 'sharptechweddings' }, // lower case instances (like urls, handles)
    { regex: /https:\/\/instagram\.com\/sharptechweddings/g, replace: 'https://www.instagram.com/sharptechweddings?igsh=Z244ZjF0eDhwNnRk' },
    { regex: /\+91 98115 67604/g, replace: '+91 79761 56059' },
    { regex: /\+919811567604/g, replace: '+917976156059' },
    { regex: /919811567604/g, replace: '917976156059' },
    { regex: /\/logo-v2\.png/g, replace: '/sharp_logo.jpeg' },
    { regex: /VADHAIYAAN/g, replace: 'SHARPTECHWEDDING EVENTS' }
];

function walkSync(dir, filelist = []) {
    fs.readdirSync(dir).forEach(file => {
        const filepath = path.join(dir, file);
        if (fs.statSync(filepath).isDirectory()) {
            filelist = walkSync(filepath, filelist);
        } else {
            if (filepath.endsWith('.jsx') || filepath.endsWith('.js') || filepath.endsWith('.html') || filepath.endsWith('.css')) {
                filelist.push(filepath);
            }
        }
    });
    return filelist;
}

const files = walkSync(path.join(__dirname, 'src'));
files.push(path.join(__dirname, 'index.html'));

let changedCount = 0;

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    replacements.forEach(({ regex, replace }) => {
        content = content.replace(regex, replace);
    });

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        changedCount++;
        console.log(`Updated: ${file}`);
    }
});

console.log(`\nFinished updating ${changedCount} files.`);
