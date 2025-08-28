<template>
<ul>
    <li
    v-for="(fruit,i) in items" :key="i"
    >
    {{ fruit }}
    </li>
</ul>
</template>
<script>
export default {
    name: Array,
    props: {
        items: Array,
        required: true
    }
}
</script>