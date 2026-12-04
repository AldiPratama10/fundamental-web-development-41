// Methods : Kode siap pakai, berfungsi untuk manipulasi data

// String Methods
// Slice
// .slice(startIndex, endIndex)
const description = "Lorem ipsum dolor amet";
console.log(description.slice(0, 5)); // Slice index ke-0 sampai ke-4 -> 'Lorem'
console.log(description.slice(3, 6)); // Slice inde ke-3 sampai ke-6  -> 'em '
console.log(description.slice(8, 4)); // Outputnya kosong karena startIndex tidak boleh lebih dari endIndex
console.log(description.slice(0, 1000)); // Semuanya

// Substring
// .substring(startIndex, endIndex)
const title = "Belajar Pemrograman";
console.log(title.substring(0, 5)); // Slice index ke-0 samapi index ke-4
console.log(title.substring(5, 0)); // Direverse .substring(0, 5)
console.log(title.substring(1000, 0));

// Replace
// .replace(findText, newText)
const desc = "Belajar pemrograman Javascript dan JavaScript";
console.log(desc.replace("Javascript", "Typescript"));

// toUpperCase & toLowerCase
// .toUpperCase -> Mengkoversi menjadi huruf besar
// .toLowerCase -> Mengkonversi menjadi huruf kecil
const alphabets = "abcDEF";
console.log(alphabets.toUpperCase());
console.log(alphabets.toLowerCase());

// IndexOf & LastIndexOf
// .indexOf -> Mencari index suatu data
// .lastIndexOf -> Mencari index terakhir suatu data
const characters = "Purwadhika Digital School";
console.log(characters.indexOf("a"));
console.log(characters.lastIndexOf("a"));

// Search
// .search(findText) -> Mencari suatu karakter, outputnya berupa indexnya
const Description = "Belajar Web Development";
console.log(Description.search("W"));
