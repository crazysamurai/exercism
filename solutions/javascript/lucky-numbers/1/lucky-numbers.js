// @ts-check

/**
 * Calculates the sum of the two input arrays.
 *
 * @param {number[]} array1
 * @param {number[]} array2
 * @returns {number} sum of the two arrays
 */
export function twoSum(array1, array2) {
  let num1 = getNum(array1);
  let num2 = getNum(array2);
  return num1+num2;
}

function getNum(arr){
  let num = 0, pos = 1*Math.pow(10,arr.length-1);
  for(let item of arr){
    num += item * pos;
    pos/=10;
  }
  return num;
}

/**
 * Checks whether a number is a palindrome.
 *
 * @param {number} value
 * @returns {boolean} whether the number is a palindrome or not
 */
export function luckyNumber(value) {
  let num = String(value);
  let start = 0, end = num.length-1;
  while(start<end){
    if(num.charAt(start) !== num.charAt(end)) return false;
    start++;
    end--;
  }
  return true;
}

/**
 * Determines the error message that should be shown to the user
 * for the given input value.
 *
 * @param {string|null|undefined} input
 * @returns {string} error message
 */
export function errorMessage(input) {
  console.log(input);
  if(input === undefined || input === null || input === "") return "Required field";
  // console.log("input : "+ input +" "+ Number(input))
  if(!Number(input)) return "Must be a number besides 0";
  return "";
}
