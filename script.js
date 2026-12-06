;(() => {
	const $ = (s, c = document) => c.querySelector(s)
	const $$ = (s, c = document) => [...c.querySelectorAll(s)]
	const fine = matchMedia('(hover:hover) and (pointer:fine)').matches
	const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

	
	let idx = 0
	$$('.hero__name .w').forEach(w => {
		const text = w.textContent
		w.textContent = ''
		;[...text].forEach(ch => {
			const s = document.createElement('span')
			s.className = 'l'
			s.textContent = ch
			s.style.setProperty('--i', idx++)
			w.appendChild(s)
		})
	})

	
	const typed = $('#typed')
	if (!reduce) {
		const roles = [
			'веб-разработчик',
			'верстальщик',
			'будущий frontend-инженер',
			'любитель Grid и Flexbox',
		]
		let r = 0,
			c = 0,
			del = false
		;(function type() {
			const word = roles[r]
			typed.textContent = word.slice(0, c)
			if (!del && c === word.length) {
				del = true
				return setTimeout(type, 1500)
			}
			if (del && c === 0) {
				del = false
				r = (r + 1) % roles.length
			}
			c += del ? -1 : 1
			setTimeout(type, del ? 40 : 85)
		})()
	}

	
	const animateCount = el => {
		const end = +el.dataset.count,
			suffix = el.dataset.suffix || '+'
		const step = Math.max(1, Math.ceil(end / 40))
		let n = 0
		const t = setInterval(() => {
			n = Math.min(end, n + step)
			el.textContent = n + (n === end ? suffix : '')
			if (n === end) clearInterval(t)
		}, 40)
	}
	const io = new IntersectionObserver(
		entries => {
			entries.forEach((e, i) => {
				if (!e.isIntersecting) return
				const el = e.target
				setTimeout(() => el.classList.add('show'), (i % 3) * 110)
				$$('[data-count]', el).forEach(animateCount)
				$$('[data-w]', el).forEach(b => {
					b.style.setProperty('--w', b.dataset.w + '%')
					b.style.width = b.dataset.w + '%'
				})
				io.unobserve(el)
			})
		},
		{ threshold: 0.15 },
	)
	$$('.reveal').forEach(el => io.observe(el))

	
	const nav = $('#nav'),
		bar = $('#progress'),
		toTop = $('#toTop')
	const links = $$('.nav__list a')
	const sections = links.map(a => $(a.getAttribute('href')))
	const onScroll = () => {
		const y = scrollY,
			h = document.documentElement.scrollHeight - innerHeight
		bar.style.width = (y / h) * 100 + '%'
		nav.classList.toggle('scrolled', y > 40)
		toTop.classList.toggle('visible', y > 500)
		sections.forEach((s, i) => {
			const top = s.offsetTop - 140
			links[i].classList.toggle('active', y >= top && y < top + s.offsetHeight)
		})
	}
	let ticking = false
	addEventListener(
		'scroll',
		() => {
			if (ticking) return
			ticking = true
			requestAnimationFrame(() => {
				onScroll()
				ticking = false
			})
		},
		{ passive: true },
	)
	onScroll()
	toTop.onclick = () => scrollTo({ top: 0, behavior: 'smooth' })

	/* 5. Бургер-меню */
	const burger = $('#burger'),
		list = $('#navList')
	burger.onclick = () => {
		const open = list.classList.toggle('open')
		burger.classList.toggle('open', open)
		burger.setAttribute('aria-expanded', open)
	}
	links.forEach(a =>
		a.addEventListener('click', () => {
			list.classList.remove('open')
			burger.classList.remove('open')
			burger.setAttribute('aria-expanded', false)
		}),
	)

	/* 10. Лес: ели, листья, светлячки */
	const rnd = (a, b) => a + Math.random() * (b - a)
	let seed = 11
	const srand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
	const pine = (cx, base, h, w) => {
		const R = [],
			tiers = 4
		for (let i = 1; i <= tiers; i++) {
			const yy = base - h + h * 0.9 * (i / tiers),
				xx = (w / 2) * (i / tiers)
			R.push([cx + xx, yy], [cx + xx * 0.55, yy])
		}
		const yl = R[R.length - 1][1]
		const pts = [
			[cx, base - h],
			...R,
			[cx + 4, yl],
			[cx + 4, base],
			[cx - 4, base],
			[cx - 4, yl],
			...R.slice()
				.reverse()
				.map(p => [2 * cx - p[0], p[1]]),
		]
		return (
			'M' +
			pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') +
			'Z'
		)
	}
	const grow = (g, step, hMin, hMax) => {
		let d = ''
		for (
			let cx = -20;
			cx < 1640;
			cx += step[0] + srand() * (step[1] - step[0])
		) {
			const h = hMin + srand() * (hMax - hMin)
			d += pine(cx, 160, h, h * 0.5)
		}
		const p = document.createElementNS('http://www.w3.org/2000/svg', 'path')
		p.setAttribute('d', d)
		g.appendChild(p)
	}
	$$('.trees--back').forEach(g => grow(g, [38, 62], 70, 115))
	$$('.trees--front').forEach(g => grow(g, [70, 110], 95, 135))

	const colors = ['#7fae6a', '#5f9150', '#a3c27a', '#c9a66b', '#8a6a45']
	const fxBoxes = $$('.fx')
	const spawn = box => {
		box.querySelectorAll('.leaf,.fly').forEach(n => n.remove())
		if (reduce) return
		const k = innerWidth < 768 ? 0.5 : 1
		box.style.setProperty('--h', box.parentElement.offsetHeight + 60 + 'px')
		for (let i = 0; i < Math.round((+box.dataset.leaves || 0) * k); i++) {
			const el = document.createElement('i')
			el.className = 'leaf'
			el.innerHTML = '<svg viewBox="0 0 24 24"><use href="#i-leaf"/></svg>'
			const s = el.style
			s.setProperty('--x', rnd(2, 96) + '%')
			s.setProperty('--s', rnd(14, 28) + 'px')
			s.setProperty('--c', colors[Math.floor(rnd(0, colors.length))])
			s.setProperty('--dur', rnd(11, 20) + 's')
			s.setProperty('--delay', -rnd(0, 20) + 's')
			s.setProperty('--drift', rnd(-120, 120) + 'px')
			s.setProperty(
				'--rot',
				rnd(180, 540) * (Math.random() < 0.5 ? -1 : 1) + 'deg',
			)
			s.setProperty('--o', rnd(0.45, 0.85).toFixed(2))
			box.appendChild(el)
		}
		for (let i = 0; i < Math.round((+box.dataset.flies || 0) * k); i++) {
			const el = document.createElement('i')
			el.className = 'fly'
			const s = el.style
			s.setProperty('--x', rnd(2, 98) + '%')
			s.setProperty('--y', rnd(10, 88) + '%')
			s.setProperty('--s', rnd(3, 6) + 'px')
			s.setProperty('--dx', rnd(-60, 60) + 'px')
			s.setProperty('--dy', rnd(-50, 50) + 'px')
			s.setProperty('--dur', rnd(6, 12) + 's')
			s.setProperty('--glow', rnd(2.5, 5) + 's')
			s.setProperty('--delay', -rnd(0, 8) + 's')
			box.appendChild(el)
		}
	}
	fxBoxes.forEach(spawn)
	let rt
	addEventListener('resize', () => {
		clearTimeout(rt)
		rt = setTimeout(() => fxBoxes.forEach(spawn), 250)
	})
	const fxIo = new IntersectionObserver(es =>
		es.forEach(e => e.target.classList.toggle('paused', !e.isIntersecting)),
	)
	fxBoxes.forEach(b => fxIo.observe(b))

	
	if (!fine || reduce) return

	
	const hero = $('.hero')
	hero.addEventListener('pointermove', e => {
		const r = hero.getBoundingClientRect()
		hero.style.setProperty(
			'--mx',
			((e.clientX - r.left) / r.width - 0.5).toFixed(3),
		)
		hero.style.setProperty(
			'--my',
			((e.clientY - r.top) / r.height - 0.5).toFixed(3),
		)
	})
	hero.addEventListener('pointerleave', () => {
		hero.style.setProperty('--mx', 0)
		hero.style.setProperty('--my', 0)
	})

	
	$$('.magnetic').forEach(b => {
		b.addEventListener('pointermove', e => {
			const r = b.getBoundingClientRect()
			b.style.setProperty(
				'--tx',
				(e.clientX - r.left - r.width / 2) * 0.22 + 'px',
			)
			b.style.setProperty(
				'--ty',
				(e.clientY - r.top - r.height / 2) * 0.35 + 'px',
			)
		})
		b.addEventListener('pointerleave', () => {
			b.style.setProperty('--tx', '0px')
			b.style.setProperty('--ty', '0px')
		})
	})

	
	$$('.tilt').forEach(card => {
		card.addEventListener('pointermove', e => {
			const r = card.getBoundingClientRect()
			const x = (e.clientX - r.left) / r.width,
				y = (e.clientY - r.top) / r.height
			card.style.setProperty('--mx', x * 100 + '%')
			card.style.setProperty('--my', y * 100 + '%')
			card.style.setProperty('--rx', (0.5 - y) * 8 + 'deg')
			card.style.setProperty('--ry', (x - 0.5) * 8 + 'deg')
		})
		card.addEventListener('pointerleave', () => {
			card.style.setProperty('--rx', '0deg')
			card.style.setProperty('--ry', '0deg')
		})
	})

	
	const ring = $('#cursor'),
		dot = $('#cursorDot')
	let x = 0,
		y = 0,
		rx = 0,
		ry = 0,
		shown = false
	addEventListener('pointermove', e => {
		x = e.clientX
		y = e.clientY
		if (!shown) {
			shown = true
			rx = x
			ry = y
			document.body.classList.add('has-cursor')
		}
		dot.style.translate = `${x - 4}px ${y - 4}px`
		const t = e.target
		const dark = !!t.closest('[data-dark]')
		const hover = !!t.closest('a,button,.tilt,.ach-card')
		ring.classList.toggle('on-dark', dark)
		dot.classList.toggle('on-dark', dark)
		ring.classList.toggle('hover', hover)
		dot.classList.toggle('hover', hover)
	})
	document.documentElement.addEventListener('mouseleave', () => {
		shown = false
		document.body.classList.remove('has-cursor')
	})
	;(function loop() {
		rx += (x - rx) * 0.3
		ry += (y - ry) * 0.3
		ring.style.translate = `${rx - 19}px ${ry - 19}px`
		requestAnimationFrame(loop)
	})()
})()
