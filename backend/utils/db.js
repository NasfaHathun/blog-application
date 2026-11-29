// Tiny JSON-file "database" so you need no extra installs.
// Later you can swap this for MongoDB/MySQL.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', 'data', 'db.json');

function read() {
  if (!fs.existsSync(FILE)) {
    fs.mkdirSync(path.dirname(FILE), { recursive: true });
    fs.writeFileSync(FILE, JSON.stringify({ users: [], blogs: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(FILE, 'utf8'));
}
function write(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

module.exports = { read, write, newId };
