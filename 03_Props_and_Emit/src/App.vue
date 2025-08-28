<script>
import Fruits from "./components/Fruits.vue";
import ChildToParent from "./components/ChildToParent.vue";
export default {
  components: {
    Fruits,
    ChildToParent,
  },
  methods: {
    getUserName(name) {
      alert(name)
    },
  },
};
</script>

<template>
  <Fruits name="Apple"></Fruits> <br />
  <Fruits name="Banana"></Fruits> <br />

  <ChildToParent :getUser="getUserName" />
</template>

<style scoped></style>
