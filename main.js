// -------------------------------------------------- Task 1 -------------------------------------------- //

const text = 'htmadjfscss'

console.log(/CSS|JS|HTML\b/i.test(text));


// -------------------------------------------------- Task 2 -------------------------------------------- //


function fibonaccirecur(n) {

  let a = 0;
  let b = 1;
  for (let i = 2; i <= n; i++) {
    let temp = a + b;
    a = b;
    b = temp;
  }
  return b;
}

console.log(fibonaccirecur(15)); 