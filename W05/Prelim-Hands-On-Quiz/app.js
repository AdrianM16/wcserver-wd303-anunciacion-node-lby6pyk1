const calc = require('./calculation');

let hours = 4;
let days = 6;
let rate = 300;

let gross = calc.multiply(hours * days, rate);

let tax = calc.multiply(gross, 0.1);
let sss = 1200;
let pagibig = 300;
let philhealth = 400;

let totalDeduct = calc.add(tax, calc.add(sss, calc.add(pagibig, philhealth)));

let net = calc.subtract(gross, totalDeduct);

console.log('Gross Income:', gross);
console.log('Tax:', tax);
console.log('SSS:', sss);
console.log('Pag-Ibig:', pagibig);
console.log('PhilHealth:', philhealth);
console.log('Total Deductions:', totalDeduct);
console.log('Net Salary:', net);
