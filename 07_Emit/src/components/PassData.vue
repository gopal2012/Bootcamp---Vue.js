<template>
 <button @click="$emit('send-message','Hello Parent!')">send (Hello Parent)</button>
</template>

<script>
export default {
    name: "PassData"
}
</script>