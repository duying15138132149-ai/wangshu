<template>
    <el-form :model="formData">
        <el-row :gutter="20">
            <el-col v-for="item in personalForm" :key="item.prop" :span="item.span || 6">
                <el-form-item :label="item.label">
                    <el-input v-if="item.type === 'input'" v-model="formData[item.prop]"
                        :placeholder="`请输入${item.label}`" clearable></el-input>
                    <el-select v-else-if="item.type === 'select'" v-model="formData[item.prop]"
                        :placeholder="`请输入${item.label}`" clearable>
                        <el-option v-for="option in item.options" :key="option.key" :label="option.label"
                            :value="option.value"></el-option>
                    </el-select>
                </el-form-item>
            </el-col>
        </el-row>
        <el-col :span="24" class="btn-group">
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button type="primary" @click="handleExport">导出</el-button>
        </el-col>
    </el-form>

</template>

<script setup lang="ts">
const props = defineProps({
    personalForm: {
        type: Array,
        default: () => []
    },
    formData: {
        type: Object,
        default: () => ({})
    }
})
const emit = defineEmits(['search', 'export'])

const handleSearch = () => {
    emit('search', props.formData)
}
const handleExport = () => {
    emit('export', props.formData)
}
</script>

<style scoped>
.btn-group {
    display: flex;
    justify-content: flex-end;
}
</style>