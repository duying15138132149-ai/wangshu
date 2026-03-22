import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { registerDynamicRoutes, setupRouter } from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import {createPinia} from 'pinia'
import '../src/router/guard/permission' 
const app = createApp(App)

registerDynamicRoutes()

setupRouter(app)

app.mount('#app')
app.use(ElementPlus)
app.use(createPinia())