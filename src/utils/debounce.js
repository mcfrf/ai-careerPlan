import { ElMessage } from 'element-plus'

export function debounce(fn, delay = 500) {
  let timer = null
  return function (...args) {
    clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
      timer = null
    }, delay)
  }
}

export function throttle(fn, interval = 500) {
  let lastTime = 0
  return function (...args) {
    if (Date.now() - lastTime >= interval) {
      fn.apply(this, args)
      lastTime = Date.now()
    }
  }
}

export const debounceMsg = throttle((msg) => ElMessage.warning(msg), 1000)
