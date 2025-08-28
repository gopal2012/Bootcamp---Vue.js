<template>
  <ul>
    <li v-for="(Menu, index) in leftSidebarMenu" :key="index">
      <a :href="Menu.link">{{ Menu.icon }} {{ Menu.name }}</a>
    </li>
  </ul>
</template>
<script>
export default {
  name: "LeftSideBar",
  data() {
    return {leftSidebarMenu: [
      { name: "Dashboard", icon: "🏠", link: "/" },
      { name: "Profile", icon: "👤", link: "/profile" },
      { name: "Messages", icon: "✉️", link: "/messages" },
      { name: "Settings", icon: "⚙️", link: "/settings" },
      { name: "Help", icon: "❓", link: "/help" }
    ]}
  },
};
</script>

<style scoped>
ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

li {
  margin-bottom: 8px;
}

a {
  display: flex;
  align-items: center;
  gap: 8px; 
  padding: 10px 14px;
  text-decoration: none;
  color: #333;
  border-radius: 6px;
  transition: background 0.2s ease, color 0.2s ease;
}

a:hover {
  background: #f0f0f0;
  color: #000;
}

/* Optional active state */
a.active {
  background: #e3e3e3;
  font-weight: 600;
}

:host {
  display: block;
  width: 250px;
  background: #fafafa;
  padding: 15px;
  border-right: 1px solid #ddd;
}
</style>

