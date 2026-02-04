<template>
  <v-container>
    <AppCard color="green-lighten-5">
      <template #title>
        {{ $t('goalsTitle') }}
      </template>
      
      <v-text-field
        v-model="newGoal"
        :label="$t('newGoal')"
        @keyup.enter="addGoal"
        variant="outlined"
      ></v-text-field>
      
      <v-btn @click="addGoal" color="green" block class="mb-4">
        {{ $t('addGoal') }}
      </v-btn>
      
      <v-list>
        <v-list-item v-for="goal in goals" :key="goal.id">
          <template v-slot:prepend>
            <v-icon :color="goal.completed ? 'green' : 'grey'">
              {{ goal.completed ? 'mdi-check-circle' : 'mdi-circle-outline' }}
            </v-icon>
          </template>
          
          <v-list-item-title :class="{ 'text-decoration-line-through': goal.completed }">
            {{ goal.text }}
          </v-list-item-title>
          
          <template v-slot:append>
            <v-btn
              @click="toggleGoal(goal.id)"
              :icon="goal.completed ? 'mdi-close' : 'mdi-check'"
              :color="goal.completed ? 'red' : 'green'"
              variant="text"
              size="small"
              class="mr-2"
            ></v-btn>
            <v-btn
              @click="deleteGoal(goal.id)"
              icon="mdi-delete"
              variant="text"
              size="small"
            ></v-btn>
          </template>
        </v-list-item>
      </v-list>
      
      <v-alert v-if="goals.length === 0" type="info">
        {{ $t('noGoals') }}
      </v-alert>
      
      <template #actions>
        <v-chip color="blue">
          {{ $t('total') }}: {{ goals.length }}
        </v-chip>
        <v-spacer></v-spacer>
        <v-chip color="green">
          {{ $t('achieved') }}: {{ completedGoalsCount }}
        </v-chip>
      </template>
    </AppCard>
  </v-container>
</template>

<script>
import AppCard from '@/components/AppCard.vue'

export default {
  name: 'GoalsPage',
  components: {
    AppCard
  },
  data() {
    return {
      newGoal: ''
    }
  },
  computed: {
    goals() {
      return this.$store.getters.allGoals
    },
    completedGoalsCount() {
      return this.$store.getters.completedGoals.length
    }
  },
  methods: {
    addGoal() {
      if (this.newGoal.trim()) {
        this.$store.dispatch('addGoal', this.newGoal)
        this.newGoal = ''
      }
    },
    toggleGoal(id) {
      this.$store.dispatch('toggleGoal', id)
    },
    deleteGoal(id) {
      this.$store.dispatch('deleteGoal', id)
    }
  }
}
</script>