<template>
  <header class="header">
    <nav class="nav">
      <a href="/">Home</a>
      <a href="/add-restaurant">Add Restaurant</a>
      <a href="/update-restaurant">Update Restaurant</a>
      <a v-on:click="logout">Logout</a>
    </nav>
  </header>
</template>

<script>
export default {
    name: 'Header',
    methods: {
        logout(){
            localStorage.clear();
            this.$router.push({name:'LogIn'})
        }
    }
}
</script>

<style scoped>
.header {
  background: #fff;
  padding: 15px 40px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  border-radius: 0 0 15px 15px;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.nav {
  display: flex;
  justify-content: center;
  gap: 30px;
}

.nav a {
  text-decoration: none;
  font-size: 16px;
  font-weight: bold;
  color: #333;
  padding: 8px 16px;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.nav a:hover {
  background: #ff7043;
  color: #fff;
  box-shadow: 0px 4px 8px rgba(255, 112, 67, 0.4);
}
</style>