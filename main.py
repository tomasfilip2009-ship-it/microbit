# ADVANCED SURVIVAL GAME 2.0

player_x = 2
obstacle_x = 0
obstacle_y = 0
bonus_x = 0
bonus_y = 0

score = 0
lives = 3
level = 1

delay = 500
game_over = False

# ZVUKY

def sound_move():
    music.play_tone(500, 50)

def sound_hit():
    music.play_tone(150, 300)
    music.play_tone(100, 300)

def sound_score():
    music.play_tone(700, 80)
    music.play_tone(900, 80)

def sound_bonus():
    music.play_tone(900, 100)
    music.play_tone(1200, 150)

def sound_level():
    music.play_tone(600, 100)
    music.play_tone(800, 100)
    music.play_tone(1000, 200)

def sound_game_over():
    music.play_tone(400, 200)
    music.play_tone(300, 200)
    music.play_tone(200, 400)


# ZOBRAZENÍ

def draw():
    basic.clear_screen()

    led.plot_brightness(player_x, 4, 255)

    if obstacle_y >= 0:
        led.plot_brightness(obstacle_x, obstacle_y, 120)

    if bonus_y >= 0:
        led.plot_brightness(bonus_x, bonus_y, 255)

    basic.pause(20)


# POHYB HRÁČE

def move_left():
    global player_x

    if not game_over and player_x > 0:
        player_x -= 1
        sound_move()

def move_right():
    global player_x

    if not game_over and player_x < 4:
        player_x += 1
        sound_move()


# RESTART

def restart():
    global player_x, obstacle_x, obstacle_y
    global bonus_x, bonus_y
    global score, lives, level, delay, game_over

    player_x = 2
    obstacle_x = randint(0, 4)
    obstacle_y = 0

    bonus_x = randint(0, 4)
    bonus_y = -1

    score = 0
    lives = 3
    level = 1
    delay = 500
    game_over = False

    basic.clear_screen()


# OVLÁDÁNÍ

def on_button_a():
    move_left()

def on_button_b():
    move_right()

def on_button_ab():
    restart()

input.on_button_pressed(Button.A, on_button_a)
input.on_button_pressed(Button.B, on_button_b)
input.on_button_pressed(Button.AB, on_button_ab)


# HLAVNÍ HERNÍ CYKLUS

def game_loop():
    global obstacle_x, obstacle_y
    global bonus_x, bonus_y
    global score, lives, level, delay, game_over

    if game_over:
        return

    obstacle_y += 1

    # POHYB PŘEKÁŽKY

    if obstacle_y >= 4:
        if obstacle_x == player_x:
            lives -= 1
            sound_hit()

        else:
            score += 1
            sound_score()

        obstacle_y = 0
        obstacle_x = randint(0, 4)

    # POHYB BONUSU

    if bonus_y >= 0:
        bonus_y += 1

        if bonus_y >= 4:
            if bonus_x == player_x:
                score += 5
                sound_bonus()

            bonus_y = -1

    # GENEROVÁNÍ BONUSU

    if bonus_y == -1 and randint(0, 20) == 0:
        bonus_x = randint(0, 4)
        bonus_y = 0

    # ZVYŠOVÁNÍ LEVELU

    new_level = min(8, 1 + score // 10)

    if new_level > level:
        level = new_level
        delay = max(120, 500 - (level - 1) * 50)
        sound_level()

    # KONEC HRY

    if lives <= 0:
        game_over = True
        basic.clear_screen()
        basic.show_string("GAME OVER")
        sound_game_over()
        basic.show_string("SCORE:")
        basic.show_number(score)
        return

    # ZOBRAZENÍ INFORMACÍ

    draw()

    basic.pause(delay)


# SPUŠTĚNÍ

basic.show_string("START")
basic.pause(500)

restart()

basic.forever(game_loop)