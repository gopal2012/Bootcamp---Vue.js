<template>
  <ul class="todo-list">
    <li v-for="(task, index) in items" :key="index">
      <TodoItem 
        :task="task" 
        @deleteTask="$emit('deleteTask', index)" 
      />
    </li>
  </ul>
</template>

<script>
import TodoItem from "./TodoItem.vue"

export default {
  name: "TodoList",
  components: { TodoItem },
  props: {
    items: { type: Array, required: true }
  }
}
</script>

<style scoped>
.todo-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.todo-list li {
  margin-bottom: 10px;
}
</style>
