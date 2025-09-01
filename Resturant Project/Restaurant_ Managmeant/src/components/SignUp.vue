<template>
  <div class="signup-container">
    <div class="signup-box">
      <img
        class="logo"
        src="https://marketplace.canva.com/EAFpeiTrl4c/2/0/1600w/canva-abstract-chef-cooking-restaurant-free-logo-a1RYzvS1EFo.jpg"
        alt="Logo"
      />
      <h3>Sign Up</h3>
      <div class="register">
        <input type="text" v-model="name" placeholder="Enter Name..." />
        <input type="text" v-model="email" placeholder="Enter Email..." />
        <input
          type="password"
          v-model="password"
          placeholder="Enter Password..."
        />
        <button v-on:click="signUp">Sign Up</button>
        <button v-on:click="$router.push({name: 'LogIn'})">Log in</button>
      </div>
    </div>
  </div>
</template>
<script>
import axios from "axios";
export default {
  name: "SignUp",
  data() {
    return {
      name: "",
      email: "",
      password: "",
    };
  },
  methods: {
    async signUp() {
      console.log("called", this.name, this.email, this.password);
      let result = await axios.post("http://localhost:3000/users", {
        name: this.name,
        email: this.email,
        password: this.password,
      });
      console.log(result);
      if (result.status == 201) {
        localStorage.setItem("user-info", JSON.stringify(result.data));
        this.$router.push({name:'Home'})
      }
      
    },
  },
  mounted() {
    let user = localStorage.getItem("user-info");
    if(user) {
      this.$router.push({name:'Home'})
    }
  }
};
</script>

<style scoped>
.signup-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh; /* full height */
  background: #f9f5f0;
  font-family: Arial, sans-serif;
}

.signup-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px;
  background: #fff;
  border-radius: 15px;
  box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.15);
  width: 320px;
  text-align: center;
}

.logo {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 50%;
  margin-bottom: 15px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.2);
}

h3 {
  font-size: 22px;
  color: #333;
  margin-bottom: 20px;
}

.register {
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 100%;
}

.register input {
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  outline: none;
  transition: 0.3s;
  font-size: 14px;
}

.register input:focus {
  border-color: #ff7043;
  box-shadow: 0px 0px 6px rgba(255, 112, 67, 0.4);
}

.register button {
  padding: 12px;
  background: #ff7043;
  color: #fff;
  font-weight: bold;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s;
}

.register button:hover {
  background: #e64a19;
}
</style>
