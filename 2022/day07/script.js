const fs = require('fs');

const file = fs.readFileSync('input', {encoding: 'utf8', flag: 'r'});

const part1 = () => {
  const commands = file.substring(2).split('\n\$ ');

  let currentDir = [];
  const fileStructure = {
    '/': []
  };
  
  commands.forEach(command => {
    const parts = command.split('\n');
    
    const [cdCommand] = [...parts[0].matchAll(/^cd ([.\w]+)/)];

    if (cdCommand) {
      if (cdCommand[1] === '..') {
        currentDir = currentDir.pop();
      } else {
        currentDir.push(cdCommand[1]);
      }
    } else {
      const [lsCommand] = [...parts[0].matchAll(/^ls/)];
      
      if (lsCommand) {
        
      }
    }
    
    //  ^\$ (\w{2})(?:(?: (\S+))|(?:(?:\\n(\d+|dir) ([.\w]+)){0,}))$
    
    if (parts[0].startsWith('cd ')) {
      
    }
    
    const [p] = [...p.matchAll(/^\$ (\w+)(?: (\S+))?$/g)];

    if (p) {
      if (p[1] === 'cd') {
        if (p[2] === '..') {
          currentDir = currentDir.pop();
        } else {
          currentDir.push(p[2]);
        }
      } else if (p[1] === 'ls') {
        
      }
    }
    console.log(p)
  });
};

const part2 = () => {

};

console.log(`Part 1 answer: ${part1()}`);
console.log(`Part 2 answer: ${part2()}`);
