// Function to reverse a string
function reversestr(str) {
  return str.split("").reverse().join("");
}

console.log(reversestr("adewole"));

//Function to count the number of characters in a string
function countchar(str) {
  return str.length;
}

console.log(countchar("Favourite"));

//Function to capitalize the first letter of a string
function firstCapital(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

console.log(firstCapital("adewole"));

//Function to find the minimum and maximum values in an array
function findMinMax(arr) {
  let maxVal = Math.max(...arr);
  let minVal = Math.min(...arr);
  return { min: minVal, max: maxVal };
}

let count = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let result = findMinMax(count);
console.log(result);

//Function to calculate the sum of an array of numbers
function calculateSum(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
  }

  return sum;
}

const prices = [10, 5, 2, 8];
const totalCost = calculateSum(prices);

console.log(totalCost);

//Function to filter an array of numbers to only include values greater than a certain threshold
const numbers = [12, 5, 8, 130, 44];
//const bigNumbers = numbers.filter(num => num > 10);

//console.log(bigNumbers);

function filterGreaterThan(arr, threshold) {
  return arr.filter((num) => num > threshold);
}

const bigNumbers = filterGreaterThan(numbers, 10);
console.log(bigNumbers);

function factorialRecursive(num) {
  // The "Base Case" - tells the function when to stop calling itself
  if (num === 0 || num === 1) {
    return 1;
  }

  // The function calls itself with a smaller number
  return num * factorialRecursive(num - 1);
}

console.log(factorialRecursive(5));

// Function to check if a number is prime
function isPrime(num) {
  if (num <= 1) {
    return false;
  }
  if (num <= 3) {
    return true;
  }
  if (num % 2 === 0 || num % 3 === 0) {
    return false;
  }
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) {
      return false;
    }
  }
  return true;
}

console.log(isPrime(17)); // true
console.log(isPrime(15)); // false

//function to create a fibonacci sequence of n numbers
function fibonacci(n) {
  if (n <= 0) {
    return [];
  }
  if (n === 1) {
    return [0];
  }
  if (n === 2) {
    return [0, 1];
  }
  const sequence = [0, 1];
  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence;
}

console.log(fibonacci(10)); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
