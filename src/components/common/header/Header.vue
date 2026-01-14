<template>
  <header class="header">
            <div class="logo">
                <div class="logo-icon">
                    <font-awesome-icon icon="usd" />
                </div>
                <div class="logo-text">OrderManager</div>
            </div>
            
            <div class="user-info">
                <div class="user-name">Алексей Петров</div>
                <div class="user-avatar">
                    <span>АП</span>
                </div>
            </div>
        </header>
</template>

<script>
export default {
    name: 'header'
}
</script>

<style lang="scss">
@forward './Header.scss';
</style>