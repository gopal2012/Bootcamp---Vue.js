<template>
  <div>
    <Header />

    <div class="home-container">
      <h1 class="welcome">Hello {{ name }}, welcome to the Home Page</h1>

      <div class="table-wrapper">
        <table class="restaurant-table">
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Contact</th>
              <th>Address</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in restaurants" :key="item.id">
              <td>{{ item.id }}</td>
              <td>{{ item.name }}</td>
              <td>{{ item.contact }}</td>
              <td>{{ item.address }}</td>
              <td>
                <router-link :to="'/update/' + item.id">Update</router-link>
                <button @click="deleteResto(item.id)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import Header from "./Header.vue";
import axios from "axios";

export default {
  name: "Home",
  components: {
    Header,
  },
  data() {
    return {
      name: "",
      restaurants: [],
    };
  },
 methods: {
  async deleteResto(id) {
    let result = await axios.delete("http://localhost:3000/restaurant/" + id);
    console.log(result.data);
    if (result.status == 200) {
      this.loaddata();
    }
  },

  async loaddata() {
    let user = localStorage.getItem("user-info");

    if (!user) {
      this.$router.push({ name: "SignUP" });
      return;
    }

    this.name = JSON.parse(user).name;
    let result = await axios.get("http://localhost:3000/restaurant");
    console.log(result.data);
    this.restaurants = result.data;
  }
},
  async mounted() {
    let user = localStorage.getItem("user-info");

    if (!user) {
      this.$router.push({ name: "SignUP" });
      return;
    }
    this.name = JSON.parse(user).name;
    let result = await axios.get("http://localhost:3000/restaurant");
    console.log(result.data);
    this.restaurants = result.data;
  },
};
</script>

<style scoped>
/* Welcome Text */
.welcome {
  text-align: center;
  margin: 20px 0;
  font-size: 1.8rem;
  font-weight: bold;
  color: #333;
}

/* Restaurant Table */
.restaurant-table {
  width: 80%;
  margin: 20px auto;
  border-collapse: collapse;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.restaurant-table th {
  background: #ff7043;
  color: white;
  padding: 14px;
  text-align: left;
  font-size: 1rem;
}

.restaurant-table td {
  padding: 12px 14px;
  border-bottom: 1px solid #f0f0f0;
  color: #444;
}

/* Hover effect */
.restaurant-table tbody tr:hover {
  background: #fff4ef;
  transition: 0.2s;
}
</style>
