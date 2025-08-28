<template>
  <div>
    <!-- Buttons to open different modals -->
    <button @click="modal = 1">Open Modal 1</button>
    <button @click="modal = 2">Open Modal 2</button>
    <button @click="modal = 3">Open Modal 3</button>
    <button @click="modal = 4">Open Modal 4</button>

    <!-- Example 1: Use default header & footer -->
    <Modal :show="modal === 1" @close="modal = null">
      <p>This is modal 1 body (default header & footer).</p>
    </Modal>

    <!-- Example 2: Custom header -->
    <Modal :show="modal === 2" @close="modal = null">
      <template #header>
        <h2>Custom Header</h2>
      </template>
      <p>This is modal 2 body content.</p>
    </Modal>

    <!-- Example 3: Custom footer -->
    <Modal :show="modal === 3" @close="modal = null">
      <p>This is modal 3 body.</p>
      <template #footer>
        <button @click="modal = null">Cancel</button>
        <button @click="alert('Saved!')">Save</button>
      </template>
    </Modal>

    <!-- Example 4: Custom header + footer -->
    <Modal :show="modal === 4" @close="modal = null">
      <template #header>
        <h2>Confirmation</h2>
      </template>
      <p>Are you sure you want to delete this item?</p>
      <template #footer>
        <button @click="modal = null">No</button>
        <button @click="alert('Deleted!')">Yes</button>
      </template>
    </Modal>
  </div>
</template>

<script>
import Modal from "./components/Modal.vue";

export default {
  components: { Modal },
  data() {
    return {
      modal: null
    };
  }
};
</script>
