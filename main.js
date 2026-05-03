let btn = document.querySelector('.addbtn')
let input = document.querySelector('.input')
let todosList = document.querySelector('.list-wrapper')

let todos = JSON.parse(localStorage.getItem('todos')) || []

let saveTodo = () => {
  localStorage.setItem('todos', JSON.stringify(todos))
}

let addTodo = () => {
  let text = input.value.trim()

  if (text === '') {
    alert('Enter todo')
    return
  }

  let newTodo = {
    id: Date.now(),
    text: text,
    completed: false,
    date:new Date().toLocaleString()
  }

  todos.unshift(newTodo)
  input.value = ''
  saveTodo()
  renderTodos()
}

let renderTodos = () => {
  todosList.innerHTML = "" 

  todos.forEach((todo) => {
    todosList.innerHTML += `
      <div class="todo flex items-center p-2 text-white font-medium rounded-lg bg-gray-400 w-70 justify-between ${todo.completed ? 'bg-green-500' : ''}">
        <input type="checkbox" class="checkbox" data-id="${todo.id}" ${todo.completed ? "checked" : ""} />
        <h3 style="text-decoration: ${todo.completed ? 'line-through' : 'none'}">
          ${todo.text}
        </h3>
        <h3 class='text-xs'>${todo.date}</h3>
        <button class="delbtn bg-white px-2 py-1 rounded-lg" data-id="${todo.id}">
          ❌
        </button>
      </div>
    `
  })
}

// Delete
todosList.addEventListener('click', (e) => {
  if (e.target.classList.contains('delbtn')) {
    let id = Number(e.target.dataset.id)

    todos = todos.filter(todo => todo.id !== id)

    saveTodo()
    renderTodos()
  }
})

// Toggle checkbox
todosList.addEventListener('change', (e) => {
  if (e.target.classList.contains('checkbox')) {
    let id = Number(e.target.dataset.id)

    todos = todos.map(todo => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed }
      }
      return todo
    })

    saveTodo()
    renderTodos()
  }
  console.log(todos)
})

// Add button
btn.addEventListener('click', () => {
  addTodo()
})

renderTodos()