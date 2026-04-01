/*var result = 'number' + 3 + 3;
console.log(result); // 'number33' (string concatenation)*/

/*var result = null + 3;
console.log(result); // 3 (since null is used with a number here, JS converts null to 0 which is added to 3)*/

/*var result = 5 && 'qwerty';
console.log(result); // 'qwerty' (the first value - 5 - is true, so the second value is returned)*/

/*var result = +'40' + +'2' + "hillel";
console.log(result); // 42hillel (unary plus converted '40' and '2' to numbers, then they were summed up and added to 'hillel')*/

/*var result = '10' - 5 === 6;
console.log(result); // false ('10' was converted to number; then 5 was subtracted from 10 and we got 5; 5 does not equal 6, so the result is false)*/

/*var result = true + false;
console.log(result); // 1 (true is 1, false is 0; 1 and 0 were summed up)*/

/*var result = '4px' - 3;
console.log(result); // NaN ('4px' failed to convert to number, so it's NaN; NaN - 3 is also NaN)*/

/*var result = '4' - 3;
console.log(result); // 1 ('4' was converted to number, then 3 was subtracted)*/

/*var result = '6' + 3 ** 0;
console.log(result); // '61' (3 to the power of 0 is 1; then '6' and 1 were joined as strings, resulting in '61')*/

/*var result = 12 / '6';
console.log(result); // 2 ('6' was converted to number, then 12 was divided by 6)*/

/*var result = '10' + (5 === 6);
console.log(result); // '10false' (first 5 === 6 becamse false because they're not strictly equal; then '10' and false were joined as strings)*/

/*var result = null == '';
console.log(result); // false (because null does not loosely equal to an empty string; it only loosely equals to undefined)*/

/*var result = 3 ** (9 / 3);
console.log(result); // 27 (9 divided by 3 is 3, and 3 to the power of 3  is 27)*/

/*var result = !!'false' == !!'true';
console.log(result); // true (both non-empty strings are true, and since !! returns an actual boolean, and true == true, the result is just true)*/

/*var result = 0 || '0' && 1;
console.log(result); // 1 (the part with && is processed first and results in 1 because the first value is true; then the part with || is processed and results in 1 because the first value is false);*/

/*var result = (+null == false) < 1;
console.log(result); // false (first the data in parentheses is processed: +null is 0, and false is 0, so 0 == 0 is true; true is 1, so 1 < 1 results in false)*/

/*var result = false && true || true;
console.log(result); // true (&& is executed first, and it returns false; then || is executed and returns true)*/

/*var result = false && (false || true);
console.log(result); // false (the part is parentheses is executed first, and it returns true; then the && part is executed, and it returns false)*/

/*var result = (+null == false) < 1 ** 5;
console.log(result); // false (the part in parentheses returns true (because 0 == false, or 0 == 0), then true becomes 1; 1 to the power of 5 is still 1; resulting expression is 1 < 1 which is false)*/