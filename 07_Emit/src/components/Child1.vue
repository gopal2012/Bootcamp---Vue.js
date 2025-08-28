<template>
<button @click="$emit('increment')">Add</button>
</template>

<script>
export default {
    name: "Child1"
}
</script>