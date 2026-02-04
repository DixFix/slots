import { createI18n } from 'vue-i18n'


const messages = {
  en: {

    home: 'Home',
    todos: 'Tasks', 
    goals: 'Goals',
    

    todoTitle: 'My To-Do List',
    newTask: 'New task',
    addTask: 'Add task',
    noTasks: 'No tasks. Add first!',
    total: 'Total',
    completed: 'Completed',
    

    goalsTitle: 'My Goals',
    newGoal: 'New goal',
    addGoal: 'Add goal',
    noGoals: 'No goals. Add first!',
    achieved: 'Achieved',
    

    welcome: 'Simple app with Vue Router + Vuex + i18n',
    pages: 'Two pages:'
  },
  ru: {

    home: 'Главная',
    todos: 'Задачи',
    goals: 'Цели',
    

    todoTitle: 'Мой список дел',
    newTask: 'Новая задача',
    addTask: 'Добавить задачу',
    noTasks: 'Нет задач. Добавьте первую!',
    total: 'Всего',
    completed: 'Выполнено',
    

    goalsTitle: 'Мои цели',
    newGoal: 'Новая цель',
    addGoal: 'Добавить цель',
    noGoals: 'Нет целей. Добавьте первую!',
    achieved: 'Достигнуто',
    

    welcome: 'Простое приложение с Vue Router + Vuex + i18n',
    pages: 'Две страницы:'
  }
}


const i18n = createI18n({
  legacy: false, 
  locale: 'ru', 
  fallbackLocale: 'en', 
  messages
})

export default i18n