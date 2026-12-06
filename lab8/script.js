// 1. Находим нужные элементы на странице
const taskInput = document.getElementById('taskInput')
const addTaskBtn = document.getElementById('addTaskBtn')
const taskList = document.getElementById('taskList')
const filterAll = document.getElementById('filterAll')
const filterCompleted = document.getElementById('filterCompleted')
const filterUncompleted = document.getElementById('filterUncompleted')
const filterButtons = document.querySelectorAll('.filter-btn')

// 2. Массив задач и текущий фильтр
// Каждая задача: { text: 'Купить хлеб', completed: false }
let tasks = []
let currentFilter = 'all' // all | completed | uncompleted

// 3. Сохранение и загрузка из localStorage
function saveTasks() {
	localStorage.setItem('tasks', JSON.stringify(tasks))
}

function loadTasks() {
	const saved = localStorage.getItem('tasks')
	if (saved) {
		tasks = JSON.parse(saved)
	}
}

// 4. Создание одного элемента списка (<li>) с помощью методов DOM
function createTaskElement(task, index) {
	const li = document.createElement('li')
	if (task.completed) {
		li.classList.add('completed')
	}

	const span = document.createElement('span')
	span.textContent = task.text

	// Клик по тексту: отметить / снять отметку "выполнено"
	span.addEventListener('click', function () {
		tasks[index].completed = !tasks[index].completed
		saveTasks()
		renderTasks()
	})

	const deleteBtn = document.createElement('button')
	deleteBtn.textContent = 'Удалить'

	// Клик по кнопке: удалить задачу
	deleteBtn.addEventListener('click', function () {
		tasks.splice(index, 1)
		saveTasks()
		renderTasks()
	})

	li.appendChild(span)
	li.appendChild(deleteBtn)
	return li
}

// 5. Отрисовка списка с учётом выбранного фильтра
function renderTasks() {
	taskList.innerHTML = '' // очищаем список перед отрисовкой

	tasks.forEach(function (task, index) {
		if (currentFilter === 'completed' && !task.completed) return
		if (currentFilter === 'uncompleted' && task.completed) return

		taskList.appendChild(createTaskElement(task, index))
	})
}

// 6. Добавление новой задачи
function addTask() {
	const text = taskInput.value.trim()

	// Проверка: поле не должно быть пустым
	if (text === '') {
		alert('Введите задачу!')
		return
	}

	tasks.push({ text: text, completed: false })
	taskInput.value = ''
	saveTasks()
	renderTasks()
}

addTaskBtn.addEventListener('click', addTask)

// 7. Фильтры
function setFilter(filter, activeButton) {
	currentFilter = filter
	filterButtons.forEach(function (btn) {
		btn.classList.remove('active')
	})
	activeButton.classList.add('active')
	renderTasks()
}

filterAll.addEventListener('click', function () {
	setFilter('all', filterAll)
})
filterCompleted.addEventListener('click', function () {
	setFilter('completed', filterCompleted)
})
filterUncompleted.addEventListener('click', function () {
	setFilter('uncompleted', filterUncompleted)
})

// 8. Запуск: загружаем сохранённые задачи и рисуем список
loadTasks()
renderTasks()
