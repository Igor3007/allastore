import './assets/styles/fonts.scss'
import './assets/icons/fas/css/all.min.css'
import './assets/styles/main.scss'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

//font icons
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faVk, faGithub } from '@fortawesome/free-brands-svg-icons'
import { faUsd, faBoxOpen } from '@fortawesome/free-solid-svg-icons'

// Добавляем иконки в библиотеку
library.add(faVk, faGithub, faUsd, faBoxOpen)

const app = createApp(App)

app.use(router)
app.component('font-awesome-icon', FontAwesomeIcon)

//mount
app.mount('#app')
