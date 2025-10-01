const prompt = require('prompt-sync')({sigint: true});

const hat = '-^-';
const hole = ' O ';
const fieldCharacter = '░░░';
const pathCharacter = ' * ';

class Field {
  constructor(fieldArray) {
    this.field = fieldArray;
    this.playerLocation = { 
      row: 0,
      column: 0,
      character: pathCharacter
    }
    //change the starting character to PC right away
    this.field[this.playerLocation.row][this.playerLocation.column] = this.playerLocation.character;
  }
  
  print() {
    for (let row of this.field) {
      console.log(row.join(' '))
    }
  }
  //check that character stays in bounds all must be true. will invoke this later its just the fx
  inBounds(row, column) {
  return row >= 0 && row < this.field.length && column >= 0 && column < this.field[0].length;
}

  move(dir) {
    const moves = {
      u: [-1, 0], //up
      d: [1, 0], //down
      l: [0, -1], //left
      r: [0, 1] //right
    };
    const direction = moves[dir];
    if(!direction) return {
      status: 'invalid'
    };
    const [dr, dc] = direction;
    const newRow = this.playerLocation.row + dr;
    const newCol = this.playerLocation.column + dc;

    if(!this.inBounds(newRow, newCol)) return {status: 'out'};

    const tile = this.field[newRow][newCol];

    if (tile === hole) return {
      status: 'hole'
    };
    if (tile === hat) {
      this.playerLocation.row = newRow;
      this.playerLocation.column = newCol;
      return { status: 'hat' };
    }
    this.playerLocation.row = newRow;
    this.playerLocation.column = newCol;
    this.field[newRow][newCol] = this.playerLocation.character;
    return { status: 'ok'} 
  }
  static generateField(height, width, holePercent = 0.2) {
    const field = [];

    for(let r = 0; r < height; r++) {
      const row = [];

      for(let c = 0; c < width; c++) {
        if (Math.random() < holePercent) {
          row.push(hole);
        } else {
          row.push(fieldCharacter);
        }
      }
      field.push(row);
    }
    let hatX = Math.floor(Math.random() * height);
    let hatY = Math.floor(Math.random() * width);
    if(hatX === 0 && hatY === 0) {
      hatY = Math.max(0, height - 2);
    }
    field[hatX][hatY] = hat;

    return field;
  }
}

const randomField = Field.generateField(5, 5, 0.25); // 5x5 with ~25% holes
const myField = new Field(randomField);
myField.print();

function normalize(dir) {
  const map = {
    w: 'u', a: 'l', s: 'd', d: 'r',
    
    
  };
  return map[dir] || dir; // fall back to original (u/d/l/r)
}

while(true) {
  process.stdout.write('\x1Bc'); 
  myField.print();
  const input = prompt('Choose Your Move (WASD or q to quit): ').trim().toLowerCase();
  if (input === 'q' || input === 'quit' || input === 'exit' || input ==='end') {
    console.log('Game ended Early. Goodbye!'); break;
  }
  const res = myField.move(normalize(input));
  if (res.status === 'invalid') {console.log('Please use a valid direction W:up, A:Left, S:down, D:right'); continue;}
  
  if (res.status === 'out') {console.log('Outside the field. Game Over.'); break; }
  
  if(res.status === 'hole') {console.log('You fell in a hole and cant get out. Game over.'); break; }
  
  if(res.status === 'hat') {console.log('You found the hat! You win!'); break; }

}


