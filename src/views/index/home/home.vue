<template>
  <div class="home">
    <div class="home-content">
      <div class="home-content-title">
        <h2>Welcome to the Career Plan</h2>
        <el-button type="primary" @click="fn">点击按钮</el-button>
        <span class="font-bold border-b-2 border-red-500 text-red-500">2134</span>
      </div>
    </div>
  </div>
</template>
<script setup>
import { debounceMsg, debounce } from '@/utils/debounce'
import { ElMessage } from 'element-plus'
const fn = debounce(() => console.log('点击了按钮'))
</script>
<style scoped>
.home {
  height: 100%;
  background-color: #f5f5f5;
}
.home-content {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.home-content-title {
  margin-bottom: 20px;
}
</style>
