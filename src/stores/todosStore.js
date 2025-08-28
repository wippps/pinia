import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useTodosStore = defineStore("todos", () => {
  const nextId = ref(3)
  const todos = ref([
    { id: 0, text: "выучить pinia", done: false },
    { id: 1, text: "рано встать", done: true },
    { id: 2, text: "выучить nuxt", done: false },
  ])

  function addTodo(text) {
    if (!text.trim()) return
    todos.value.push({
      id: nextId.value++,
      text,
      done: false,
    })
  }

  function toggleTodo(id) {
    const todo = todos.value.find(t => t.id === id)
    if (todo) todo.done = !todo.done
  }

  function deleteTodo(id) {
    todos.value = todos.value.filter(t => t.id !== id)
  }

  const doneTodos = computed(() => todos.value.filter(t => t.done))
  const pendingTodos = computed(() => todos.value.filter(t => !t.done))

  return {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    doneTodos,
    pendingTodos
  }
})