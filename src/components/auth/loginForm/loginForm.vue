<template>
  <div class="login-container-wrp">
  <div class="login-container">
        <div class="login-card">
            <div class="logo-container">
                <div class="vk-logo">
                    <font-awesome-icon :icon="['fab', 'vk']" />
                </div>
            </div>
            
            <h1>Авторизоваться</h1>
            
            <p class="description">
                Авторизация в приложении через VKID. Войдите, чтобы получить доступ ко всем возможностям приложения.
            </p>
            
            <button class="vk-login-button" id="vk-login-btn" @click="goToLogin()">
                <i class="fab fa-vk vk-icon"></i>
                Войти через VKID
            </button>
            
            <div class="footer-note">
                Нажимая кнопку «Войти через VKID», вы соглашаетесь с 
                <a href="#">политикой конфиденциальности</a> и 
                <a href="#">условиями использования</a> сервиса.
            </div>
        </div>
    </div>
    </div>
</template>

<script>

export default {
    name: 'login-form',
    methods: {
        goToLogin() {
            this.$router.push('/base')
        }
    }
}
</script>

<style lang="sass">
@forward 'loginForm.scss'
</style>

