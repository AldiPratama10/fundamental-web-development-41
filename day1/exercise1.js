/*
Challenge: Hide the last 3 digits of a phone number

Description:
Buatlah code untuk menyembunyikan (masking) 3 digit terakhir dari nomor HP Indonesia.
Nomor HP Indonesia yang digunakan dalam challenge ini memiliki ketentuan:
- Nomor menggunakan kode negara 62 di awal
- Jumlah digit nomor HP adalah 10-13 digit, tidak termasuk kode negara 62
- Tiga digit terakhir harus diganti dengan karakter `***`
- Digit lainnya harus tetap ditampilkan

Examples :

Input  : 62878221214455
Output : '6287822114***'

Input  : 6287822113
Output : '6287822***'

Input  : 62812345678901
Output : '62812345678***'
*/

/*
const phoneNum = 62812345678901;
const string = phoneNum.toString();
const showNum = string.slice(0, string.length - 3);
console.log(`${showNum}***`);
*/

// Write a code to find area of rectangle
// Example: length = 5 width = 3
// Output = 15

let length1 = 10;
width1 = 2;
area = length1 * width1;
console.log(area);

// Write a code to find perimeter of rectangle
// Example: length = 5 width = 3
// Output = 16

let length2 = 10;
width2 = 2;
perimeter = 2 * (length2 + width2);
console.log(perimeter);

// Write a code to find diameter, circumference, area of a circle
// Example: radius = 5
// Output : diameter = 10, circumference = 31.4159, area = 78.539

let radius = 5;
diameter = 2 * radius;
circumference = 2 * 3.14 * radius;
areaCircle = 3.14 * (radius * radius);
console.log(
  `Diameter = ${diameter}, Circumference = ${circumference}, Area = ${areaCircle}`,
);

// Write a code to angles of triangle if two angles are given
// Example: a = 80, b = 65
// Output: 35

let angle1 = 80;
angle2 = 65;
angle3 = 180 - (angle1 + angle2);
console.log(angle3);

// Write a code to convert days to years, months, and days (Notes: 1 year = 365 days, 1 month = 30 days)
// Example : 400 days -> 1 year, 1 months, 5 days
// Example : 366 days -> 1 year, 0 month, 1 day

let totalDays = 400;
year = Math.floor(totalDays / 365);
month = Math.floor((totalDays % 365) / 30);
day = Math.floor((totalDays % 365) % 30);

console.log(`${year} year, ${month} month, ${day} day`);

// Write a code to get difference between dates in days
// Example: date1 = 2022-01-20 date2 = 2022-01-22
// Output: 2

let date1 = new Date("2022-01-20");
date2 = new Date("2022-01-22");
msInADay = 1000 * 60 * 60 * 24;
diffInMs = date2 - date1;
diffInDays = Math.floor(diffInMs / msInADay);

console.log(diffInDays);