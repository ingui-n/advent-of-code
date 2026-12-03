import fs from 'fs';

const file = fs.readFileSync('input.txt', {encoding: 'utf8', flag: 'r'});

const part1 = () => {
  const lines = file.split('\n');
  const map = lines.map(line => line.split(''));

  let squares = 0;

  for (let y = 0; y < map.length; y++) {
    const rowPositions = [];

    for (let x = 0; x < map[y].length; x++) {
      if (map[y][x] === '#') {
        rowPositions.push(x);
      }
    }

    while (rowPositions.length > 1) {
      for (let rowPosition = 1; rowPosition < rowPositions.length; rowPosition++) {
        const row = rowPositions[rowPosition] - rowPositions[0] + y;

        if (row > map.length - 1) {
          continue;
        }

        if (map[row][rowPositions[0]] === '#' && map[row][rowPositions[rowPosition]] === '#') {
          squares++;
        }
      }

      rowPositions.shift();
    }
  }

  return squares;
};

const part2 = () => {
  const lines = file.split('\n');
  const map = lines.map(line => line.split(''));

  let squares = part1();
  const positions = [];

  for (let y = 0; y < map.length; y++) {
    const rowPositions = [];

    for (let x = 0; x < map[y].length; x++) {
      if (map[y][x] === '#') {
        rowPositions.push({x, y});
      }
    }
    positions.push(rowPositions);
  }

  const getFirstElement = positions => {
    for (let y = 0; y < positions.length; y++) {
      if (positions[y].length > 0) {
        return positions[y][0];
      }
    }
  };

  const findSquare = el0 => {
    for (let y = el0.y + 1; y < positions.length; y++) {
      for (let x = 0; x < positions[y].length; x++) {
        if (positions[y][x].x <= el0.x)
          continue;

        const el1 = positions[y][x];

        const y2 = el1.y + el1.x - el0.x;
        const x2 = el0.y + el1.x - el1.y;
        const y3 = el0.y + el1.x - el0.x;
        const x3 = el0.x - el1.y + el0.y;

        if (y2 < 0 || x2 < 0 || y3 < 0 || x3 < 0)
          continue;
        if (y2 >= map.length || x2 >= map[0].length || y3 >= map.length || x3 >= map[0].length)
          continue;

        if (map[y2][x2] === '#' && map[y3][x3] === '#') {
          squares++;
        }
      }
    }
    positions[el0.y].shift();
  };

  let el0 = getFirstElement(positions);

  while (el0) {
    findSquare(el0);
    el0 = getFirstElement(positions);
  }

  return squares;
};

console.log('Part 1:', part1());
console.log('Part 2:', part2());
