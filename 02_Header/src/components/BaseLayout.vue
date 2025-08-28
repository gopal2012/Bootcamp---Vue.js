<template>
  <div class="layout">
    <header class="header">
      <Header />
    </header>

    <!-- Left Sidebar -->
    <aside class="sidebar-left">
        <LeftSideBar></LeftSideBar>
    </aside>

    <!-- Main Content -->
    <main class="main">
      <slot></slot> <!-- Page content goes here -->
    </main>

    <!-- Right Sidebar -->
    <aside class="sidebar-right">
      <RightSidebar></RightSidebar>
    </aside>

    <!-- Footer -->
    <footer class="footer">
      <p>My Footer © 2025</p>
    </footer>
  </div>
</template>

<script>
import Header from './Header.vue';
import LeftSideBar from './LeftSideBar.vue';
import RightSidebar from './RightSidebar.vue';
export default {
  name: 'BaseLayout',
  components: {
    Header,
    LeftSideBar,
    RightSidebar
  }
}
</script>

<style scoped>
.layout {
  display: grid;
  grid-template-areas:
    "header header header"
    "sidebar-left main sidebar-right"
    "footer footer footer";
  grid-template-columns: 200px 1fr 300px;
  grid-template-rows: 60px 1fr 40px;
  height: 100vh;
}

.header {
  grid-area: header;
  background: #333;
  color: white;
  /* display: flex; */
  align-items: center;
  padding: 0 10px;
}

.sidebar-left {
  grid-area: sidebar-left;
  background: #f4f4f4;
  padding: 10px;
}

.sidebar-right {
  grid-area: sidebar-right;
  background: #f4f4f4;
  padding: 10px;
}

.main {
  grid-area: main;
  padding: 15px;
  background: white;
  overflow-y: auto;
}

.footer {
  grid-area: footer;
  background: #333;
  color: white;
  text-align: center;
  line-height: 40px;
}
</style>
