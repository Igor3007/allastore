<template>
   <aside class="sidebar">
        <div class="nav-section">
            <div class="nav-title">Основное</div>
            <ul class="nav-menu">
                <li class="nav-item">
                    <a href="#" class="nav-link active">
                        <span class="nav-icon"><i class="fas fa-shopping-cart"></i></span>
                        <span>Заказы</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#" class="nav-link">
                        <span class="nav-icon"><i class="fas fa-chart-bar"></i></span>
                        <span>Аналитика</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#" class="nav-link">
                        <span class="nav-icon"><i class="fas fa-users"></i></span>
                        <span>Клиенты</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#" class="nav-link">
                        <span class="nav-icon"><i class="fas fa-box"></i></span>
                        <span>Товары</span>
                    </a>
                </li>
            </ul>
        </div>
        
        <div class="nav-section">
            <div class="nav-title">Дополнительно</div>
            <ul class="nav-menu">
                <li class="nav-item">
                    <a href="#" class="nav-link">
                        <span class="nav-icon"><i class="fas fa-cog"></i></span>
                        <span>Настройки</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#" class="nav-link">
                        <span class="nav-icon"><i class="fas fa-question-circle"></i></span>
                        <span>Помощь</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#" class="nav-link">
                        <span class="nav-icon"><i class="fas fa-sign-out-alt"></i></span>
                        <span>Выйти</span>
                    </a>
                </li>
            </ul>
        </div>
    </aside>

  </template>
  
  <script>
  export default {
      name: 'aside'
  }
  </script>
  
  <style lang="scss">
  @forward './Aside.scss';
  </style>