<template>
  <h1>Child component</h1>

  <button @click="getUser(userName)">Send User name</button>
</template>
<script>
export default {
  name: "ChildToParent",
  data(){
    return{
        userName: "Gapal"
    }
  },
  props: {
    getUser: Function
  }
};
</script>
