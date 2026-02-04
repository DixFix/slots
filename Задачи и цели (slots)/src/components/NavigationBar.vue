<template>
  <v-app-bar color="deep-purple-darken-2" elevation="4" prominent>
    <v-app-bar-title class="font-weight-bold text-white">
      <v-icon icon="mdi-checkbox-marked-circle-outline" class="mr-2"></v-icon>
      Менеджер задач и целей
    </v-app-bar-title>
    
    <v-spacer></v-spacer>
    
    <v-btn 
      :to="{ name: 'Home' }" 
      variant="text"
      class="text-white mx-1"
      :active="$route.name === 'Home'"
    >
      <v-icon icon="mdi-home" start></v-icon>
      Главная
    </v-btn>
    
    <v-btn 
      :to="{ name: 'Todos' }" 
      variant="text"
      class="text-white mx-1"
      :active="$route.name === 'Todos'"
    >
      <v-icon icon="mdi-format-list-checkbox" start></v-icon>
      Задачи
    </v-btn>
    
    <v-btn 
      :to="{ name: 'Goals' }" 
      variant="text"
      class="text-white mx-1"
      :active="$route.name === 'Goals'"
    >
      <v-icon icon="mdi-target" start></v-icon>
      Цели
    </v-btn>
  </v-app-bar>
</template>

<script>
export default {
  name: 'NavigationBar'
}
</script>

<style scoped>
.v-btn--active {
  background-color: rgba(255, 255, 255, 0.2) !important;
  border-radius: 20px;
}
</style>