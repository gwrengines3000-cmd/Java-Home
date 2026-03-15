const urls = [
    'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    'https://images.pexels.com/photos/933964/pexels-photo-933964.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    'https://images.pexels.com/photos/1251861/pexels-photo-1251861.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    'https://images.pexels.com/photos/1370296/pexels-photo-1370296.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
].map(url => { (new Image()).src = url; return url })

const images = document.querySelectorAll('#carousel img')

let currentImage = 0
const showImages = () => {
    const offset = currentImage % urls.length
    images.forEach((image, index) => {
        const imageIndex = (index + offset + urls.length) % urls.length
        image.src = urls[imageIndex]
    })
}

showImages()

document.querySelector('#next').addEventListener('click', event => {
    currentImage++
    showImages()
})
document.querySelector('#prev').addEventListener('click', event => {
    currentImage--
    showImages()
})

setInterval(() => {
    currentImage++
    showImages()
}, 5000);

const hours = new Date().getHours() 

const isMorning = hours >= 4 && hours < 12 
const isAfternoon = hours >= 12 && hours < 17 
const isEvening = hours >= 17 || hours < 4 

const welcomeMessage = document.querySelector('#welcome')
if (isMorning) {
    welcomeMessage.textContent = 'Good morning!'
} else if (isAfternoon) {
    welcomeMessage.textContent = 'Good afternoon!'
} else if (isEvening) {
    welcomeMessage.textContent = 'Good evening!'
}


const key = 'It\'s a secret to everybody.'
const span = document.querySelector('span')
const input = document.querySelector('#input')
const button = document.querySelector('#secret')

button.addEventListener('click', () => {
    localStorage.setItem(key, input.value)
})

const storedValue = localStorage.getItem(key) || 'Hello'
span.textContent = storedValue 

const todos = [
    { "text": "Buy milk", "completed": false },
    { "text": "Walk the dog", "completed": false },
    { "text": "Do homework", "completed": false }
]
const todoList = document.querySelector('.todo-list')
const newTodoInput = document.querySelector('#new-todo')
const addTodoButton = document.querySelector('button[type="button"]')
const renderTodos = () => {
    todoList.innerHTML = ''
    todos.forEach((todo, index) => {
        const li = document.createElement('li')
        li.textContent = todo.text
        if (todo.completed) {
            li.style.textDecoration = 'line-through'
        } else {
            li.style.textDecoration = 'none'
        }
        li.addEventListener('click', () => {
            todos[index].completed = !todos[index].completed
            renderTodos()
        })
        todoList.appendChild(li)
    })
}
addTodoButton.addEventListener('click', () => {
    const newTodoText = newTodoInput.value.trim()
    if (newTodoText) {
        todos.push({ text: newTodoText, completed: false })
        newTodoInput.value = ''
        renderTodos()
    }
    localStorage.setItem('todos', JSON.stringify(todos))
})
renderTodos()

const url = 'https://pokeapi.co/api/v2/pokemon/' + Math.floor(Math.random() * 150)
fetch(url)
    .then(response => response.json())
    .then(data => {
        const pokemonName = data.name
        const pokemonImage = data.sprites.front_default
        const pokemonElement = document.querySelector('#pokemon')
        pokemonElement.textContent = pokemonName
        const img = document.createElement('img')
        img.src = pokemonImage
        pokemonElement.appendChild(img)
    })
    .catch(error => {
        console.error('Error fetching Pokémon:', error)
    })