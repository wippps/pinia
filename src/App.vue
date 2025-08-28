<script setup>
import { ref } from "vue"
import { useTodosStore } from "./stores/todosStore.js"

const newTodo = ref("")
const store = useTodosStore()

function add() {
  store.addTodo(newTodo.value)
  newTodo.value = ""
}
</script>

<template>
  <div>
    <h2>Список задач</h2>
    <input v-model="newTodo" @keyup.enter="add" placeholder="Новая задача" />
    <button @click="add">Добавить</button>

    <ul>
      <li v-for="todo in store.todos" :key="todo.id">
        <input type="checkbox" v-model="todo.done" @change="store.toggleTodo(todo.id)" />
        <span :style="{ textDecoration: todo.done ? 'line-through' : 'none' }">
          {{ todo.text }}
          </span>
          <button @click="store.deleteTodo(todo.id)">❌</button>
      </li>
    </ul>

    <h3>Выполненные</h3>
    <ul>
      <li v-for="todo in store.doneTodos" :key="todo.id">{{ todo.text }}</li>
    </ul>

    <h3>В ожидании</h3>
    <ul>
      <li v-for="todo in store.pendingTodos" :key="todo.id">{{ todo.text }}</li>
    </ul>
  </div>
</template>