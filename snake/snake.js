function snakegame(){

    var game = {
        tickNumber: 0,
        timer: null,
        score: 0,
        board: [
            "###############",
            "#             #",
            "#             #",
            "#             #",
            "#    ####     #",
            "#    ####     #",
            "#             #",
            "#             #",
            "#             #",
            "###############"
        ],

        fruit:[{x: 10, y:5}],
        tick: function(){
            window.clearTimeout(game.timer);
            game.tickNumber++;
            if(game.tickNumber % 10 == 0){
                game.addrandomfruit();
            }
            var result = snake.move;
            if(result == "gameover"){
                return;
            }
            snake.move();
            graphics.drawgame();
            game.timer = window.setTimeout(game.tick, 250);

  
        },

        addrandomfruit: function(){
            var randomY = Math.floor(Math.random() * game.board.length);
            var randomX = Math.floor(Math.random() * game.board[randomY].length);
            var randomlocation = {x: randomX, y: randomY};
            if(game.isempty(randomlocation) && !game.isfruit(randomlocation)) {
                game.fruit.push(randomlocation);
            }
        },



        isempty: function(location){
            var contents = game.board[location.y][location.x];
            return contents == ' ';
        },

        iswall: function(location){
            var contents = game.board[location.y][location.x];
            return contents == '#';
        },

         isfruit: function(location){
            for(var fruitnumber = 0; fruitnumber < game.fruit.length; fruitnumber++){
             var fruit = game.fruit[fruitnumber];
             if(location.x == fruit.x && location.y == fruit.y) {
                game.fruit.splice(fruitnumber, 1);
                return true;
             }  
            }
         },

         issnake: function(location){
            for(var snakepart = 0; snakepart < snake.parts.length; snakepart++){
                var part = snake.parts[snakepart];
                if (location.x == part.x && location.y == part.y){
                    return true;
                }
            }
         }
         
    };
    
    
    var snake = {
        parts:[
            {x: 4, y: 2},
            {x: 3, y: 2},
            {x: 2, y: 2}
        ],
        facing: "E",

        nextlocation: function(){
            var snakehead = snake.parts[0];
            var targetX = snakehead.x;
            var targetY = snakehead.y;
            targetY = snake.facing == "N" ? targetY-1 : targetY;
            targetY = snake.facing == "S" ? targetY+1 : targetY;
            targetX = snake.facing == "W" ? targetX-1 : targetX;
            targetX = snake.facing == "E" ? targetX+1 : targetX;
            return {x: targetX, y: targetY};
        },

        move: function() {
            var location = snake.nextlocation();

            if(game.iswall(location) || game.issnake(location)){
                alert("your score was: " + game.score);
                return "gameover";
            }


            if(game.isempty(location)){
            snake.parts.unshift(location);
            snake.parts.pop();
            } 

            if(game.isfruit(location)){
                snake.parts.unshift(location);
                game.score++;
            }

        }
    };

    
    
    var graphics = {
    
        canvas: document.getElementById("canvas"),
        squareSize: 30,
    
        drawboard: function(ctx){
            
            var currentYoffset = 0;
            
            
            game.board.forEach(function checkline(line) {
                line = line.split('');
                var currentXoffset = 0;
                line.forEach(function checkCharacter(character) {   
                    if (character == '#') {
                        ctx.fillStyle = "black";
                        ctx.fillRect (currentXoffset, currentYoffset, graphics.squareSize, graphics.squareSize);
                    }
                    currentXoffset += graphics.squareSize;
                });
                currentYoffset += graphics.squareSize;
            });0 
        
        },

        drawsnake: function(ctx){
            snake.parts.forEach(function drawpart(part){
                var partXlocation = part.x * graphics.squareSize;
                var partYlocation = part.y * graphics.squareSize;
                ctx.fillStyle = "green";
                ctx.fillRect(partXlocation, partYlocation, graphics.squareSize, graphics.squareSize);
            });
        },

        drawfruit: function(ctx) {
            game.fruit.forEach(function(part){
                var partXlocation = part.x * graphics.squareSize;
                var partYlocation = part.y * graphics.squareSize;
                ctx.fillStyle = "red";
                ctx.fillRect(partXlocation, partYlocation, graphics.squareSize, graphics.squareSize);
            })
        },

        drawgame: function(){
            var ctx = graphics.canvas.getContext("2d");
            ctx.clearRect(0, 0, graphics.canvas.width, graphics.canvas.height);
            graphics.drawboard(ctx);
            graphics.drawfruit(ctx);
            graphics.drawsnake(ctx);
        }

    };
    


  
 var gameControl = {
    processinput: function(keypressed){
        var key = keypressed.key.toLowerCase();
        var targetdirection = snake.facing;
        if (key == "w" && snake.facing != "S") targetdirection = "N";
        if (key == "a" && snake.facing != "E") targetdirection = "W";
        if (key == "s" && snake.facing != "N") targetdirection = "S";
        if (key == "d" && snake.facing != "W") targetdirection = "E";
        snake.facing = targetdirection;
        game.tick();
    },
    startgame: function(){
        window.addEventListener("keypress", gameControl.processinput, false);
        game.tick();
    }
 };       

 gameControl.startgame();

}

  
