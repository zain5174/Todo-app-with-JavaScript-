let btn = document.querySelector('.addbtn')
let input = document.querySelector('.input')
let todosList = document.querySelector('.list-wrapper')
let savedtodo = localStorage.getItem('todos')
let todos = savedtodo ? JSON.parse(savedtodo) : []
let savetodo = () => {
  localStorage.setItem('todos', JSON.stringify(todos))
}
let addtodo = () => {
  let text = input.value
  if (text === '') {
    return alert('enter todo')
  }
  let newTodo = {
    id: Date.now(),
    text: text
  }
  todos.unshift(newTodo)
  renderTodos()
  input.value = ''
  savetodo()
}
let renderTodos = () => {
  todosList.innerHTML = ""
  todos.forEach((todo) => {
    todosList.innerHTML += `        <div class="todo flex items-center p-2 text-white font-medium rounded-lg bg-gray-400 w-70 justify-between">
          <h3>${todo.text}</h3>
          <button class="delbtn bg-red-500 px-2 py-1 rounded-lg" data-id="${todo.id}">Delete</button>
        </div>`
  })
}
todosList.addEventListener('click', (e) => {
  if (e.target.classList.contains('delbtn')) {
    let id = Number(e.target.dataset.id);
    
    todos = todos.filter((todo) => todo.id !== id);
    savetodo()
    renderTodos();
    console.log(todos)
  }
});
btn.addEventListener('click', () => {
  
  addtodo()
  renderTodos()
  console.log(todos)
})
renderTodos()