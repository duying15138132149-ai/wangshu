<template>
    <div>
        任务管理
    </div>
</template>

<script setup lang="ts">
const str = "我喜欢吃苹果，苹果很好吃，苹果很甜"
console.log(str.replaceAll("苹果", "香蕉"))
</script>
<!-- js是单线程的，为了处理异步任务，引来了时间循环机制。先执行同步任务，然后把异步任务返给任务队列。事件循环就是不断从任务队列取任务去执行，并且按照同步任务，微任务，宏任务的的方式去执行，这就是事件循环的原理。 -->
<style scoped></style>