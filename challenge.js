// Create a function to convert Excel sheet column title to its corresponding column number.
// ● Example :
// A -> 1
// B -> 2
// C -> 3
// ...
// Z -> 26
// AA -> 27
// AB -> 28
// …
// Example :
// Input : AB
// Output : 28

function excelSheet(column){
    let sum = 0;

    for(let i = 0;i < column.length;i++){
        sum = sum * 26 + (column.charCodeAt(i) - 'A'.charCodeAt(0) + 1)
    }

    return sum;
}

console.log(excelSheet("Z"))