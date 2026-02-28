const fs = require('fs');
const path = require('path');

function walkSync(dir, filelist = []) {
    fs.readdirSync(dir).forEach(file => {
        const filepath = path.join(dir, file);
        if (fs.statSync(filepath).isDirectory()) {
            filelist = walkSync(filepath, filelist);
        } else {
            if (filepath.endsWith('.jsx')) {
                filelist.push(filepath);
            }
        }
    });
    return filelist;
}

const files = walkSync(path.join(__dirname, 'src'));

let changedCount = 0;

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    // Remove all instances of 'filter: brightness(0) invert(1)[anything up to semicolon];'
    content = content.replace(/filter:\s*brightness\(0\)\s*invert\(1\)[^;]*;/g, '/* removed filter for jpeg */');

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        changedCount++;
        console.log(`Removed filter in: ${file}`);
    }
});

console.log(`\nFinished fixing ${changedCount} files.`);
