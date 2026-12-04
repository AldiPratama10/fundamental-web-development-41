// Variable adalah fungsinya untuk menyimpan data
// Syntax = var + namaVariable
var programName = "JCWD";
console.log(programName);

// Rules pembuatan variable
// 1. Nama variable tidak boleh ambigu
// 2. Nama variable bisa ditulis dengan format camelCase, PascalCase, snake_case (Case Sensitive)
// 3. Nama variable tidak boleh diawali dengan angka atau special character (kecuali _ dan $)

// Perbedaan var - let - const
// Nama variable boleh duplikat?
// var = boleh, let = tidak boleh, const = tidak boleh
var studentScore = 100;
var studentScore = 90;
console.log(studentScore);

const programName1 = "JCWD";
const programName2 = "JCDM";
console.log(programName1);
console.log(programName2);

// Isi variable bisa diubah?
// var = bisa, let = bisa, const = tidak bisa
var studentScore1 = 100;
studentScore1 = 90;
console.log(studentScore1);

const studentScore2 = 100;
studentScore2 = 90;
console.log(studentScore2);

// Punya aturan scope?
// var = tidak punya, let = punya, const = punya

const footballName = "Timans";
{
  const footballName = "Malaysia";
  console.log(footballName);
}
console.log(footballName);
