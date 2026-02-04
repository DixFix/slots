<template>
  <v-container>
    <AppCard>
      <template #title>
        {{ $t('welcome') }}
      </template>
      
      <p>{{ $t('pages') }}</p>
      <v-list>
        <v-list-item>
          <v-list-item-title>📝 <router-link :to="{ name: 'Todos' }">{{ $t('todos') }}</router-link></v-list-item-title>
        </v-list-item>
        <v-list-item>
          <v-list-item-title>🎯 <router-link :to="{ name: 'Goals' }">{{ $t('goals') }}</router-link></v-list-item-title>
        </v-list-item>
      </v-list>
      
      <template #actions>
        <v-row class="ma-0" style="width: 100%">
          <v-col cols="6" class="text-center">
            <div class="text-h5">{{ stats.totalTodos }}</div>
            <div class="text-caption">{{ $t('todos') }}</div>
          </v-col>
          <v-col cols="6" class="text-center">
            <div class="text-h5">{{ stats.totalGoals }}</div>
            <div class="text-caption">{{ $t('goals') }}</div>
          </v-col>
        </v-row>
      </template>
    </AppCard>
  </v-container>
</template>

<script>
import AppCard from '@/components/AppCard.vue'

export default {
  name: 'HomePage',
  components: {
    AppCard
  },
  computed: {
    stats() {
      return this.$store.getters.stats
    }
  }
}
</script>