<template>
  <div>
    <h2>Products</h2>
    <div v-for="item in items" :key="item.id">
      <h3>{{ item.name }}</h3>
      <p>₹{{ item.price }}</p>
      <button @click="addToCart(item)">Add to Cart</button>
    </div>

    <hr />

    <h2>Cart</h2>
    <div v-if="cartItems.length === 0">Cart is empty</div>
    <ul>
      <li v-for="c in cartItems" :key="c.id">
        {{ c.name }} (Quantaty {{ c.quantity }}) - ₹{{ c.price * c.quantity }}
      </li>
    </ul>

    <p><strong>Total Items:</strong> {{ totalItems }}</p>
    <p><strong>Total Price:</strong> ₹{{ totalPrice }}</p>
  </div>
</template>

<script>
export default {
  name: "AddToCart",
  data() {
    return {
      items: [
        { id: 1, name: "Wireless Headphones", price: 800 },
        { id: 2, name: "Smart Watch", price: 500 },
        { id: 3, name: "Bluetooth Speaker", price: 250 },
      ],
      cartItems: [],
    };
  },
  methods: {
    addToCart(item) {
      const found = this.cartItems.find((c) => c.id === item.id);

      if (found) {
        found.quantity += 1;
      } else {
        this.cartItems.push({ ...item, quantity: 1 });
      }
    },
  },
  computed: {
    totalItems() {
      return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
    },
    totalPrice() {
      return this.cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
    },
  },
};
</script>
