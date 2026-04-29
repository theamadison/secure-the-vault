let code1;
code1 = 7 + 3;

const code2 = 100 - 120 / 2;

const code3 = 39 % 100;

const message = "The value has been secured. The combination is:";

const codeA = code1 + "-" + code2 + "-" + code3;
const codeA2 = code1 + "-" + code2 + "-" + "code3";

const codeB = `${code1}-${code2}-${code3}`;

const stringsWithMultipleLines = `
hello
this is a 
poem`;

console.log(message);
console.log(codeA);
console.log(codeB);
