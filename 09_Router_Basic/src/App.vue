<template>
  <div>
    <h1>Vue Router Example</h1>

    <nav class="navbar">
      <router-link to="/">Home</router-link>
      <router-link to="/posts">Posts</router-link>
      <router-link to="/about">About</router-link>
    </nav>

    <br />

    <router-view />
  </div>
</template>

<style>
/* Navigation bar container */
.navbar {
  background-color: #35495e; /* Dark blue-gray */
  padding: 10px 20px;
  display: flex;
  gap: 20px;
  border-radius: 5px;
}

/* Navigation links */
.navbar a {
  color: #fff; /* White text */
  text-decoration: none;
  font-weight: bold;
  transition: color 0.3s ease;
}

/* Hover effect */
.navbar a:hover {
  color: #42b983; /* Vue green */
}

/* Active page link */
.router-link-active {
  border-bottom: 2px solid #42b983;
  padding-bottom: 2px;
}
</style>
