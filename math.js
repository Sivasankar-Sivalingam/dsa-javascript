// 1. Fibaonacci Sequence without Recursion
function fibonacci(n) {
  let fib = [0, 1];
  for (let i = 2; i <= n; i++) {
    fib[i] = fib[i - 1] + fib[i - 2];
  }
  return fib[n];
}

// Example usage:
console.log(fibonacci(10)); // Output: 55

// 2. Factorial using Iteration
function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

// Example usage:
console.log(factorial(5)); // Output: 120

// 3. Greatest Common Divisor (GCD) using Euclidean Algorithm
function gcd(a, b) {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

// Example usage:
console.log(gcd(48, 18)); // Output: 6

// 4. Least Common Multiple (LCM)
function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

// Example usage:
console.log(lcm(12, 15)); // Output: 60

// 5. Prime Number Check
function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// Example usage:
console.log(isPrime(29)); // Output: true
console.log(isPrime(30)); // Output: false

// 6. Power Function using Exponentiation by Squaring
function power(base, exponent) {
  if (exponent === 0) return 1;
  if (exponent % 2 === 0) {
    let halfPower = power(base, exponent / 2);
    return halfPower * halfPower;
  } else {
    return base * power(base, exponent - 1);
  }
}

// Example usage:
console.log(power(2, 10)); // Output: 1024

// 7. Sieve of Eratosthenes for Generating Prime Numbers up to n
function sieveOfEratosthenes(n) {
  let isPrime = new Array(n + 1).fill(true);
  isPrime[0] = isPrime[1] = false;

  for (let i = 2; i * i <= n; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j <= n; j += i) {
        isPrime[j] = false;
      }
    }
  }

  let primes = [];
  for (let i = 2; i <= n; i++) {
    if (isPrime[i]) primes.push(i);
  }
  return primes;
}

// Example usage:
console.log(sieveOfEratosthenes(30)); // Output: [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]

// 8. Palindrome Number Check
function isPalindromeNumber(n) {
  let str = n.toString();
  let reversedStr = str.split("").reverse().join("");
  return str === reversedStr;
}

// Example usage:
console.log(isPalindromeNumber(121)); // Output: true
console.log(isPalindromeNumber(-121)); // Output: false
console.log(isPalindromeNumber(10)); // Output: false

// 9. GCD of an Array of Numbers
function gcdArray(arr) {
  return arr.reduce((acc, val) => gcd(acc, val));
}

// Example usage:
console.log(gcdArray([48, 18, 30])); // Output: 6

// 10. LCM of an Array of Numbers
function lcmArray(arr) {
  return arr.reduce((acc, val) => lcm(acc, val));
}

// Example usage:
console.log(lcmArray([12, 15, 20])); // Output: 60

// 11. Count Digits in a Number
function countDigits(n) {
  return n.toString().length;
}

// Example usage:
console.log(countDigits(12345)); // Output: 5
console.log(countDigits(-12345)); // Output: 6 (including the negative sign)

// 12. Sum of Digits in a Number
function sumOfDigits(n) {
  return n
    .toString()
    .split("")
    .reduce((sum, digit) => sum + parseInt(digit), 0);
}

// Example usage:
console.log(sumOfDigits(12345)); // Output: 15
console.log(sumOfDigits(-12345)); // Output: 15 (ignoring the negative sign)

// 13. Reverse a Number
function reverseNumber(n) {
  let reversed = 0;
  let num = Math.abs(n);

  while (num > 0) {
    reversed = reversed * 10 + (num % 10);
    num = Math.floor(num / 10);
  }

  return n < 0 ? -reversed : reversed;
}

// Example usage:
console.log(reverseNumber(12345)); // Output: 54321
console.log(reverseNumber(-12345)); // Output: -54321

// 14. Check if a Number is a Power of Two
function isPowerOfTwo(n) {
  return n > 0 && (n & (n - 1)) === 0;
}

// Example usage:
console.log(isPowerOfTwo(16)); // Output: true
console.log(isPowerOfTwo(18)); // Output: false

// 15. Check if a Number is a Power of Three
function isPowerOfThree(n) {
  return n > 0 && Math.pow(3, Math.round(Math.log(n) / Math.log(3))) === n;
}

// Example usage:
console.log(isPowerOfThree(27)); // Output: true
console.log(isPowerOfThree(28)); // Output: false

// 16. Check if a Number is a Power of Four
function isPowerOfFour(n) {
  return n > 0 && (n & (n - 1)) === 0 && (n & 0x55555555) !== 0;
}

// Example usage:
console.log(isPowerOfFour(16)); // Output: true
console.log(isPowerOfFour(64)); // Output: false

// 17. Check if a Number is a Perfect Square
function isPerfectSquare(n) {
  let sqrt = Math.sqrt(n);
  return sqrt === Math.floor(sqrt);
}

// Example usage:
console.log(isPerfectSquare(16)); // Output: true
console.log(isPerfectSquare(20)); // Output: false

// 18. Check if a Number is a Perfect Cube
function isPerfectCube(n) {
  let cbrt = Math.cbrt(n);
  return cbrt === Math.floor(cbrt);
}

// Example usage:
console.log(isPerfectCube(27)); // Output: true
console.log(isPerfectCube(28)); // Output: false

// 19. Check if a Number is a Perfect Number
function isPerfectNumber(n) {
  if (n <= 1) return false;
  let sum = 1; // Start with 1, which is a proper divisor
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      sum += i;
      if (i !== n / i) sum += n / i; // Add the complementary divisor
    }
  }
  return sum === n;
}

// Example usage:
console.log(isPerfectNumber(28)); // Output: true
console.log(isPerfectNumber(27)); // Output: false

// 20. Check if a Number is an Armstrong Number
function isArmstrongNumber(n) {
  let str = n.toString();
  let numDigits = str.length;
  let sum = str
    .split("")
    .reduce((acc, digit) => acc + Math.pow(parseInt(digit), numDigits), 0);
  return sum === n;
}

// Example usage:
console.log(isArmstrongNumber(153)); // Output: true
console.log(isArmstrongNumber(123)); // Output: false

// 21. fibaonacci Sequence with Recursion
function fibonacciRecursive(n) {
  if (n <= 1) return n;
  return fibonacciRecursive(n - 1) + fibonacciRecursive(n - 2);
}

// Example usage:
console.log(fibonacciRecursive(10)); // Output: 55

// 22. Factorial using Recursion
function factorialRecursive(n) {
  if (n === 0) return 1;
  return n * factorialRecursive(n - 1);
}

// Example usage:
console.log(factorialRecursive(5)); // Output: 120

// 23. GCD using Recursion
function gcdRecursive(a, b) {
  if (b === 0) return a;
  return gcdRecursive(b, a % b);
}

// Example usage:
console.log(gcdRecursive(48, 18)); // Output: 6

// 24. LCM using Recursion
function lcmRecursive(a, b) {
  return (a * b) / gcdRecursive(a, b);
}

// Example usage:
console.log(lcmRecursive(12, 15)); // Output: 60

// 25. Power Function using Recursion
function powerRecursive(base, exponent) {
  if (exponent === 0) return 1;
  if (exponent % 2 === 0) {
    let halfPower = powerRecursive(base, exponent / 2);
    return halfPower * halfPower;
  } else {
    return base * powerRecursive(base, exponent - 1);
  }
}

// Example usage:
console.log(powerRecursive(2, 10)); // Output: 1024
