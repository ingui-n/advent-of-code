import fs from 'fs';

const file = fs.readFileSync('input.txt', {encoding: 'utf8', flag: 'r'});

const waypoints = ['r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v'];

const program = file.split('');

let position = 0;
let lastWaypoint = 0;

program.forEach(instruction => {
  const current = waypoints.indexOf(instruction, lastWaypoint + 1);
  position = position + current - lastWaypoint;
  lastWaypoint = current % 6;
});

console.log('Part 1:', position);

const occurrences = {
  r: 0,
  v: 0,
  b: 0,
  g: 0,
  y: 0,
  o: 0,
};

program.forEach(instruction => {
  occurrences[instruction]++;
});

let position2 = 0;
let lastWaypoint2 = 0;

for (const [instruction, count] of Object.entries(occurrences)) {
  for (let i = count; i > 0; i--) {
    const current = waypoints.indexOf(instruction, lastWaypoint2 + 1);
    position2 = position2 + current - lastWaypoint2;
    lastWaypoint2 = current % 6;
  }
}

console.log('Part 2:', position2);
