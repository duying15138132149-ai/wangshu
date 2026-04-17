<template>
    <Child v-model:name="name123" v-model:age="age123"></Child>
</template>

<script setup lang="ts">
import Child from '../components/Child.vue'
import { ref } from 'vue'
const name123 = ref('望舒')
const age123 = ref(0)
</script>
<!-- js是单线程的，为了处理异步任务，引来了时间循环机制。先执行同步任务，然后把异步任务返给任务队列。事件循环就是不断从任务队列取任务去执行，并且按照同步任务，微任务，宏任务的的方式去执行，这就是事件循环的原理。 -->
<style scoped></style>
<!-- http1.1请求要排队，效率低 -->
<!-- http2解决了http1.1请求排队问题，解决了多路并发，但是TCP还是会阻塞 -->
<!-- http3解决了TCP队头阻塞，让请求真正独立 -->
<!-- http信道复用就是在一个连接中同时传输多个请求和响应，提高并发效率，是http2的核心特征 -->