// Runs on every Vercel deploy: lists the photos in "shirts" into shirts.json
const fs = require('fs');
const crypto = require('crypto');

const files = fs.readdirSync('shirts', { withFileTypes: true })
  .filter(f => f.isFile())
  .map(f => {
    const data = fs.readFileSync('shirts/' + f.name);
    // Changes when the photo changes, so browsers load the new one
    const sha = crypto.createHash('sha1').update('blob ' + data.length + '\0').update(data).digest('hex');
    return { name: f.name, sha };
  });

fs.writeFileSync('shirts.json', JSON.stringify(files));
console.log('shirts.json: ' + files.length + ' files');

