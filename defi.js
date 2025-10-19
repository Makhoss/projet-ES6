function createArray(n) {
  let arr = [];
  for (let i = 1; i <= n; i++) {
    arr.push(i);
  }
  return arr;
}
function evalObject(obj) {
  const { a, b, operation } = obj;
  switch(operation) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return a / b;
    case '%': return a % b;
    case '^': return Math.pow(a, b);
    default: throw new Error('Unknown operation');
  }
}
function spinWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.length >= 5 ? word.split('').reverse().join('') : word)
    .join(' ');
}
function doubleChar(str) {
  return str.replace(/./g, c => c + c);
}
function findOutlier(integers){
  const evens = integers.filter(n => n % 2 === 0);
  const odds = integers.filter(n => n % 2 !== 0);
  return evens.length === 1 ? evens[0] : odds[0];
}
function digitalRoot(n) {
  while (n >= 10) {
    n = n.toString()
         .split('')
         .reduce((sum, digit) => sum + Number(digit), 0);
  }
  return n;
}
function solution(number) {
  let sum = 0;
  for (let i = 0; i < number; i++) {
    if (i % 3 === 0 || i % 5 === 0) {
      sum += i;
    }
  }
  return sum;
}
var summation = function (n) {
  return n * (n + 1) / 2;
}

function arrayDiff(a, b) {
  return a.filter(item => !b.includes(item));
}

function filter_list(l) {
  return l.filter(item => typeof item === 'number');
}
function repeatStr (n, s) {
  return s.repeat(n);
}
function getCount(str) {
  return (str.match(/[aeiou]/gi) || []).length;
}
function numberToString(num) {
  return String(num);
}
function basicOp(op, a, b) {
  const ops = {
    '+': a + b,
    '-': a - b,
    '*': a * b,
    '/': a / b
  };
  return ops[op];
}
function leo(oscar) {
  switch(oscar) {
    case 88: return "Leo finally won the oscar! Leo is happy";
    case 89: return "Leo got one already!";
    case 87: return "When will you give Leo an Oscar?";
    case 86: return "Not even for Wolf of wallstreet?!";
    default: return "Invalid input";
  }
}
