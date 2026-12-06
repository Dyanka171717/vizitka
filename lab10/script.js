// Код выполняется после полной загрузки DOM
$(document).ready(function () {
	// ===== Задание 1: селекторы и манипуляции =====
	$('#changeBtn').on('click', function () {
		// 1. Меняем текст заголовка страницы
		$('#pageTitle').text('Список дел обновлён')

		// 3. Добавляем в конец списка новый пункт
		// (делаем это до покраски, чтобы новый пункт тоже был покрашен)
		$('#todoList').append('<li>Изучить jQuery</li>')

		// 2. Чётные элементы — серые, нечётные — белые
		$('#todoList li:nth-child(even)').css('background-color', '#d3d3d3')
		$('#todoList li:nth-child(odd)').css('background-color', '#ffffff')
	})

	// ===== Задание 2: события и формы =====
	// Потеря фокуса: если имя пустое — красная рамка
	$('#name').on('blur', function () {
		if ($(this).val().trim() === '') {
			$(this).css('border', '2px solid red')
		} else {
			$(this).css('border', '')
		}
	})

	// Нажатие «Отправить»: приветствие без перезагрузки страницы
	$('#userForm').on('submit', function (event) {
		event.preventDefault()
		const name = $('#name').val().trim()

		if (name === '') {
			$('#name').css('border', '2px solid red')
			$('#greeting').text('')
			return
		}
		$('#greeting').text('Привет, ' + name + '!')
	})
})
