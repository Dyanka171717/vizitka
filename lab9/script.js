// ===== Вспомогательные функции =====
const logEl = document.getElementById('log')

// Вывод и в консоль, и на страницу
function log(message) {
	console.log(message)
	logEl.textContent += message + '\n'
}

// Пауза: возвращает промис, который выполнится через ms миллисекунд
function delay(ms) {
	return new Promise(function (resolve) {
		setTimeout(resolve, ms)
	})
}

// ===== Задание 1. Три асинхронные функции =====
async function loadUsers() {
	log('Задача 1: загружаем пользователей...')
	await delay(1000)
	log('Задача 1 выполнена: пользователи загружены')
	return ['Анна', 'Иван', 'Мария']
}

async function loadPosts() {
	log('Задача 2: загружаем посты...')
	await delay(1500)
	log('Задача 2 выполнена: посты загружены')
	return ['Пост 1', 'Пост 2']
}

async function loadComments() {
	log('Задача 3: загружаем комментарии...')
	await delay(800)
	log('Задача 3 выполнена: комментарии загружены')
	return ['Комментарий 1', 'Комментарий 2', 'Комментарий 3']
}

// Запуск поочерёдно: каждая следующая ждёт окончания предыдущей
async function runTasks() {
	const users = await loadUsers()
	const posts = await loadPosts()
	const comments = await loadComments()
	log(
		'Все задачи завершены. Пользователей: ' +
			users.length +
			', постов: ' +
			posts.length +
			', комментариев: ' +
			comments.length,
	)
}

// ===== Задание 2. fetch + JSONPlaceholder =====
async function getPosts() {
	const list = document.getElementById('posts')
	try {
		const response = await fetch('https://jsonplaceholder.typicode.com/posts')
		if (!response.ok) {
			throw new Error('Ошибка запроса: ' + response.status)
		}
		const posts = await response.json()

		// Показываем первые 10 заголовков
		posts.slice(0, 10).forEach(function (post) {
			console.log(post.id + '. ' + post.title)
			const li = document.createElement('li')
			li.textContent = post.title
			list.appendChild(li)
		})
	} catch (error) {
		console.error('Не удалось получить посты:', error)
		list.textContent = 'Ошибка загрузки постов'
	}
}

// ===== Задание 3. fetch + курс валют =====
function showRates(title, rows) {
	const box = document.getElementById('rates')
	let html =
		'<p>' +
		title +
		'</p><table><tr><th>Валюта</th><th>Покупка / курс</th><th>Продажа</th></tr>'
	rows.forEach(function (r) {
		html +=
			'<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'
	})
	box.innerHTML = html + '</table>'
}

async function getRates() {
	try {
		// API Беларусбанка: курсы по отделениям города
		const url =
			'https://belarusbank.by/api/kursExchange?city=' +
			encodeURIComponent('Минск')
		const response = await fetch(url)
		if (!response.ok) {
			throw new Error('Ошибка запроса: ' + response.status)
		}
		const data = await response.json()
		const bank = data[0] // берём первое отделение
		console.log('Курсы Беларусбанка (Минск):', bank)
		showRates('Беларусбанк, Минск (BYN)', [
			['USD', bank.USD_in, bank.USD_out],
			['EUR', bank.EUR_in, bank.EUR_out],
			['RUB (за 100)', bank.RUB_in, bank.RUB_out],
		])
	} catch (error) {
		// Если браузер заблокировал запрос (CORS), берём курсы Нацбанка
		console.warn('Беларусбанк недоступен, используем API Нацбанка:', error)
		await getRatesNbrb()
	}
}

async function getRatesNbrb() {
	try {
		const response = await fetch(
			'https://api.nbrb.by/exrates/rates?periodicity=0',
		)
		const data = await response.json()
		const want = ['USD', 'EUR', 'RUB']
		const rows = data
			.filter(function (c) {
				return want.includes(c.Cur_Abbreviation)
			})
			.map(function (c) {
				return [c.Cur_Scale + ' ' + c.Cur_Abbreviation, c.Cur_OfficialRate, '—']
			})
		console.log('Курсы Нацбанка:', rows)
		showRates('Официальный курс Нацбанка РБ (BYN)', rows)
	} catch (error) {
		console.error('Не удалось получить курс валют:', error)
		document.getElementById('rates').textContent = 'Ошибка загрузки курса валют'
	}
}

// ===== Запуск всех заданий по очереди =====
async function main() {
	await runTasks()
	await getPosts()
	await getRates()
}
main()

// ===== Дополнительное задание: форма обратной связи -> getform.io =====

// ===== Дополнительное задание: форма обратной связи -> getform.io =====
// Вставьте сюда ВАШ адрес формы из личного кабинета getform.io
const GETFORM_URL = 'https://getform.io/f/kxgp1d27fqw'

const form = document.getElementById('feedbackForm');
const statusEl = document.getElementById('formStatus');
const sendBtn = document.getElementById('sendBtn');
const frame = document.getElementById('getformFrame');
let sending = false;

// Обычная отправка формы методом POST в скрытый iframe
form.action = GETFORM_URL;
form.method = 'POST';
form.target = 'getformFrame';
form.enctype = 'multipart/form-data'

form.addEventListener('submit', function () {
  sending = true;
  sendBtn.disabled = true;
  statusEl.textContent = 'Отправляем...';
});

// Когда сервис ответил, iframe загрузился
frame.addEventListener('load', function () {
  if (!sending) return; // игнорируем первую загрузку пустого iframe
  sending = false;
  sendBtn.disabled = false;
  statusEl.textContent = 'Спасибо за отзыв!';
  form.reset();
});