<template>
  <div class="not-found">
    <div class="content">
      <img src="@/assets/svg/404Error.svg" alt="404" class="image" />

      <h1>404 - 页面未找到</h1>
      <p>您访问的页面不存在。</p>

      <el-button type="primary" size="large" @click="goHome"> 返回首页 </el-button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

const goHome = () => {
  router.push('/')
}
</script>

<style scoped>
.not-found {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100%;
  flex-direction: column;
  background: linear-gradient(135deg, #e0f2fe 0%, #f9fafb 100%);
}

.content {
  text-align: center;
  animation: fadeIn 1s ease-in-out;
}

.image {
  width: 320px;
  max-width: 80%;
  margin-bottom: 20px;
  animation: float 3s ease-in-out infinite;
}

h1 {
  font-size: 36px;
  font-weight: 700;
  color: #3b82f6;
  margin-bottom: 10px;
}

p {
  color: #6b7280;
  font-size: 18px;
  margin-bottom: 25px;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}
</style>
