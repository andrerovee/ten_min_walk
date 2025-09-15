function isValidWalk(walk) {
    if (walk.length !== 10) {
        return false
    }

    let x = 0;
    let y = 0;

    /*   for (direction in walk) {
          if (direction === 'n') {
              y += 1;
          } else if (direction === 's') {
              y -= 1;
          } if (direction === 'e') {
              x += 1;
          } else if (direction === ' w') {
              x -= 1;
          }
          console.log(direction)
      } */
    walk.forEach(direction => {
        if (direction === 'n') {
            y += 1;
        } else if (direction === 's') {
            y -= 1;
        } if (direction === 'e') {
            x += 1;
        } else if (direction === 'w') {
            x -= 1;
        }
        /* console.log(direction) */
    });

    /* console.log(x, y); */

    if (x === 0 && y === 0) {
        return true

    } else {
        return false
    }

}

const walk1 = ['n', 's', 'n', 's', 'n', 's', 'n', 's', 'n', 's'];
const walk2 = ['n', 'n', 'n', 's', 's', 's', 'e', 'w'];
const walk3 = ['n', 'n', 'n', 's', 's', 's', 'e', 'e', 'w', 'w'];

console.log(isValidWalk(walk1));
console.log(isValidWalk(walk2));
console.log(isValidWalk(walk3));  