<template>
  <Header></Header>
  <div class="add-restaurant">
    <h1>🍴 Update Restaurant</h1>
    <form>
      <input
        type="text"
        placeholder="Enter restaurant name..."
        v-model="restaurant.name"
        name="name"
      />
      <input
        type="text"
        placeholder="Enter restaurant contact..."
        v-model="restaurant.contact"
        name="contact"
      />
      <input
        type="text"
        placeholder="Enter restaurant address..."
        v-model="restaurant.address"
        name="address"
      />
      <button type="button" v-on:click="updateRestaurant">
        Update Restaurant
      </button>
    </form>
  </div>
</template>

<script>
import Header from "./Header.vue";
import axios from "axios";
export default {
  name: "Update",
  components: {
    Header,
  },
  data() {
    return {
      restaurant: {
        name: "",
        contact: "",
        address: "",
      },
    };
  },
  methods: {
    async updateRestaurant() {
      const result = await axios.put(`http://localhost:3000/restaurant/${this.$route.params.id}`, {
        name: this.restaurant.name,
        address: this.restaurant.address,
        contact: this.restaurant.contact,
      });
      if (result.status == 200) {
        this.$router.push({ name: "Home" });
      }
    },
  },
  async mounted() {
    let user = localStorage.getItem("user-info");
    if (!user) {
      this.$router.push({ name: "SignUP" });
    }

    const result = await axios.get(
      `http://localhost:3000/restaurant/${this.$route.params.id}`
    );
    console.log(result.data);
    this.restaurant = result.data;
  },
};
</script>

<style scoped>
.add-restaurant {
  max-width: 420px;
  margin: 50px auto;
  padding: 25px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
  text-align: center;
}

.add-restaurant h1 {
  margin-bottom: 20px;
  font-size: 1.8rem;
  color: #ff7043;
}

.add-restaurant form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.add-restaurant input {
  padding: 12px 14px;
  border: 1px solid #ddd;
  border-radius: 10px;
  font-size: 1rem;
  transition: 0.2s ease;
}

.add-restaurant input:focus {
  border-color: #ff7043;
  outline: none;
  box-shadow: 0 0 6px rgba(255, 112, 67, 0.3);
}

.add-restaurant button {
  padding: 12px;
  background: #ff7043;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  cursor: pointer;
  transition: 0.3s ease;
}

.add-restaurant button:hover {
  background: #e66034;
}
</style>
