<script>
import TodoInput from "./components/TodoInput.vue";
import TodoList from "./components/TodoList.vue";

export default {
  components: {
    TodoInput,
    TodoList,
  },
  data() {
    return {
      todoList: [],
    };
  },
  methods: {
    addTaskInArray(task) {
      if (task.trim() !== "") {
        this.todoList.push(task);
      }
    },
    removefromArray(index) {
      this.todoList.splice(index, 1);
    },
  },
};
</script>

<template>
  <div>
    <TodoInput @addTask="addTaskInArray" />
    <TodoList :items="todoList" @deleteTask="removefromArray" />
  </div>
</template>
