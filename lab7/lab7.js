// Лабораторная работа № 7. Простые скрипты

// ===================== ЧИСЛА =====================
function sumThree(a, b, c) {
	return a + b + c
}

function isNegative(num) {
	return num < 0
}

function multiply(a, b) {
	return a * b
}

function isInteger(num) {
	return Number.isInteger(num)
}

function percentage(total, percent) {
	return (total * percent) / 100
}

// ===================== СТРОКИ =====================
function lastChar(str) {
	return str[str.length - 1]
}

function toLower(str) {
	return str.toLowerCase()
}

// В задании по массивам функция тоже называется contains,
// поэтому здесь она записана в виде метода объекта stringTools
const stringTools = {
	contains(str, subStr) {
		return str.includes(subStr)
	},
}

function repeatTwice(str) {
	return str + str
}

function trimSpaces(str) {
	return str.trim()
}

// ===================== БУЛЕВЫ ЗНАЧЕНИЯ =====================
function andNot(a, b) {
	return a && !b
}

function isTrue(value) {
	return value === true
}

function isSame(a, b) {
	return a === b
}

function xor(a, b) {
	return a !== b
}

function toggle(value) {
	return !value
}

// ===================== ОБЪЕКТЫ =====================
function hasKey(obj, key) {
	return key in obj
}

function getKeys(obj) {
	return Object.keys(obj).join(', ')
}

function isEqual(obj1, obj2) {
	const keys1 = Object.keys(obj1)
	const keys2 = Object.keys(obj2)
	if (keys1.length !== keys2.length) {
		return false
	}
	for (const key of keys1) {
		if (obj1[key] !== obj2[key]) {
			return false
		}
	}
	return true
}

function removeKey(obj, key) {
	delete obj[key]
	return obj
}

function isValueEqual(obj, key, value) {
	return obj[key] === value
}

// ===================== МАССИВЫ =====================
function createArray(start, end) {
	const result = []
	for (let i = start; i <= end; i++) {
		result.push(i)
	}
	return result
}

// В коде названа containsElement, т.к. contains уже занято задачей со строками
function containsElement(array, element) {
	return array.includes(element)
}

function getLength(array) {
	return array.length
}

function addToEnd(array, element) {
	array.push(element)
	return array
}

function getLastElement(array) {
	return array[array.length - 1]
}

// ===================== forEach =====================
function logElements(array) {
	array.forEach(item => console.log(item))
}

function sumArray(array) {
	let sum = 0
	array.forEach(item => {
		sum += item
	})
	return sum
}

function toUpperCase(array) {
	array.forEach(item => console.log(item.toUpperCase()))
}

function countNegatives(array) {
	let count = 0
	array.forEach(item => {
		if (item < 0) {
			count++
		}
	})
	return count
}

function logEven(array) {
	array.forEach(item => {
		if (item % 2 === 0) {
			console.log(item)
		}
	})
}

// ===================== map =====================
function squareNumbers(array) {
	return array.map(item => item * item)
}

function doubleElements(array) {
	return array.map(item => item * 2)
}

function getFirstLetters(array) {
	return array.map(item => item[0])
}

function addPrefix(array, prefix) {
	return array.map(item => prefix + item)
}

function numbersToStrings(array) {
	return array.map(item => String(item))
}

// ===================== ПРОВЕРКА =====================
console.log('--- Числа ---')
console.log(sumThree(1, 2, 3))
console.log(isNegative(-5), isNegative(5))
console.log(multiply(4, 6))
console.log(isInteger(7), isInteger(7.5))
console.log(percentage(200, 15))

console.log('--- Строки ---')
console.log(lastChar('привет'))
console.log(toLower('HeLLo'))
console.log(stringTools.contains('Hello world', 'world'))
console.log(repeatTwice('ab'))
console.log('[' + trimSpaces('   текст   ') + ']')

console.log('--- Булевы ---')
console.log(andNot(true, false), andNot(true, true))
console.log(isTrue(true), isTrue('true'))
console.log(isSame(true, true), isSame(true, false))
console.log(xor(true, false), xor(true, true))
console.log(toggle(true), toggle(false))

console.log('--- Объекты ---')
const user = { name: 'Аня', age: 19 }
console.log(hasKey(user, 'name'), hasKey(user, 'city'))
console.log(getKeys(user))
console.log(
	isEqual({ a: 1, b: 2 }, { a: 1, b: 2 }),
	isEqual({ a: 1 }, { a: 2 }),
)
console.log(removeKey({ a: 1, b: 2 }, 'a'))
console.log(isValueEqual(user, 'age', 19), isValueEqual(user, 'age', 20))

console.log('--- Массивы ---')
console.log(createArray(3, 8))
console.log(containsElement([1, 2, 3], 2), containsElement([1, 2, 3], 9))
console.log(getLength([10, 20, 30, 40]))
console.log(addToEnd([1, 2], 3))
console.log(getLastElement([5, 6, 7]))

console.log('--- forEach ---')
logElements(['a', 'b', 'c'])
console.log(sumArray([1, 2, 3, 4]))
toUpperCase(['abc', 'def'])
console.log(countNegatives([-1, 2, -3, 4, -5]))
logEven([1, 2, 3, 4, 5, 6])

console.log('--- map ---')
console.log(squareNumbers([1, 2, 3, 4]))
console.log(doubleElements([1, 2, 3]))
console.log(getFirstLetters(['яблоко', 'банан', 'вишня']))
console.log(addPrefix(['мама', 'папа'], 'Моя '))
console.log(numbersToStrings([1, 2, 3]))
