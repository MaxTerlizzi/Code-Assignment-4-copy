const products = [
  { name: "Laptop", category: "electronics", price: 1500, inventory: 5 },
  { name: "T-Shirt", category: "apparel", price: 20, inventory: 10 },
  { name: "Apple", category: "groceries", price: 2, inventory: 50 },
  { name: "Detergent", category: "household", price: 7, inventory: 20 },
  { name: "Book", category: "books", price: 18, inventory: 8 },
];

// Apply category-based discounts
for (const product of products) {
  switch (product.category) {
    case "electronics":
      product.price *= 0.8;
      break;
    case "apparel":
      product.price *= 0.85;
      break;
    case "groceries":
    case "household":
      product.price *= 0.9;
      break;
    default:
      break;
  }
}

const customerTypes = ["regular", "student", "senior"];

for (let i = 0; i < 3; i++) {
  let customerType = customerTypes[i];
  let total = 0;

  for (const product of products) {
    if (product.inventory > 0) {
      total += product.price;
      product.inventory -= 1;
    }
  }

  if (customerType === "student") {
    total *= 0.95;
  } else if (customerType === "senior") {
    total *= 0.93;
  }

  console.log(`Customer #${i + 1} (${customerType}) Total: $${total.toFixed(2)}`);
}

// Log key/value pairs for a single product
console.log("\nProduct details after discount (first product):");
const sampleProduct = products[0];
for (const key in sampleProduct) {
  console.log(`${key}: ${sampleProduct[key]}`);
}

// Log all product info after inventory update
console.log("\nAll product info after checkout and inventory update:");
for (const product of products) {
  const entries = Object.entries(product);
  const productInfo = entries.map(([key, value]) => `${key}: ${value}`).join(", ");
  console.log(productInfo);
}
