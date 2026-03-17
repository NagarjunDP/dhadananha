const fs = require('fs');
const path = require('path');

const replacements = [
    { regex: /SharpTechWedding Events/g, replace: 'Dhada Nanha' },
    { regex: /SharpTech Weddings/g, replace: 'Dhada Nanha' },
    { regex: /SharpTechWeddings/g, replace: 'Dhada Nanha' },
    { regex: /sharptechweddings\.com/g, replace: 'dhadananha.com' },
    { regex: /sharptechweddings/gi, replace: 'dhadananha' },
    { regex: /https:\/\/www\.instagram\.com\/sharptechweddings\?igsh=Z244ZjF0eDhwNnRk/g, replace: 'https://www.instagram.com/dhada_nanha/' },
    { regex: /\+91 79761 56059/g, replace: '+91 7087450442' },
    { regex: /\+917976156059/g, replace: '+917087450442' },
    { regex: /917976156059/g, replace: '917087450442' },
    { regex: /\/sharp_logo\.jpeg/g, replace: '/logo.jpg' }, 
    { regex: /\/logo-v2\.png/g, replace: '/logo.jpg' }, 
    { regex: /SHARPTECHWEDDING EVENTS/g, replace: 'DHADA NANHA' },
    { regex: /Dhada NanhaWedding Events/g, replace: 'Dhada Nanha' },
    { regex: /Dhada Nanha WEDDINGS EVENTS/g, replace: 'Dhada Nanha' },
    { regex: /Dhada Nanha Weddings/g, replace: 'Dhada Nanha' },
    { regex: /Dhada Nanha WEDDINGS/g, replace: 'Dhada Nanha' },
    { regex: /Weddings/g, replace: 'Birthdays' },
    { regex: /Wedding/g, replace: 'Birthday' },
    { regex: /weddings/g, replace: 'birthdays' },
    { regex: /wedding/g, replace: 'birthday' },
    { regex: /WEDDINGS/g, replace: 'BIRTHDAYS' },
    { regex: /WEDDING/g, replace: 'BIRTHDAY' }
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
