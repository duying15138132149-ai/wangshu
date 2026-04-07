<template>
    <el-card>
        <search-form :personalForm="projectForm" :formData="formData" @search="handleSearch"
            @export="handleExport"></search-form>
    </el-card>
    <el-card class="personal">
        <table-pagination :data="tableData" :column="columns" :total="total" :page-size="paramPage.pageSize"
            :current-page="paramPage.page" @current-change="handleCurrentChange" @size-change="handleSizeChange"> >
            <template #operate="{ row }">
                <el-button type="primary">编辑</el-button>
                <el-button type="danger">删除</el-button>
            </template>
        </table-pagination>
    </el-card>
</template>

<script setup lang="ts">
import TablePagination from '@/components/tablePagination.vue'
import SearchForm from '@/components/SearchForm.vue'
import { reactive, computed } from 'vue'
const allTableData = [
    { name: '张三', sex: '男', dept: '部门1', role: '管理员' },
    { name: '李四', sex: '男', dept: '部门2', role: '员工' },
    { name: '望舒', sex: '女', dept: '部门3', role: '员工' },
    { name: '白榆', sex: '男', dept: '部门4', role: '员工' },
    { name: '望舒', sex: '女', dept: '部门3', role: '员工' },
    { name: '望舒', sex: '女', dept: '部门3', role: '员工' },
    { name: '望舒', sex: '女', dept: '部门3', role: '员工' },
    { name: '望舒', sex: '女', dept: '部门3', role: '员工' },
    { name: '望舒', sex: '女', dept: '部门3', role: '员工' },
    { name: '李四', sex: '男', dept: '部门2', role: '员工' },
    { name: '李四', sex: '男', dept: '部门2', role: '员工' },
]
const columns = [
    {
        index: '1',
        label: '姓名',
        prop: 'name'
    },
    {
        index: '2',
        label: '性别',
        prop: 'sex'
    },
    {
        index: '3',
        label: '部门',
        prop: 'dept'
    },
    {
        index: '4',
        label: '角色',
        prop: 'role'
    },
    {
        label: '操作',
        slot: 'operate'
    },
]
const paramPage = reactive({
    page: 1,
    pageSize: 2
})
const handleCurrentChange = (val) => {
    paramPage.page = val;
}
const handleSizeChange = (val) => {
    paramPage.pageSize = val;
    paramPage.page = 1;
}
const tableData = computed(() => {
    return allTableData.slice((paramPage.page - 1) * paramPage.pageSize, paramPage.page * paramPage.pageSize)
})
const total = computed(() => {
    return allTableData.length
})
const projectForm = reactive([
    {
        label: '项目名称',
        prop: 'projectName',
        type: 'input',
        span: 6
    },
    {
        label: '项目描述',
        prop: 'projectDesc',
        type: 'input',
        span: 6
    },
    {
        label: '项目负责人',
        prop: 'projectLeader',
        type: 'input',
        span: 6
    },
    {
        label: '项目优先级',
        prop: 'projectPriority',
        type: 'input',
        span: 6
    },
    {
        label: '项目状态',
        prop: 'projectStatus',
        type: 'select',
        span: 6,
        options: [
            {
                label: '进行中',
                value: '1'
            },
            {
                label: '已完成',
                value: '2'
            },
            {
                label: '暂停',
                value: '3'
            },
        ]
    }
])
const formData = reactive({
    projectName: '',
    projectDesc: '',
    projectLeader: '',
    projectPriority: '',
    projectStatus: ''
})
const handleSearch = () => {
    console.log(formData)
}
const handleExport = () => {
    console.log('导出')
}
</script>

<style scoped>
.personal {
    margin-top: 20px;
}
</style>