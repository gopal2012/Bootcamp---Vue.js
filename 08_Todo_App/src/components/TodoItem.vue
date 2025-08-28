<template>
  <div class="todo-item">
    <p>{{ task }}</p>
    <button @click="$emit('deleteTask')">Delete</button>
  </div>
</template>

<script>
export default {
  name: "TodoItem",
  props: {
    task: { type: String, required: true }
  }
}
</script>

<style scoped>
.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f9f9f9;
  border: 1px solid #ddd;
  padding: 10px 15px;
  border-radius: 4px;
  margin-bottom: 8px;
}

.todo-item p {
  margin: 0;
  font-size: 16px;
}

.todo-item button {
  padding: 5px 10px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.2s;
}

.todo-item button:hover {
  background: #c0392b;
}
</style>
