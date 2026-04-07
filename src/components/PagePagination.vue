<template>
    <el-pagination background :total="total" :page-size="pageSize" :current-page="currentPage"
        :page-sizes="[1, 2, 3, 4]" layout="total, sizes, prev, pager, next, jumper" @size-change="handleSizeChange"
        @current-change="handleCurrentChange"></el-pagination>
</template>

<script setup lang="ts">
const props = defineProps({
    total: {
        type: Number,
        default: 0
    },
    pageSize: {
        type: Number,
        default: 10
    },
    currentPage: {
        type: Number,
        default: 1
    }
})
const emit = defineEmits(['current-change', 'size-change'])
const handleSizeChange = (val: number) => {
    emit('size-change', val)
}
const handleCurrentChange = (val: number) => {
    emit('current-change', val)
}
</script>

<style scoped></style>