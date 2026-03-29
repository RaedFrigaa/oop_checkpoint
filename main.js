// ------------------------------
// 1. Product Class
// ------------------------------
class Product {
  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
}

// ------------------------------
// 2. ShoppingCartItem Class
// ------------------------------
class ShoppingCartItem {
  constructor(product, quantity) {
    this.product = product;
    this.quantity = quantity;
  }

  // Calculate total price for this item
  getTotalPrice() {
    return this.product.price * this.quantity;
  }
}

// ------------------------------
// 3. ShoppingCart Class
// ------------------------------
class ShoppingCart {
  constructor() {
    this.items = []; // array of ShoppingCartItem
  }

  // Add an item to the cart
  addItem(product, quantity) {
    // Check if item already exists
    const existingItem = this.items.find(
      (item) => item.product.id === product.id,
    );
    if (existingItem) {
      existingItem.quantity += quantity; // update quantity
    } else {
      const newItem = new ShoppingCartItem(product, quantity);
      this.items.push(newItem);
    }
  }

  // Remove an item by product id
  removeItem(productId) {
    this.items = this.items.filter((item) => item.product.id !== productId);
  }

  // Get total quantity of items
  getTotalQuantity() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  // Display all cart items
  displayCart() {
    console.log("Shopping Cart:");
    if (this.items.length === 0) {
      console.log("Cart is empty");
    } else {
      this.items.forEach((item) => {
        console.log(
          `${item.product.name} - $${item.product.price} x ${item.quantity} = $${item.getTotalPrice()}`,
        );
      });
      console.log(`Total items: ${this.getTotalQuantity()}`);
      console.log(
        `Total price: $${this.items.reduce((sum, item) => sum + item.getTotalPrice(), 0)}`,
      );
    }
  }
}

// ------------------------------
// 4. Test the Classes
// ------------------------------

// Create products
const apple = new Product(1, "Apple", 2);
const banana = new Product(2, "Banana", 1);
const orange = new Product(3, "Orange", 3);

// Create shopping cart
const cart = new ShoppingCart();

// Add items to cart
cart.addItem(apple, 3);
cart.addItem(banana, 5);
cart.addItem(orange, 2);

// Display cart
cart.displayCart();
/*
Shopping Cart:
Apple - $2 x 3 = $6
Banana - $1 x 5 = $5
Orange - $3 x 2 = $6
Total items: 10
Total price: $17
*/

// Remove an item (Banana)
cart.removeItem(2);

// Display cart again
cart.displayCart();
/*
Shopping Cart:
Apple - $2 x 3 = $6
Orange - $3 x 2 = $6
Total items: 5
Total price: $12
*/
