<script setup>
import { ref,reactive,onMounted} from 'vue'
import { useRouter } from 'vue-router'
import {loginData} from '@/api/user.js'
import {ElMessage} from 'element-plus'
import {useMenuStore} from '@/store/menu'
import {dynamicRoutes} from '../../router/routes/dynamic-routes.js'
import AppLayout from '@/layouts/AppLayout.vue'
const menuStore=useMenuStore()
const loginMode = ref('account')
const captcha = ref('')
const captchaInput = ref('')
//登录页面的逻辑就是先调用登录接口，然后获取接口里面的token存入localStorage中，然后再把动态路由菜单存入Pinia,然后进行路由跳转
const handleLogin = async() => {
 try{
  const res = await loginData(form)
  ElMessage.success('登录成功')
  localStorage.setItem('token',res.data.token)
  menuStore.setMenuList(dynamicRoutes)
  router.push('/personnelManagement')
 }catch(err){
  ElMessage.error(err.message)
 }
}   
const createCaptcha = () => {
  const str =
    '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  let result = ''
  for (let i = 0; i < 4; i++) {
    const index =
      Math.floor(Math.random() * str.length)
    result += str[index]
  }
  captcha.value = result
}

const reFresh = () => {
createCaptcha()
}
const router = useRouter()
const form = reactive({
  username: '望舒',
  password: '123456'
})
onMounted(()=>{
  createCaptcha()
})
</script>

<template>
  <div class="login-page">
    <section class="login-hero">
      <p class="hero-tag">Wangshu Platform</p>
      <h1>望舒自学程序开发</h1>
      <p class="hero-text">
        面向自学项目管理的后台工作台，统一管理人员、项目、任务、文件协作、工时与消息通知。
      </p>

      <div class="hero-panels">
        <article class="hero-panel">
          <span>01</span>
          <div>
            <strong>多模块协同</strong>
            <p>人员、项目与任务数据集中管理，布局更接近真实后台系统。</p>
          </div>
        </article>
        <article class="hero-panel">
          <span>02</span>
          <div>
            <strong>动态路由菜单</strong>
            <p>一级菜单来自动态路由定义，后续接权限控制时可以直接复用。</p>
          </div>
        </article>
        <article class="hero-panel">
          <span>03</span>
          <div>
            <strong>微信扫码登录</strong>
            <p>支持在账号登录之外展示扫码入口，更贴近常见企业后台登录方式。</p>
          </div>
        </article>
      </div>
    </section>

    <section class="login-card">
      <div class="login-card-header">
        <p class="card-tag">Sign In</p>
        <h2>欢迎登录</h2>
        <p>本页当前为静态布局设计，已加入账号登录和微信扫码登录两种入口。</p>
      </div>

      <div class="login-switcher">
        <button
          type="button"
          class="switch-button"
          :class="{ 'is-active': loginMode === 'account' }"
          @click="loginMode = 'account'"
        >
          账号登录
        </button>
        <button
          type="button"
          class="switch-button"
          :class="{ 'is-active': loginMode === 'wechat' }"
          @click="loginMode = 'wechat'"
        >
          微信扫码
        </button>
      </div>

      <form v-if="loginMode === 'account'" class="login-form">
        <label class="form-item">
          <span>用户名</span>
          <input type="text" placeholder="请输入用户名" />
        </label>

        <label class="form-item">
          <span>密码</span>
          <input type="password" placeholder="请输入密码" showPassword />
        </label>

        <div class="captcha-row">
          <label class="form-item captcha-input">
            <span>验证码</span>
            <input type="text" placeholder="请输入验证码" v-model="captchaInput" />
          </label>

          <div class="captcha-box" aria-label="验证码图片">
            <strong>{{ captcha }}</strong>
            <small @click="reFresh">点击刷新</small>
          </div>
        </div>

        <div class="form-options">
          <label class="remember-option">
            <input type="checkbox" />
            <span>记住登录状态</span>
          </label>
          <a href="javascript:void(0)">忘记密码</a>
        </div>

        <button type="button" class="submit-button" @click="handleLogin">点击登录</button>
      </form>

      <div v-else class="wechat-login-panel">
        <div class="wechat-tip">
          <span class="wechat-badge">WeChat</span>
          <p>请使用微信扫描二维码登录，扫码后可在手机端确认身份。</p>
        </div>

        <div class="wechat-qr-card">
          <div class="wechat-qr" aria-label="微信扫码二维码"></div>
        </div>

        <div class="wechat-actions">
          <p>二维码 30 秒后自动刷新，若已失效请重新获取。</p>
          <button type="button" class="secondary-button">刷新二维码</button>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(420px, 540px);
  padding: 24px;
  gap: 24px;
  background:
    radial-gradient(circle at top left, rgba(56, 189, 248, 0.18), transparent 28%),
    radial-gradient(circle at bottom right, rgba(249, 115, 22, 0.14), transparent 24%),
    linear-gradient(135deg, #09142f 0%, #13213f 42%, #eef4ff 42%, #f8fafc 100%);
}

.login-hero,
.login-card {
  border-radius: 32px;
}

.login-hero {
  position: relative;
  overflow: hidden;
  padding: 42px;
  color: #eff6ff;
  background:
    radial-gradient(circle at top right, rgba(45, 212, 191, 0.22), transparent 22%),
    linear-gradient(160deg, rgba(15, 23, 42, 0.72), rgba(15, 23, 42, 0.92));
  border: 1px solid rgba(148, 163, 184, 0.16);
}

.hero-tag,
.hero-text,
.card-tag,
.login-card-header h2,
.login-card-header p,
.wechat-tip p,
.wechat-actions p {
  margin: 0;
}

.hero-tag,
.card-tag {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.hero-tag {
  color: #7dd3fc;
}

.login-hero h1 {
  margin: 16px 0 0;
  max-width: 12ch;
  font-size: clamp(40px, 6vw, 64px);
  line-height: 1.08;
}

.hero-text {
  margin-top: 18px;
  max-width: 620px;
  color: #cbd5e1;
  font-size: 18px;
  line-height: 1.8;
}

.hero-panels {
  margin-top: 42px;
  display: grid;
  gap: 16px;
}

.hero-panel {
  display: grid;
  grid-template-columns: 60px 1fr;
  gap: 18px;
  padding: 18px 20px;
  border-radius: 22px;
  background: rgba(15, 23, 42, 0.5);
  border: 1px solid rgba(148, 163, 184, 0.18);
}

.hero-panel span {
  width: 60px;
  height: 60px;
  display: grid;
  place-items: center;
  border-radius: 18px;
  background: linear-gradient(135deg, #0ea5e9, #14b8a6);
  color: #eff6ff;
  font-weight: 700;
}

.hero-panel strong,
.hero-panel p {
  margin: 0;
}

.hero-panel p {
  margin-top: 8px;
  color: #cbd5e1;
  line-height: 1.7;
}

.login-card {
  align-self: center;
  display: flex;
  flex-direction: column;
  min-height: 720px;
  padding: 34px;
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid rgba(148, 163, 184, 0.18);
  box-shadow: 0 26px 70px rgba(15, 23, 42, 0.14);
  backdrop-filter: blur(18px);
}

.card-tag {
  color: #ea580c;
}

.login-card-header h2 {
  margin-top: 10px;
  font-size: 32px;
  color: #0f172a;
}

.login-card-header p {
  margin-top: 10px;
  color: #64748b;
  line-height: 1.7;
}

.login-switcher {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-top: 28px;
  padding: 6px;
  border-radius: 20px;
  background: #eef2ff;
}

.switch-button {
  height: 46px;
  border: none;
  border-radius: 16px;
  background: transparent;
  color: #475569;
  font-weight: 700;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.switch-button.is-active {
  background: #ffffff;
  color: #0f172a;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
}

.login-form,
.wechat-login-panel {
  flex: 1;
  margin-top: 24px;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
  justify-content: space-between;
}

.form-item {
  display: grid;
  gap: 10px;
}

.form-item span {
  color: #334155;
  font-weight: 600;
}

.form-item input {
  width: 100%;
  height: 50px;
  padding: 0 16px;
  border: 1px solid #d7deea;
  border-radius: 16px;
  background: #f8fafc;
  color: #0f172a;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease;
}

.form-item input:focus {
  outline: none;
  border-color: #38bdf8;
  box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.15);
  background: #fff;
}

.captcha-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 136px;
  gap: 14px;
}

.captcha-input {
  min-width: 0;
}

.captcha-box {
  display: grid;
  place-items: center;
  align-content: center;
  gap: 6px;
  margin-top: 30px;
  border-radius: 18px;
  background:
    linear-gradient(135deg, rgba(14, 165, 233, 0.18), rgba(249, 115, 22, 0.18));
  border: 1px dashed rgba(14, 165, 233, 0.48);
  color: #0f172a;
}

.captcha-box strong {
  font-size: 28px;
  letter-spacing: 0.18em;
}

.captcha-box small {
  color: #64748b;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  color: #64748b;
}

.remember-option {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.submit-button,
.secondary-button {
  height: 54px;
  border: none;
  border-radius: 18px;
  font-weight: 700;
  letter-spacing: 0.04em;
  cursor: pointer;
}

.submit-button {
  background: linear-gradient(135deg, #0f172a, #2563eb);
  color: #f8fafc;
  box-shadow: 0 16px 28px rgba(37, 99, 235, 0.26);
}

.wechat-login-panel {
  display: flex;
  flex-direction: column;
  gap: 18px;
  justify-content: space-between;
}

.wechat-tip {
  padding: 18px;
  border-radius: 20px;
  background: #f0fdf4;
  border: 1px solid rgba(34, 197, 94, 0.18);
}

.wechat-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 10px;
  border-radius: 999px;
  background: #16a34a;
  color: #f0fdf4;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.wechat-tip p {
  margin-top: 10px;
  color: #3f3f46;
  line-height: 1.7;
}

.wechat-qr-card {
  display: grid;
  place-items: center;
  flex: 1;
  padding: 24px;
  border-radius: 28px;
  background:
    radial-gradient(circle at top, rgba(34, 197, 94, 0.08), transparent 48%),
    #ffffff;
  border: 1px solid rgba(148, 163, 184, 0.2);
}

.wechat-qr {
  width: min(100%, 250px);
  aspect-ratio: 1;
  border-radius: 22px;
  background:
    linear-gradient(90deg, transparent 8%, rgba(15, 23, 42, 0.92) 8% 16%, transparent 16% 24%, rgba(15, 23, 42, 0.92) 24% 32%, transparent 32% 40%, rgba(15, 23, 42, 0.92) 40% 48%, transparent 48% 56%, rgba(15, 23, 42, 0.92) 56% 64%, transparent 64% 72%, rgba(15, 23, 42, 0.92) 72% 80%, transparent 80%),
    linear-gradient(transparent 8%, rgba(15, 23, 42, 0.92) 8% 16%, transparent 16% 24%, rgba(15, 23, 42, 0.92) 24% 32%, transparent 32% 40%, rgba(15, 23, 42, 0.92) 40% 48%, transparent 48% 56%, rgba(15, 23, 42, 0.92) 56% 64%, transparent 64% 72%, rgba(15, 23, 42, 0.92) 72% 80%, transparent 80%),
    radial-gradient(circle at 20% 20%, #0f172a 0 13%, transparent 14%),
    radial-gradient(circle at 80% 20%, #0f172a 0 13%, transparent 14%),
    radial-gradient(circle at 20% 80%, #0f172a 0 13%, transparent 14%),
    #ffffff;
  box-shadow:
    inset 0 0 0 12px #ffffff,
    0 20px 40px rgba(15, 23, 42, 0.08);
}

.wechat-actions {
  display: grid;
  gap: 12px;
}

.wechat-actions p {
  color: #64748b;
  line-height: 1.7;
}

.secondary-button {
  background: #ecfdf5;
  color: #166534;
  border: 1px solid rgba(34, 197, 94, 0.18);
}

@media (max-width: 1080px) {
  .login-page {
    grid-template-columns: 1fr;
  }

  .login-card {
    max-width: 560px;
    width: 100%;
    justify-self: center;
    min-height: 680px;
  }
}

@media (max-width: 640px) {
  .login-page {
    padding: 16px;
  }

  .login-hero,
  .login-card {
    padding: 24px;
  }

  .login-card {
    min-height: auto;
  }

  .captcha-row {
    grid-template-columns: 1fr;
  }

  .captcha-box {
    margin-top: 0;
    min-height: 108px;
  }

  .form-options {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
