// jQuery для сайта-визитки (подключается после jQuery и script.js)
$(document).ready(function () {
	// 1. Раскрывающиеся описания у карточек достижений (slideToggle)
	const details = [
		'Команда из 4 человек, 24 часа, приложение для учёта задач. Отвечала за интерфейс и вёрстку.',
		'Курс из 12 модулей: семантика, Flexbox, Grid, медиазапросы. Итоговый проект — сайт-визитка.',
		'Сертификат Cambridge English. Регулярно читаю документацию и статьи на английском.',
		'Сайт опубликован на GitHub Pages, получила обратную связь и внесла правки.',
	]

	$('.ach-card').each(function (i) {
		$('<p class="more"></p>')
			.text(details[i])
			.hide()
			.insertBefore($(this).find('.btn--green'))
	})

	$('.ach-card .btn--green').on('click', function (event) {
		event.preventDefault()
		const $btn = $(this)
		$btn.siblings('.more').slideToggle(300)
		$btn.toggleClass('open')
		$btn.find('.arr').text($btn.hasClass('open') ? '↑' : '→')
	})

	// 2. Поиск по технологиям (фильтрация карточек на лету)
	$('#techSearch').on('input', function () {
		const query = $(this).val().toLowerCase().trim()
		let found = 0

		$('.tech-card').each(function () {
			const match = $(this).text().toLowerCase().indexOf(query) > -1
			$(this).toggle(match)
			if (match) found++
		})

		$('#techEmpty').toggle(found === 0)
	})
})
