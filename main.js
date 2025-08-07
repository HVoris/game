const input = document.querySelector('.input')
const btn   = document.querySelector('.btn')
const gameTime = document.querySelector('.time')
const gameBox = document.querySelector('.game__box')
let score = 0
let time  = 0
let interval = 0
let currentShapeIndex = 0
const shapes = ["circle", "square", "triangle"]



btn.addEventListener('click', () => {
    if(input.value > 4) {
        time = input.value
        input.value = ''
        gameBox.innerHTML = ''
        score = 0
        clearInterval(interval)
        startGame()
    }else {
        alert('Вы ввели меньше 5 секунд')
    }
})

gameBox.addEventListener('click', (event) => {
    if(event.target.classList.contains('ball')) {
        score++
        event.target.remove()
        createBall()
    }
})


function startGame() {
    btn.disabled = true
    gameTime.innerHTML = time
    interval = setInterval(() => decreaseTime(), 1000)
    createBall()
}

function decreaseTime() {
    if(time == 1) {
        gameTime.innerHTML = 0
        endGame()
    }else {
        gameTime.innerHTML = --time
    }
}

function endGame() {
    btn.disabled = false
    gameBox.innerHTML = `<h2 class="result">Вы набрали ${score}</h2>`
}

function createBall() {
    let ball = document.createElement('div')
    ball.classList.add('ball')
    
    let size = 40
    
    ball.style.width = size + 'px'
    ball.style.height = size + 'px'
    ball.style.background = getRandomColor()
    
    let { width, height } = gameBox.getBoundingClientRect()
    
    let leftValue = random(0,width - size)
    let topValue  = random(0, height - size)
    
    ball.style.left = leftValue + 'px'
    ball.style.top = topValue + 'px'




    const shape = shapes[currentShapeIndex]
    currentShapeIndex = (currentShapeIndex + 1) % shapes.length
    
    if (shape === 'circle') {
        ball.style.clipPath = 'circle(50% at 50% 50%)'
    } else if (shape === 'square') {
        ball.style.clipPath = 'inset(0%)'
    } else if (shape === 'triangle') {
        ball.style.clipPath = 'polygon(50% 0%, 0% 100%, 100% 100%)'
    }
    
    gameBox.append(ball)
}

function random(min,max) {
    return Math.floor(Math.random() * (max + 1 - min ) + min)
}



function getRandomColor() {
    const letters = '0123456789ABCDEF'
    let color = '#'
    for(let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)]
    }
    return color
}
