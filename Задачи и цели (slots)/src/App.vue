<template>
  <v-app>
    <v-app-bar color="blue">
      <v-toolbar-title>{{ $t('app.title', 'Задачи и цели') }}</v-toolbar-title>
      <v-spacer></v-spacer>
      
      <v-btn :to="{ name: 'Home' }" text>{{ $t('home') }}</v-btn>
      <v-btn :to="{ name: 'Todos' }" text>{{ $t('todos') }}</v-btn>
      <v-btn :to="{ name: 'Goals' }" text>{{ $t('goals') }}</v-btn>
      
      <v-btn @click="toggleLanguage" text class="ml-4">
        {{ currentLanguage === 'ru' ? 'EN' : 'RU' }}
      </v-btn>
    </v-app-bar>
    
    <v-main>
      <router-view></router-view>
    </v-main>
  </v-app>
</template>

<script>
import { useI18n } from 'vue-i18n'

export default {
  name: 'App',
  setup() {
    const { locale } = useI18n()
    
    return {
      locale
    }
  },
  computed: {
    currentLanguage() {
      return this.locale
    }
  },
  methods: {
    toggleLanguage() {
      this.locale = this.locale === 'ru' ? 'en' : 'ru'
      localStorage.setItem('user-language', this.locale)
    }
  },
  mounted() {
    const savedLang = localStorage.getItem('user-language')
    if (savedLang) {
      this.locale = savedLang
    }
  }
}
</script>