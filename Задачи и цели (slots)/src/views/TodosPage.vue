<template>
  <v-container>
    <AppCard color="blue-lighten-5">
      <template #title>
        {{ $t('todoTitle') }}
      </template>
      
      <v-text-field
        v-model="newTask"
        :label="$t('newTask')"
        @keyup.enter="addTask"
        variant="outlined"
      ></v-text-field>
      
      <v-btn @click="addTask" color="blue" block class="mb-4">
        {{ $t('addTask') }}
      </v-btn>
      
      <v-list>
        <v-list-item v-for="task in todos" :key="task.id">
          <template v-slot:prepend>
            <v-checkbox
              :model-value="task.completed"
              @change="toggleTodo(task.id)"
            ></v-checkbox>
          </template>
          
          <v-list-item-title :class="{ 'text-decoration-line-through': task.completed }">
            {{ task.text }}
          </v-list-item-title>
          
          <template v-slot:append>
            <v-btn
              @click="deleteTodo(task.id)"
              icon="mdi-delete"
              variant="text"
              size="small"
            ></v-btn>
          </template>
        </v-list-item>
      </v-list>
      
      <v-alert v-if="todos.length === 0" type="info">
        {{ $t('noTasks') }}
      </v-alert>
      
      <template #actions>
        <v-chip color="blue">
          {{ $t('total') }}: {{ todos.length }}
        </v-chip>
        <v-spacer></v-spacer>
        <v-chip color="green">
          {{ $t('completed') }}: {{ completedTodosCount }}
        </v-chip>
      </template>
    </AppCard>
  </v-container>
</template>

<script>
import AppCard from '@/components/AppCard.vue'

export default {
  name: 'TodosPage',
  components: {
    AppCard
  },
  data() {
    return {
      newTask: ''
    }
  },
  computed: {
    todos() {
      return this.$store.getters.allTodos
    },
    completedTodosCount() {
      return this.$store.getters.completedTodos.length
    }
  },
  methods: {
    addTask() {
      if (this.newTask.trim()) {
        this.$store.dispatch('addTodo', this.newTask)
        this.newTask = ''
      }
    },
    toggleTodo(id) {
      this.$store.dispatch('toggleTodo', id)
    },
    deleteTodo(id) {
      this.$store.dispatch('deleteTodo', id)
    }
  }
}
</script>