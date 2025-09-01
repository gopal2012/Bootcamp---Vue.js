<template>
  <h1>Hello Vue App 👋</h1>
</template>

<script>
import axios from "axios";

export default {
  name: "App",
  async mounted() {
    let result = await axios.get("https://jsonplaceholder.typicode.com/users");
    console.log("Fetched TODO:", result.data);
  },
};
</script>

<style></style>
