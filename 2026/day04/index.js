import fs from 'fs';

const file = fs.readFileSync('input.txt', {encoding: 'utf8', flag: 'r'});

const part1 = () => {
  const lines = file.split('\n');

  const testGroup = (chars, groupCount) => {
    const group = chars.slice(0, groupCount);

    for (let i = groupCount; i < chars.length; i++) {
      if (chars[i] !== group[i % groupCount]) {
        return false;
      }
    }

    return true;
  };

  const findGroupLength = (chars) => {
    if (chars.length === 0)
      return 1;

    for (let i = 1; i <= chars.length; i++) {
      if (testGroup(chars, i)) {
        return i;
      }
    }
  };

  const isGroupLength = (chars, len) => {
    if (chars[0] === 'r' && chars[1] === '?' && chars[2] === 'g') {
      debugger
    }

    const group = chars.slice(0, len);

    for (let i = 1; i < chars.length; i++) {
      if (group[i % group.length] === '?') {
        group[i % group.length] = chars[i];
      } else if (chars[i] !== '?' && chars[i] !== group[i % group.length]) {
        return false;
      }
    }

    return true;
  };

  let instructions = 0;

  lines.forEach(barcode => {
    const chars = barcode.split('');

    for (let i = chars.length - 1; i >= 0; i--) {
      if (chars[i] === '?') {
        chars.pop();
      } else {
        break;
      }
    }

    if (!chars.includes('?')) {
      instructions += findGroupLength(chars);
      return;
    }

    for (let i = 1; i <= chars.length; i++) {
      if (isGroupLength(chars, i)) {
        instructions += i;
        return;
      }
    }
  });

  return instructions;
};

const part2 = () => {
  const line = file.split('\n').join('');

  const testGroup = (chars, groupCount) => {
    const group = chars.slice(0, groupCount);

    for (let i = groupCount; i < chars.length; i++) {
      if (chars[i] !== group[i % groupCount]) {
        return false;
      }
    }

    return true;
  };

  const findGroupLength = (chars) => {
    if (chars.length === 0)
      return 1;

    for (let i = 1; i <= chars.length; i++) {
      if (testGroup(chars, i)) {
        return i;
      }
    }
  };

  const isGroupLength = (chars, len) => {
    const group = chars.slice(0, len);

    for (let i = 1; i < chars.length; i++) {
      if (group[i % group.length] === '?') {
        group[i % group.length] = chars[i];
      } else if (chars[i] !== '?' && chars[i] !== group[i % group.length]) {
        return false;
      }
    }

    return true;
  };

  let instructions = 0;

  const chars = line.split('');

  for (let i = chars.length - 1; i >= 0; i--) {
    if (chars[i] === '?') {
      chars.pop();
    } else {
      break;
    }
  }

  if (!chars.includes('?')) {
    return findGroupLength(chars);
  }

  for (let i = 1; i <= chars.length; i++) {
    if (isGroupLength(chars, i)) {
      return i;
    }
  }

  return instructions;
};

console.log('Part 1:', part1());
console.log('Part 2:', part2());
