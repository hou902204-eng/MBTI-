const fs = require('fs');

const sqlContent = fs.readFileSync('/Users/yinxinghao/Desktop/mbti-master/mbti-admin/src/mbti.sql', 'utf8');

const tableNames = new Set();
const lines = sqlContent.split('\n');
for (const line of lines) {
  const match = line.match(/INSERT INTO `([^`]+)`/);
  if (match) {
    tableNames.add(match[1]);
  }
}

console.log("Tables with INSERTs:", Array.from(tableNames));
