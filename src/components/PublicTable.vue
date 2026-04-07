<template>
    <el-table :data="data" stripe border>
        <el-table-column v-for="item in column" :label="item.label" :prop="item.prop" :key="item.index">
            <template v-if="item.slot" v-slot="scope">
                <slot :name="item.slot" :row="scope.row"></slot>
            </template>
        </el-table-column>
    </el-table>
</template>

<script setup lang="ts">
const props = defineProps({
    data: {
        type: Array,
        default: () => []
    },
    column: {
        type: Array,
        default: () => []
    }
})
</script>

<style scoped>
.table {
    margin-top: 10px;
}
</style>