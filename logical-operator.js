// Logical Operator

/*
    AND (&&)
    - Apabila salah 1 kondisi bernilai false, hasil akhir akan false
    - Apabila ingin output akhir bernilai true, semua kondisi harus bernilai true

    OR (||)
    - Apabila salah 1 kondisi bernilai true, hasil akhir akan true
    - Apabila ingin output akhir bernilai false, semua kondisi harus bernilai false

    NOT (!)
    - Negasi / kebalikan

*/

// AND
console.log(10 === 10 && 1 === "1"); // True AND False -> False
console.log(String(123) == "123" && 10 === "10" && Number("1") === "1"); // True AND False AND False -> False
console.log(1 === 1 && 2 === 2 && "abc" === "abc"); // True AND True AND True -> True

// OR
console.log("abc" == "ABC" || 1 === 1); // False OR True -> True
console.log(parseInt("123abc") === Number("123abc") || 100 !== "100"); // False OR True -> True
console.log(NaN === NaN);
const randomStr = "z123abc1";
console.log(parseInt(randomStr)); // Cutting point parseInt itu saat ketemu alfabet
console.log(Number(randomStr));
console.log("abc" === "ABC" || (1 === 1 && 10 === "10")); // False OR True -> True AND False -> False

// NOT
console.log(!(1 === 1 && 2 == "2")); // !(True) -> false
