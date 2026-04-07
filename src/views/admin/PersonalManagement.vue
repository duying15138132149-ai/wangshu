<template>
  <el-card>
    <search-form :personalForm="personalForm" :formData="searchForm" @search="handleSearch"
      @export="handleExport"></search-form>
  </el-card>
  <el-card class="personal">
    <public-table :data="tableData" :column="columns">
      <template #operate="{ row }">
        <el-button type="primary">编辑</el-button>
        <el-button type="danger">删除</el-button>
      </template>
    </public-table>
    <el-row>
      <el-col :span="24" style="display: flex; justify-content: flex-end">
        <page-pagination :total="total" :page-size="paramPage.pageSize" :current-page="paramPage.page"
          @size-change="handleSizeChange" @current-change="handleCurrentChange"></page-pagination>
      </el-col>
    </el-row>
  </el-card>
</template>

<script setup lang="ts">
import SearchForm from '@/components/SearchForm.vue'
import PublicTable from '@/components/PublicTable.vue'
import PagePagination from '@/components/PagePagination.vue'
import { ref, reactive, computed } from 'vue'
const paramPage = reactive({
  page: 1,
  pageSize: 2
})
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
]
const tableData = computed(() => {
  const start = (paramPage.page - 1) * paramPage.pageSize
  const end = paramPage.page * paramPage.pageSize
  return allTableData.slice(start, end)
})
const total = computed(() => {
  return allTableData.length
}
)
const handleSizeChange = (val: number) => {
  paramPage.pageSize = val
  paramPage.page = 1
  console.log(111, val)
}
const handleCurrentChange = (val: number) => {
  paramPage.page = val
  console.log(222, val)
}
const personalForm = reactive([
  {
    label: '姓名',
    prop: 'name',
    type: 'input',
    span: 6,
  },
  {
    label: '年龄',
    prop: 'age',
    type: 'input',
    span: 6,
  },
  {
    label: '性别',
    prop: 'sex',
    type: 'select',
    span: 6,
    options: [
      {
        label: '男',
        value: '男'
      },
      {
        label: '女',
        value: '女'
      }],
  },
  {
    label: '部门',
    prop: 'dept',
    type: 'select',
    span: 6,
    options: [
      {
        label: '部门1',
        value: '部门1'
      },
      {
        label: '部门2',
        value: '部门2'
      },
      {
        label: '部门3',
        value: '部门3'
      },
      {
        label: '部门4',
        value: '部门4'
      }],
  },
  {
    label: '角色',
    prop: 'role',
    type: 'select',
    span: 6,
    options: [
      {
        label: '管理员',
        value: '管理员'
      },
      {
        label: '员工',
        value: '员工'
      },
      {
        label: '部门经理',
        value: '部门经理'
      },
      {
        label: '部门主管',
        value: '部门主管'
      },
      {
        label: '部门员工',
        value: '部门员工'
      }
    ]
  }
])
const searchForm = reactive({
  name: '',
  age: '',
  sex: '',
  dept: '',
  role: ''
})
const handleSearch = (val: any) => {
  console.log(1111, val)
}
const handleExport = (val) => {
  console.log(22222, val)
}
</script>

<style scoped>
.personal {
  margin-top: 20px;
}
</style>
