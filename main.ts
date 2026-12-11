//  ADVANCED SURVIVAL GAME 2.0
let player_x = 2
let obstacle_x = 0
let obstacle_y = 0
let bonus_x = 0
let bonus_y = 0
let score = 0
let lives = 3
let level = 1
let delay = 500
let game_over = false
//  ZVUKY
function sound_move() {
    music.playTone(500, 50)
}

function sound_hit() {
    music.playTone(150, 300)
    music.playTone(100, 300)
}

function sound_score() {
    music.playTone(700, 80)
    music.playTone(900, 80)
}

function sound_bonus() {
    music.playTone(900, 100)
    music.playTone(1200, 150)
}

function sound_level() {
    music.playTone(600, 100)
    music.playTone(800, 100)
    music.playTone(1000, 200)
}

function sound_game_over() {
    music.playTone(400, 200)
    music.playTone(300, 200)
    music.playTone(200, 400)
}

//  ZOBRAZENÍ
function draw() {
    basic.clearScreen()
    led.plotBrightness(player_x, 4, 255)
    if (obstacle_y >= 0) {
        led.plotBrightness(obstacle_x, obstacle_y, 120)
    }
    
    if (bonus_y >= 0) {
        led.plotBrightness(bonus_x, bonus_y, 255)
    }
    
    basic.pause(20)
}

//  POHYB HRÁČE
function move_left() {
    
    if (!game_over && player_x > 0) {
        player_x -= 1
        sound_move()
    }
    
}

function move_right() {
    
    if (!game_over && player_x < 4) {
        player_x += 1
        sound_move()
    }
    
}

//  RESTART
function restart() {
    
    
    
    player_x = 2
    obstacle_x = randint(0, 4)
    obstacle_y = 0
    bonus_x = randint(0, 4)
    bonus_y = -1
    score = 0
    lives = 3
    level = 1
    delay = 500
    game_over = false
    basic.clearScreen()
}

//  OVLÁDÁNÍ
input.onButtonPressed(Button.A, function on_button_a() {
    move_left()
})
input.onButtonPressed(Button.B, function on_button_b() {
    move_right()
})
input.onButtonPressed(Button.AB, function on_button_ab() {
    restart()
})
//  HLAVNÍ HERNÍ CYKLUS
//  SPUŠTĚNÍ
basic.showString("START")
basic.pause(500)
restart()
basic.forever(function game_loop() {
    
    
    
    if (game_over) {
        return
    }
    
    obstacle_y += 1
    //  POHYB PŘEKÁŽKY
    if (obstacle_y >= 4) {
        if (obstacle_x == player_x) {
            lives -= 1
            sound_hit()
        } else {
            score += 1
            sound_score()
        }
        
        obstacle_y = 0
        obstacle_x = randint(0, 4)
    }
    
    //  POHYB BONUSU
    if (bonus_y >= 0) {
        bonus_y += 1
        if (bonus_y >= 4) {
            if (bonus_x == player_x) {
                score += 5
                sound_bonus()
            }
            
            bonus_y = -1
        }
        
    }
    
    //  GENEROVÁNÍ BONUSU
    if (bonus_y == -1 && randint(0, 20) == 0) {
        bonus_x = randint(0, 4)
        bonus_y = 0
    }
    
    //  ZVYŠOVÁNÍ LEVELU
    let new_level = Math.min(8, 1 + Math.idiv(score, 10))
    if (new_level > level) {
        level = new_level
        delay = Math.max(120, 500 - (level - 1) * 50)
        sound_level()
    }
    
    //  KONEC HRY
    if (lives <= 0) {
        game_over = true
        basic.clearScreen()
        basic.showString("GAME OVER")
        sound_game_over()
        basic.showString("SCORE:")
        basic.showNumber(score)
        return
    }
    
    //  ZOBRAZENÍ INFORMACÍ
    draw()
    basic.pause(delay)
})
