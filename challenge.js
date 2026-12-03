/*
    Buat program untuk menghitung total belanja customer dengan ketentuan:
    1. Apabila total belanja >= 200.000 dan memiliki member -> Akan mendapatkan diskon sebesar 5%
    2. Apabila total belanja >= 200.000 dan tidak memiliki member -> Akan mendapatkan diskon sebesar 3%
    3. Apabila total belanja < 200.000 (member/non-member) -> Tidak mendapatkan diskon

    Example:

        const TotalPrice = 210000
        const isMember   = true

        Output:
            Total Belanja : Rp210.000
            Diskon        : 5%
            Potongan      : Rp10.500
            Total Bayar   : Rp199.500

*/

/*
const TotalPrice = 210000
const isMember = false


if(TotalPrice >= 200000 && isMember === true){
    const discount = TotalPrice * 0.05;
    const totalPayment = TotalPrice - discount;
    console.log(`Total Belanja: ${TotalPrice}`)
    console.log("Diskon : 5%")
    console.log(`Potongan : ${discount}`)
    console.log(`Total Bayar : ${totalPayment}`)
}else if(TotalPrice >= 200000 && isMember === false){
    const discount = TotalPrice * 0.03
    const totalPayment = TotalPrice - discount
    console.log(`Total Belanja: ${TotalPrice}`)
    console.log("Diskon : 3%")
    console.log(`Potongan : ${discount}`)
    console.log(`Total Bayar : ${totalPayment}`)
}else{
    console.log(`Total Belanja: ${TotalPrice}`)
    console.log("Diskon : -")
    console.log(`Potongan : 0`)
    console.log(`Total Bayar : ${TotalPrice}`)
}
*/

// Much more efficient code

const totalPrice = 210000;
const isMember = true;
const minPurchase = 300000;
let discount = 0;
let deduction = 0;
let totalPayment = 0;

if (totalPrice >= 200000 && isMember === true) {
  discount = 0.05;
  deduction = totalPrice * discount;
  totalPayment = totalPrice - deduction;
} else if (TotalPrice >= 200000 && isMember === false) {
  discount = 0.03;
  deduction = totalPrice * discount;
  totalPayment = totalPrice - deduction;
} else {
  discount = 0;
  deduction = totalPrice * discount;
  totalPayment = totalPrice - deduction;
}

console.log(`Total Belanja: ${totalPrice}`);
console.log(`Diskon : ${(discount*100).toFixed(1)}%`);
console.log(`Potongan : ${deduction}`);
console.log(`Total Bayar : ${totalPayment}`);
