// Primitive Data Types
// - String
// - Number
// - Boolean
// - Null
// - Undefined


// String: Tipe data yang nilainya diapit dengan '...' / "..." / `...`
let campusName = 'Purwadhika BSD';
console.log(typeof campusName);
let randomString = '12345';
console.log(typeof randomString);

// Number
let score = 100;
let discount = 10.5;
console.log(typeof score);
console.log(typeof discount);

// Boolean = Tipe data yang berisikan 2 nilai, yaitu true / false
const isGraduated = true;
const isPassed = false;

// Undefine / Null
let startNumber;
let endNumber = null;

console.log(startNumber);
startNumber = 1000;


// String literals
let fullName = 'Aboy';
let address = 'BSD';
let age = 30;

//Halo, nama saya adalaah Aboy, saya tinggal di BSD, dan umur saya 30 tahun
console.log('Halo, nama saya adalah ' + fullName + ', saya tinggal di ' + address + ', dan umur saya ' + age + ' tahun');
console.log(`Halo, nama saya adalah ${fullName}, saya tinggal di ${address}, dan umur saya ${age} tahun`);