<template>
    <p>{{ name }} is {{ age }} years old.</p>
</template>
<script>
export default {
    name: Number,
    props: {
        name: String,
        age: {
            type: Number,
            default: 18
        }
    }
}
</script>