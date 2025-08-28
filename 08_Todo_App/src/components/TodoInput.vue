<template>
  <div class="todo-input">
    <label for="task">Enter your Task :</label>
    <input 
      type="text" 
      v-model="task" 
      name="task" 
      placeholder="Type your task..."
    />
    <button @click="addTask">Add Task</button>
  </div>
</template>

<script>
export default {
  name: "TodoInput",
  data() {
    return {
      task: ""
    }
  },
  methods: {
    addTask() {
      if (this.task.trim() !== "") {
        this.$emit("addTask", this.task);
        this.task = "";
      }
    }
  }
}
</script>

<style scoped>
.todo-input {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.todo-input label {
  font-weight: bold;
}

.todo-input input {
  flex: 1;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.todo-input input:focus {
  border-color: #42b883;
  outline: none;
}

.todo-input button {
  padding: 8px 12px;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.2s;
}

.todo-input button:hover {
  background: #369f6e;
}
</style>
