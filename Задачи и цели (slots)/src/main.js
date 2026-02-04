import { createApp } from 'vue'
import { createVuetify } from 'vuetify'
import router from './router'
import store from './store'
import i18n from './i18n'  


import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'


import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'


import App from './App.vue'


const vuetify = createVuetify({
  components,
  directives
})


const app = createApp(App)


app.use(router)
app.use(store)
app.use(i18n)  
app.use(vuetify)


app.mount('#app')