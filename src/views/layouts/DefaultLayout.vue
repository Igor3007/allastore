<template>
    <div>
      <Header></Header>
      <main>
        <div class="main-content">
          <Aside></Aside>
          <div class="content"><slot /></div>
        </div>
      </main>
      <footer>Default Footer</footer>
    </div>
  </template>

  <script>
    import Header from '@/components/common/header/Header.vue';
    import Aside from '@/components/common/aside/Aside.vue';

    export default {
      components: {
        Header, Aside
      }
    }
  </script>