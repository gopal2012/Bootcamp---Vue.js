<template>
  <div class="modal" v-if="show">
    <div class="modal-content">
      <!-- Header slot with default -->
      <header class="modal-header">
        <slot name="header">
          <h3>Default Header</h3>
        </slot>
      </header>

      <!-- Body slot -->
      <main class="modal-body">
        <slot>
          <p>Default Body Content</p>
        </slot>
      </main>

      <!-- Footer slot with default -->
      <footer class="modal-footer">
        <slot name="footer">
          <button @click="$emit('close')">Close</button>
        </slot>
      </footer>
    </div>
  </div>
</template>

<script>
export default {
  name: "Modal",
  props: {
    show: {
      type: Boolean,
      default: false
    }
  }
};
</script>

<style>
.modal {
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(0,0,0,0.5);
  display: flex; justify-content: center; align-items: center;
}
.modal-content {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  width: 400px;
}
.modal-header, .modal-footer {
  margin-bottom: 1rem;
}
</style>
