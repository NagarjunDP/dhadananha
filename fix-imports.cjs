const fs = require('fs');
const path = require('path');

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

let changedCount = 0;

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    // Fix all instances of "SharpTechWedding Events" used as a component or variable name
    // Match "<WhySharpTechWedding Events", "import WhySharpTechWedding Events", "const WhySharpTechWedding Events"
    content = content.replace(/([<A-Za-z]+SharpTechWedding) Events/g, '$1Events');

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        changedCount++;
        console.log(`Fixed Syntax in: ${file}`);
    }
});

console.log(`\nFinished fixing ${changedCount} files.`);
