import fs from 'fs';

const file = fs.readFileSync('input.txt', {encoding: 'utf8', flag: 'r'});
const lines = file.split('\n').map(Number);

const counts = lines.reduce((obj, val) => {
  obj[val] = (obj[val] || 0) + 1;
  return obj;
}, {});

const sorted = Object.keys(counts)
  .sort((a, b) => counts[b] - counts[a]);
const part1 = Number(sorted[0]) * Number(sorted[1]) * Number(sorted[2]);


console.log('Part 1:', part1);

const sorted2 = Object.keys(counts)
  .sort((a, b) => counts[a] - counts[b]);
const part2 = Number(sorted2[0]) * Number(sorted2[1]) * Number(sorted2[2]);

console.log('Part 2:', part2);
