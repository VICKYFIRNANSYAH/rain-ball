function spawnBall() {
    
    ballX = randint(0, 4)
    ballY = 0
}

//  Tombol kiri
input.onButtonPressed(Button.A, function on_button_pressed_a() {
    
    if (!gameOver) {
        if (playerX > 0) {
            led.unplot(playerX, 4)
            playerX += -1
        }
        
    }
    
})
//  Tombol kanan
input.onButtonPressed(Button.B, function on_button_pressed_b() {
    
    if (!gameOver) {
        if (playerX < 4) {
            led.unplot(playerX, 4)
            playerX += 1
        }
        
    }
    
})
//  Reset menggunakan touch logo
input.onLogoEvent(TouchButtonEvent.Pressed, function on_logo_pressed() {
    
    if (gameOver) {
        game.setScore(0)
        speed = 600
        playerX = 2
        spawnBall()
        gameOver = false
        basic.clearScreen()
    }
    
})
let gameOver = false
let ballY = 0
let ballX = 0
let speed = 0
let playerX = 0
playerX = 2
speed = 600
spawnBall()
basic.forever(function on_forever() {
    
    if (!gameOver) {
        led.unplot(ballX, ballY)
        ballY += 1
        if (ballY > 4) {
            //  Bola tertangkap
            if (ballX == playerX) {
                game.addScore(1)
                music.playTone(523, music.beat(BeatFraction.Half))
                music.playTone(659, music.beat(BeatFraction.Half))
                //  Bola makin cepat
                if (speed > 150) {
                    speed += -30
                }
                
                spawnBall()
            } else {
                //  Game over
                music.playTone(196, music.beat(BeatFraction.Whole))
                basic.showIcon(IconNames.Sad)
                basic.showString("SCORE")
                basic.showNumber(game.score())
                basic.showString("TOUCH LOGO")
                gameOver = true
            }
            
        }
        
        led.plot(ballX, ballY)
        led.plot(playerX, 4)
        basic.pause(speed)
    }
    
})
