/*
    Di sebuah supermarket terdapat banyak product dengan berbagai category, seperti food & beverage, fashion, dan electronic
    1 - Sebutkan property apa saja yang terdapat di tiap-tiap category product
    Example :
    F&B
    - name
    - price
    - discount
    - expiryDate
    - weight
    - ...

    2 - Buatkan class untuk tiap-tiap category product tersebut
    class FoodBeverage{
        name = '';
        price = 0;
        ...

        constructor(...){...}
    }
*/

class foodBeverage {
  name = "";
  price = 0;
  discount = 0;
  expiryDate = "";
  weight = 0;
  calories = 0;

  constructor(name, price, discount, expiryDate, weight, calories) {
    this.name = name;
    this.price = price;
    this.discount = discount;
    this.expiryDate = expiryDate;
    this.weight = weight;
    this.calories = calories;
  }
}

const FB = new foodBeverage("Chips", 9000, 10, "25-10-2027", 10, 150);
console.log(FB);

class fashion {
  name = "";
  brand = "";
  price = 0;
  discount = 0;
  materials = "";
  size = "";

  constructor(name, brand, price, discount, materials, size) {
    this.name = name;
    this.brand = brand;
    this.price = price;
    this.discount = discount;
    this.materials = materials;
    this.size = size;
  }
}

const fashion1 = new fashion("T-Shirt", "Uniqlo", 399000, 10, "Cotton", "L");
console.log(fashion1);

class electronic {
  name = "";
  brand = "";
  price = 0;
  type = "";
  discount = 0;

  constructor(name, brand, price, type, discount) {
    this.name = name;
    this.brand = brand;
    this.price = price;
    this.type = type;
    this.discount = discount;
  }
}

const electronic1 = new electronic("OLED TV", "Samsung", 15000000, "TV", 0);
console.log(electronic1);
