const array = [10, 2, 3, 4, 7];

function max(arr) {
  return Math.max(...arr);
}

console.log(max(array));    

function factorial(n) {
  if (!Number.isInteger(n)) {
    throw new TypeError("n must be an integer");
  }
  if (n < 0) {
    throw new RangeError("factorial is not defined for negative numbers");
  }

  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

console.log(factorial(4));  

const n = 7;
function isPrime(n) {
    if (!Number.isInteger(n)) return false; // primes are whole numbers only
    if (n < 2) return false;                // negative numbers, 0, 1 are not prime
    if (n === 2) return true;               // 2 is prime
    if (n % 2 === 0) return false;          // other even numbers are not prime
  
    // Only test odd divisors up to sqrt(n)
    const limit = Math.floor(Math.sqrt(n));
    for (let i = 3; i <= limit; i += 2) {
      if (n % i === 0) return false;
    }
    return true;
  }
  console.log(isPrime(n));