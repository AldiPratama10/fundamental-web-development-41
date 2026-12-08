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

class Product {
    constructor(name, price, discount, category){
        this.name =  name
        this.price = price
        this.discount = discount
        this.category = category
    }
}

class foodBeverage extends Product{
    constructor(name, price, discount, expiryDate, weight, calories, flavour, category){
        super(name, price, discount, category)
        this.expiryDate = expiryDate
        this.weight = weight
        this.calories = calories
        this.flavour = flavour
    }
}

class Fashion extends Product{
    constructor(name, price, discount, size, color, material, brand, category, gender){
        super(name, price, discount, category)
        this.size = size
        this.color = color
        this.material = material
        this.brand = brand
        this.gender = gender
    }
}