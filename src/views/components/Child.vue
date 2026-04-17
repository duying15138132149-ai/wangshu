<template>
    <div>
        <el-input v-model="qqq" placeholder="请输入用户名"></el-input>
        <el-input v-model="age1" placeholder="请输入年龄"></el-input>
    </div>
</template>

<script setup lang="ts">
const qqq = defineModel('name')
const age1 = defineModel('age')
</script>

<style scoped></style>