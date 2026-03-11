<template>
  <div class="box">
    <div class="box-l">
      <el-popover placement="top" trigger="hover">
        <template #reference>
          <el-avatar
            src="https://picsum.photos/200/300"
            class="cp-avatar"
            fit="cover"
            :size="45"
            shape="circle"
          ></el-avatar>
        </template>
        <div>
          <el-tag>标签一</el-tag>
          <el-tag>标签二</el-tag>
        </div>
        <div>个性签名：</div>
        <div>
          <el-mention
            type="textarea"
            v-model="introduction"
            placeholder="暂无简介"
            placeholder-class="textarea-placeholder"
            @input=""
            rows="3"
          />
        </div>
      </el-popover>
    </div>
    <div class="box-r">
      {{ username || '登录/注册' }}
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue'
const username = ref('')
const introduction = ref('这是一个简介，介绍了用户的个人信息和技能。')
</script>
<style scoped lang="scss">
.box {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 5px;
}
.cp-avatar {
  border-radius: 50%;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
</style>
