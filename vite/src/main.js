import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

createApp(App).mount('#app')

// 本地开发和预览不计入原站的百度统计。
if (import.meta.env.PROD && ['love521.top', 'www.love521.top'].includes(location.hostname)) {
  window._hmt = window._hmt || []
  const script = document.createElement('script')
  script.src = 'https://hm.baidu.com/hm.js?794e793ba5218d76bddb674da5773043'
  document.head.append(script)
}
