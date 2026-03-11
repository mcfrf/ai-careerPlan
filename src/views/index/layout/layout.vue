<template>
  <div class="header">
    <div class="header-c1">
      <div class="logo">
        <img src="@/assets/svg/logo.svg" alt="Logo" />
      </div>

      <span class="header-title">职业规划智能体</span>
    </div>
    <div class="header-c2"></div>
    <div class="header-c3">
      <div><cp-avatar></cp-avatar></div>
      <!--  <div><cp-logout></cp-logout></div> -->
    </div>
  </div>
  <div class="side-main">
    <div class="side" :style="{ width: isCollapse ? '64px' : '200px' }">
      <div class="sidebar-container">
        <div class="menu">
          <el-menu
            :default-active="route.currentRoute.value.path"
            class="el-menu-vertical-demo"
            :collapse="isCollapse"
            background-color="#ffffff"
            text-color="#333333"
            active-text-color="#165DFF"
            router
          >
            <!-- 首页 -->
            <el-menu-item index="/index">
              <el-icon><House /></el-icon>
              <template #title>首页</template>
            </el-menu-item>

            <!-- AI 能力测评 -->
            <el-menu-item index="/assessment">
              <el-icon><UserFilled /></el-icon>
              <template #title>AI能力测评</template>
            </el-menu-item>

            <!-- 岗位智能匹配 -->
            <el-menu-item index="/match">
              <el-icon><Target /></el-icon>
              <template #title>岗位智能匹配</template>
            </el-menu-item>

            <!-- 职业路径图谱 -->
            <el-menu-item index="/graph">
              <el-icon><Share /></el-icon>
              <template #title>职业路径图谱</template>
            </el-menu-item>

            <!-- 规划报告生成 -->
            <el-menu-item index="/report">
              <el-icon><Document /></el-icon>
              <template #title>规划报告生成</template>
            </el-menu-item>

            <!-- 岗位知识库 -->
            <el-menu-item index="/knowledge">
              <el-icon><Reading /></el-icon>
              <template #title>岗位知识库</template>
            </el-menu-item>

            <!-- 我的收藏 -->
            <el-menu-item index="/collection">
              <el-icon><Star /></el-icon>
              <template #title>我的收藏</template>
            </el-menu-item>

            <!-- 个人中心 -->
            <el-menu-item index="/profile">
              <el-icon><User /></el-icon>
              <template #title>个人中心</template>
            </el-menu-item>

            <!-- 系统管理（二级菜单） -->
            <el-sub-menu index="system">
              <template #title>
                <el-icon><Setting /></el-icon>
                <span>系统管理</span>
              </template>
              <el-menu-item index="/system-data">数据管理</el-menu-item>
              <el-menu-item index="/system-log">操作日志</el-menu-item>
            </el-sub-menu>
          </el-menu>
          <div class="menu-side">
            <span v-show="!isCollapse" @click="isCollapse = true">
              <img src="@/assets/svg/left.svg" alt="Left" />
            </span>
            <span v-show="isCollapse" @click="isCollapse = false">
              <img src="@/assets/svg/right.svg" alt="Right" />
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="main">
      <el-scrollbar>
        <div class="main-content"><router-view></router-view></div
      ></el-scrollbar>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import cpAvatar from '@/component/cp-avatar.vue'
import cpLogout from '@/component/cp-logout.vue'
const route = useRouter()
const isCollapse = ref(false)
console.log('route', route.currentRoute.value)
</script>

<style scoped>
.header {
  width: 100%;
  background-color: #fcfcfd;

  display: flex;
  justify-content: space-between;
  position: sticky;
  box-shadow: 0 0 4px rgba(0, 0, 0, 0.2);
  /* 顶部 Logo + 标题 */
  .header-c1 {
    display: flex;
    align-items: center;
    padding: 12px 12px;
    gap: 8px;
    border-bottom: 1px solid #e6e6e6;
    margin: 0 20px;
  }
  .header-c3 {
    display: flex;
    align-items: center;
    padding: 8px 12px;
    gap: 8px;
    border-bottom: 1px solid #e6e6e6;
    margin: 0 20px;
  }
  .header-title {
    font-size: 17px;
    font-weight: 600;
    color: #333;
    white-space: nowrap;
  }

  .logo {
    font-size: 24px;
    color: #165dff;
    flex-shrink: 0;
  }
  .logo img {
    width: 24px;
    height: 24px;
  }
}
.side-main {
  display: flex;
  height: 100vh;
  width: 100%;
  .main {
    flex: 1;
    overflow-y: auto;
    padding: 20px;
    background-color: #f9faf9;
    .main-content {
      display: flex;
      direction: column;
    }
  }
  .side {
    transition: width 0.35s ease;
    background-color: #ffffff;
    border-right: 1px solid #e6e6e6;
    box-shadow: 8px 8px 14px rgba(0, 0, 0, 0.12);

    .menu {
      position: relative;
      height: 100%;
      &:hover .menu-side {
        opacity: 1;
        visibility: visible;
      }
      .menu-side {
        opacity: 0;
        visibility: hidden;

        transition: all 0.2s ease;
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        right: -10px;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 25px;
        height: 25px;
        background-color: #ffffff;
        border-radius: 50%;
        box-shadow: 0 0 4px rgba(0, 0, 0, 0.2);
        cursor: pointer;
        img {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        &:hover {
          scale: 1.1;
        }
      }

      /* 菜单样式 */
      .el-menu-vertical-demo {
        border: none;
        flex: 1;
        width: 100% !important; /* 修复：强制菜单宽度占满side */
      }

      .el-menu-item {
        position: relative;

        &:hover {
          color: #165dff !important;
          background-color: #f0f7ff !important;

          &::before {
            content: '';
            position: absolute;
            left: 0;
            top: 50%;
            transform: translateY(-50%);
            width: 4px;
            height: 20px;
            background-color: #165dff;
            border-radius: 0 2px 2px 0;
          }
        }
      }
    }
    .sidebar-container {
      display: flex;
      height: 100%; /* 修复：改为100%，适配side的动态高度 */
      background-color: #ffffff;
      border-right: 1px solid #e6e6e6;
      flex-direction: column;
      box-shadow: 4px 0 14px rgba(0, 0, 0, 0.1);
    }
  }
}

/* 折叠/展开按钮 */
.collapse-btn {
  text-align: center;
  padding: 12px 0;
  cursor: pointer;
  font-size: 20px;
  color: #666;
  border-bottom: 1px solid #e6e6e6;
}
.Btn {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  width: 45px;
  height: 45px;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition-duration: 0.3s;
  box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.199);
  background-color: rgb(255, 65, 65);
  /* plus sign */
  .sign {
    width: 100%;
    transition-duration: 0.3s;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .sign svg {
    width: 17px;
  }

  .sign svg path {
    fill: white;
  }
  /* text */
  .text {
    position: absolute;
    right: 0%;
    width: 0%;
    opacity: 0;
    color: white;
    font-size: 1.2em;
    font-weight: 600;
    transition-duration: 0.3s;
  }
  /* hover effect on button width */
  .Btn:hover {
    width: 125px;
    border-radius: 40px;
    transition-duration: 0.3s;
  }

  .Btn:hover .sign {
    width: 30%;
    transition-duration: 0.3s;
    padding-left: 20px;
  }
  /* hover effect button's text */
  .Btn:hover .text {
    opacity: 1;
    width: 70%;
    transition-duration: 0.3s;
    padding-right: 10px;
  }
  /* button click effect*/
  .Btn:active {
    transform: translate(2px, 2px);
  }
}
</style>
