def spawnBall():
    global ballX, ballY
    ballX = randint(0, 4)
    ballY = 0
# Tombol kiri

def on_button_pressed_a():
    global playerX
    if not (gameOver):
        if playerX > 0:
            led.unplot(playerX, 4)
            playerX += -1
input.on_button_pressed(Button.A, on_button_pressed_a)

# Tombol kanan

def on_button_pressed_b():
    global playerX
    if not (gameOver):
        if playerX < 4:
            led.unplot(playerX, 4)
            playerX += 1
input.on_button_pressed(Button.B, on_button_pressed_b)

# Reset menggunakan touch logo

def on_logo_pressed():
    global speed, playerX, gameOver
    if gameOver:
        game.set_score(0)
        speed = 600
        playerX = 2
        spawnBall()
        gameOver = False
        basic.clear_screen()
input.on_logo_event(TouchButtonEvent.PRESSED, on_logo_pressed)

gameOver = False
ballY = 0
ballX = 0
speed = 0
playerX = 0
playerX = 2
speed = 600
spawnBall()

def on_forever():
    global ballY, speed, gameOver
    if not (gameOver):
        led.unplot(ballX, ballY)
        ballY += 1
        if ballY > 4:
            # Bola tertangkap
            if ballX == playerX:
                game.add_score(1)
                music.play_tone(523, music.beat(BeatFraction.HALF))
                music.play_tone(659, music.beat(BeatFraction.HALF))
                # Bola makin cepat
                if speed > 150:
                    speed += -30
                spawnBall()
            else:
                # Game over
                music.play_tone(196, music.beat(BeatFraction.WHOLE))
                basic.show_icon(IconNames.SAD)
                basic.show_string("SCORE")
                basic.show_number(game.score())
                basic.show_string("TOUCH LOGO")
                gameOver = True
        led.plot(ballX, ballY)
        led.plot(playerX, 4)
        basic.pause(speed)
basic.forever(on_forever)
