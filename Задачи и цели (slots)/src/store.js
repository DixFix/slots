import { createStore } from 'vuex'

export default createStore({
  state: {

    todos: [
      { id: 1, text: 'Помыть полы', completed: true },
      { id: 2, text: 'Протереть пыль', completed: true },
      { id: 3, text: 'Проветрить помещение', completed: false }
    ],
    goals: [
      { id: 1, text: 'Пройти курс Vue Router', completed: true },
      { id: 2, text: 'Создать проект на Vue', completed: false },
      { id: 3, text: 'Изучить Composition API', completed: false }
    ]
  },
  

  mutations: {
    ADD_TODO(state, todo) {
      state.todos.unshift({
        id: Date.now(),
        text: todo,
        completed: false
      })
    },
    
    ADD_GOAL(state, goal) {
      state.goals.unshift({
        id: Date.now(),
        text: goal,
        completed: false
      })
    },
    
    TOGGLE_TODO(state, todoId) {
      const todo = state.todos.find(t => t.id === todoId)
      if (todo) {
        todo.completed = !todo.completed
      }
    },
    
    TOGGLE_GOAL(state, goalId) {
      const goal = state.goals.find(g => g.id === goalId)
      if (goal) {
        goal.completed = !goal.completed
      }
    },
    
    DELETE_TODO(state, todoId) {
      state.todos = state.todos.filter(t => t.id !== todoId)
    },
    
    DELETE_GOAL(state, goalId) {
      state.goals = state.goals.filter(g => g.id !== goalId)
    }
  },
  

  actions: {
    addTodo({ commit }, todoText) {
      if (todoText.trim()) {
        commit('ADD_TODO', todoText.trim())
      }
    },
    
    addGoal({ commit }, goalText) {
      if (goalText.trim()) {
        commit('ADD_GOAL', goalText.trim())
      }
    },
    
    toggleTodo({ commit }, todoId) {
      commit('TOGGLE_TODO', todoId)
    },
    
    toggleGoal({ commit }, goalId) {
      commit('TOGGLE_GOAL', goalId)
    },
    
    deleteTodo({ commit }, todoId) {
      commit('DELETE_TODO', todoId)
    },
    
    deleteGoal({ commit }, goalId) {
      commit('DELETE_GOAL', goalId)
    }
  },
  

  getters: {

    stats: (state) => ({
      totalTodos: state.todos.length,
      completedTodos: state.todos.filter(t => t.completed).length,
      totalGoals: state.goals.length,
      completedGoals: state.goals.filter(g => g.completed).length
    }),
    

    allTodos: (state) => state.todos,
    completedTodos: (state) => state.todos.filter(t => t.completed),
    pendingTodos: (state) => state.todos.filter(t => !t.completed),
    

    allGoals: (state) => state.goals,
    completedGoals: (state) => state.goals.filter(g => g.completed),
    pendingGoals: (state) => state.goals.filter(g => !g.completed)
  }
})