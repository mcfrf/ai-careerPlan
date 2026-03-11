<template>
  <div class="knowledge-graph">
    <div ref="graphContainer" class="graph-container"></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Network } from 'vis-network'
import { DataSet } from 'vis-data'

const graphContainer = ref(null)
let network = null

// 模拟从后端获取数据（实际项目中用 axios 请求接口）
const fetchGraphData = async () => {
  // 替换为你的后端接口地址
  // const res = await axios.get('/api/graph-data')
  // return res.data
  return {
    nodes: [
      { id: 1, label: '机器学习', color: '#FFD700', font: { size: 16 } },
      { id: 2, label: '深度学习', color: '#FFD700', font: { size: 16 } },
      { id: 3, label: '计算机视觉', color: '#FFD700', font: { size: 16 } },
      { id: 4, label: '李飞飞', color: '#9370DB', font: { size: 14 } },
      { id: 5, label: 'Transformer', color: '#32CD32', font: { size: 14 } },
      { id: 6, label: '人工智能', color: '#1E90FF', font: { size: 16 } },
    ],
    edges: [
      { from: 1, to: 2, label: '子类', font: { size: 12 }, color: '#666' },
      { from: 3, to: 1, label: '应用', font: { size: 12 }, color: '#666' },
      { from: 4, to: 3, label: '任职', font: { size: 12 }, color: '#666' },
      { from: 5, to: 1, label: '核心算法', font: { size: 12 }, color: '#666' },
      { from: 6, to: 1, label: '子类', font: { size: 12 }, color: '#666' },
      { from: 6, to: 3, label: '应用', font: { size: 12 }, color: '#666' },
    ],
  }
}

onMounted(async () => {
  const data = await fetchGraphData()

  // 创建节点和边数据集
  const nodes = new DataSet(data.nodes)
  const edges = new DataSet(data.edges)

  // 配置图的样式和交互
  const options = {
    nodes: {
      shape: 'box', // 节点形状：矩形（和你图中一致）
      margin: 10,
      font: { color: '#333' },
    },
    edges: {
      arrows: { to: { enabled: true } }, // 显示箭头
      smooth: { enabled: true }, // 平滑连线
    },
    physics: {
      enabled: true, // 开启力导向布局（自动排版）
      solver: 'forceAtlas2Based',
    },
    interaction: {
      dragNodes: true, // 允许拖拽节点
      dragView: true, // 允许拖拽画布
      zoomView: true, // 允许缩放
    },
  }

  // 初始化图谱
  network = new Network(graphContainer.value, { nodes, edges }, options)

  // 可选：监听节点点击事件
  network.on('click', (params) => {
    if (params.nodes.length > 0) {
      console.log('点击了节点:', params.nodes[0])
    }
  })
})
</script>

<style scoped>
.knowledge-graph {
  width: 100%;
  height: 800px;
  border: 1px solid #e6e6e6;
  border-radius: 8px;
}
.graph-container {
  width: 100%;
  height: 100%;
}
</style>
