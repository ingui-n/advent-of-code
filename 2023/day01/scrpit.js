const fs = require('fs');

const file = fs.readFileSync('input', {encoding: 'utf8', flag: 'r'});

const task1 = () => {
  let res = 0;

  file.split('\n').map(line => {
    line = line.replace(/one/g, '1');
    line = line.replace(/two/g, '2');
    line = line.replace(/three/g, '3');
    line = line.replace(/four/g, '4');
    line = line.replace(/five/g, '5');
    line = line.replace(/six/g, '6');
    line = line.replace(/seven/g, '7');
    line = line.replace(/eight/g, '8');
    line = line.replace(/nine/g, '9');//todo
    const numbers = line.replace(/\D+/g, '');
    console.log(numbers)
    res += Number(numbers[0] + numbers[numbers.length - 1]);
  });

  console.log(res)
};

task1();
