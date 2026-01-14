<template>
  <div class="content-header">
    <div>
      <h1 class="page-title">Заказы</h1>
      <p class="page-subtitle">Управление и отслеживание заказов клиентов</p>
    </div>
    <button class="action-button">
      <i class="fas fa-plus"></i> Новый заказ
    </button>
  </div>

  <div class="orders-container">
    <!-- Карточка заказа 1 -->
    <div class="order-card">
      <div class="order-header">
        <div class="order-id">Заказ #12345</div>
        <div class="order-status status-new">Новый</div>
      </div>
      <div class="order-details">
        <div class="detail-row">
          <span class="detail-label">Клиент:</span>
          <span class="detail-value">Иванов Иван</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Дата:</span>
          <span class="detail-value">15.10.2023</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Товаров:</span>
          <span class="detail-value">3</span>
        </div>
      </div>
      <div class="order-total">
        <span>Итого:</span>
        <span>15 450 ₽</span>
      </div>
    </div>

    <!-- Карточка заказа 2 -->
    <div class="order-card">
      <div class="order-header">
        <div class="order-id">Заказ #12344</div>
        <div class="order-status status-processing">В обработке</div>
      </div>
      <div class="order-details">
        <div class="detail-row">
          <span class="detail-label">Клиент:</span>
          <span class="detail-value">Петрова Мария</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Дата:</span>
          <span class="detail-value">14.10.2023</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Товаров:</span>
          <span class="detail-value">7</span>
        </div>
      </div>
      <div class="order-total">
        <span>Итого:</span>
        <span>32 800 ₽</span>
      </div>
    </div>

    <!-- Карточка заказа 3 -->
    <div class="order-card">
      <div class="order-header">
        <div class="order-id">Заказ #12343</div>
        <div class="order-status status-completed">Завершен</div>
      </div>
      <div class="order-details">
        <div class="detail-row">
          <span class="detail-label">Клиент:</span>
          <span class="detail-value">Сидоров Алексей</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Дата:</span>
          <span class="detail-value">12.10.2023</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Товаров:</span>
          <span class="detail-value">2</span>
        </div>
      </div>
      <div class="order-total">
        <span>Итого:</span>
        <span>8 900 ₽</span>
      </div>
    </div>

    <!-- Карточка заказа 4 -->
    <div class="order-card">
      <div class="order-header">
        <div class="order-id">Заказ #12342</div>
        <div class="order-status status-new">Новый</div>
      </div>
      <div class="order-details">
        <div class="detail-row">
          <span class="detail-label">Клиент:</span>
          <span class="detail-value">Кузнецова Ольга</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Дата:</span>
          <span class="detail-value">11.10.2023</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Товаров:</span>
          <span class="detail-value">5</span>
        </div>
      </div>
      <div class="order-total">
        <span>Итого:</span>
        <span>21 300 ₽</span>
      </div>
    </div>
  </div>
</template>
