<script>
import String from './components/String.vue';
import Number from './components/Number.vue';
import Array from './components/Array.vue';
export default {
  components: {
    String,
    Number,
    Array
  }
}
</script>

<template>
  <String title="Hare Krishna"></String>
  <Number name="Krishna" age="19"></Number>
  <Array :items="['Apple', 'Banana']"></Array>

</template>

<style scoped>

</style>
