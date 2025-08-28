<script>
import Child1 from "./components/Child1.vue";
import PassData from "./components/PassData.vue";
export default {
  components: {
    Child1,PassData,
  },
  data() {
    return {
      count: 0,
      message: '',
    };
  },
  methods: {
    incrementCount() {
      this.count++;
    },
    getMessage(msg){
      this.message = msg;
    }
  },
};
</script>

<template>
  <div>
    <p>Count : {{ count }}</p>
    <Child1 @increment="incrementCount"></Child1>
  </div>
  <br />
  <hr />
  <div>
    <h1>Passing Data Exaple</h1>
    <PassData @send-message="getMessage"></PassData>
    <p>{{ message }}</p>

  </div>
</template>

<style scoped></style>
