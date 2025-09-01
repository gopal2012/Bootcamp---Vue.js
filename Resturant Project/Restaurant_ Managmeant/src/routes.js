import Home from "./components/Home.vue";
import SignUp from "./components/SignUp.vue";
import Login from "./components/Login.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    name: "Home",
    component: Home,
    path: "/",
  },
  {
    name: "SignUP",
    component: SignUp,
    path: "/sign-up",
  },
  {
    name: "LogIn",
    component: Login,
    path: "/log-in",
  },
  
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
