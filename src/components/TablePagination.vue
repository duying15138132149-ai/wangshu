<template>
    <el-table :data="data" stripe border>
        <el-table-column v-for="item in column" :label="item.label" :prop="item.prop" :key="item.index">
            <template v-if="item.slot" v-slot="scope">
                <slot :name="item.slot" :row="scope.row"></slot>
            </template>
        </el-table-column>
    </el-table>
    <el-row>
        <el-col :span="24" style="display:flex;justify-content:flex-end;">
            <el-pagination background layout="total, sizes, prev, pager, next, jumper" :total="total"
                :page-size="pageSize" :page-sizes="[1, 2, 3, 4]" :current-page="currentPage"
                @size-change="handleSizeChange" @current-change="handleCurrentChange"></el-pagination>
        </el-col>
    </el-row>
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
    },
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
const emit = defineEmits(['size-change', 'current-change'])
const handleCurrentChange = (val: number) => {
    emit('current-change', val)
}
const handleSizeChange = (val: number) => {
    emit('size-change', val)
}
</script>

<style scoped>
.table {
    margin-top: 10px;
}
</style>