(function(){
    'use strict';
    console.log('reading JS');

    const startGame = document.querySelector("#startgame");
    const gameControl = document.querySelector('#gamecontrol');
    const game = document.querySelector('.playareabtns');
    const scoreOne = document.querySelector('#score1');
    const scoreTwo = document.querySelector('#score2');
    const quitArea = document.querySelector('#quitarea');
    const how2play = document.querySelector('#info');
    const actionArea = document.querySelector('#playarea');
   

    //audio

    const startMusic = new Audio ('sounds/bg.mp3');
    const meow1 = new Audio ('sounds/catmeow1.mp3');
    const meow2 = new Audio ('sounds/catmeow2.mp3');
    const audiobtn = document.querySelector('#soundtoggle');
    const muteBtn = document.querySelector('#mute');
    const pfp1 = document.querySelector('.avatar1');
    const pfp2 = document.querySelector('.avatar2');
    

    audiobtn.addEventListener('click', function(){
        startMusic.play();

    });

    muteBtn.addEventListener('click', function (){
        startMusic.pause();
    });

    pfp1.addEventListener('click', function(){
        meow1.play();
    });

    pfp2.addEventListener('click', function(){
        meow2.play();
    });
  

    //overlay stuff

    how2play.addEventListener('click', function(event){
        event.preventDefault();
        document.querySelector('#overlay').className = "showing"
    });

    document.querySelector('.close').addEventListener('click', function(event){
        event.preventDefault;
          document.querySelector("#overlay").className = "hidden"
    });

    document.addEventListener('keydown', function(event){
        if (event.key === 'Escape'){
            document.querySelector("#overlay").className = "hidden"
        }
    })


    const gameData = {
        dice: ['1die.png', '2die.png', '3die.png', 
            '4die.png', '5die.png', '6die.png'],
        players: ['player 1', 'player 2'],
        score: [0, 0],
        roll1: 0,
        roll2: 0,
        rollSum: 0,
        index: 0,
        gameEnd: 50
    };


    // allows for quit button to work when it is at the bottom (quitarea) or top (gamecontrol) of page 
    quitArea.addEventListener('click', function(event) {
        if (event.target.id === 'quit') {
            location.reload();
        }
    });

    gameControl.addEventListener('click', function(event) {
        if (event.target.id === 'quit') {
            location.reload();
        }
    });

    

    startGame.addEventListener('click', function(){
        gameData.index = Math.round(Math.random());

        gameControl.innerHTML = '<h2>The Game has Started</h2>';
        quitArea.innerHTML += '<button id = "quit"> Wanna Quit? </button>';


        //console.log('set up the turn');
        setUpTurn();
    });

    function setUpTurn(){
        gameControl.innerHTML = '<h2>The Game has Started</h2>';
        gameControl.innerHTML += `<p>Roll the dice for the ${gameData.players[gameData.index]}</p>`;
        actionArea.innerHTML = '<button id = "roll">Roll</button>';
        document.querySelector('#roll').addEventListener('click', function(){
            //console.log('Roll the Dice!');
            throwDice();
        });
    }

    function throwDice(){
        actionArea.innerHTML = "";
        gameData.roll1 = Math.floor(Math.random()* 6) + 1;
        gameData.roll2 = Math.floor(Math.random()* 6) + 1;
        game.innerHTML = `<p>Roll the dice for the ${gameData.players[gameData.index]}</p>`;
        gameData.rollSum = gameData.roll1 + gameData.roll2;

        if(gameData.rollSum === 2){
            gameControl.innerHTML += '<p>you rolled snake eyes! All your cake mysteriously disappeared...</p>';
            actionArea.innerHTML += `<div id = 'dice'><img src = "images/${gameData.dice[gameData.roll1-1]}" width = "130px"> <img src = "images/${gameData.dice[gameData.roll2-1]}"width = "130px"></div>`;
            gameData.score[gameData.index] = 0;
            gameData.index ? (gameData.index = 0) : (gameData.index = 1);
            showCurrentScore();
            setTimeout(setUpTurn, 2500);
        }

        else if (gameData.roll1 === 1 || gameData.roll2 === 1){
            //changes players
            //other player steals 5 points then switches to them
            let otherPlayer = gameData.index ? 0 : 1;
            let stolenPoints = Math.min(5, gameData.score[gameData.index]);

            gameData.score[gameData.index] -= stolenPoints;
            gameData.score[otherPlayer] += stolenPoints;
            gameData.index ? (gameData.index = 0) : (gameData.index = 1);
            gameControl.innerHTML += `<p>one of your rolls was a one, the other player stole 5 slices! switching to ${gameData.players[gameData.index]}</p>`;
            actionArea.innerHTML += `<div id = 'dice'><img src = "images/${gameData.dice[gameData.roll1-1]}" width = "130px"> <img src = "images/${gameData.dice[gameData.roll2-1]}"width = "130px"></div>`;            showCurrentScore();
            setTimeout(setUpTurn, 2500);
        }

        else {
            gameData.score[gameData.index] = gameData.score[gameData.index] + gameData.rollSum;
            
            actionArea.innerHTML += '<button id = "rollagain"> Roll Again</button> or <button id = "pass">Pass</button> <br>';

            actionArea.innerHTML += `<div id = 'dice'><img src = "images/${gameData.dice[gameData.roll1-1]}" width = "130px"> <img src = "images/${gameData.dice[gameData.roll2-1]}"width = "130px"></div>`;

            document.querySelector('#rollagain').addEventListener('click', function(){
                throwDice();
            });

            document.querySelector('#pass').addEventListener('click', function(){
                gameData.index ? (gameData.index = 0) : (gameData.index = 1);
                setUpTurn();

            });
            checkWinCondition ();
        }
        
    }

    function checkWinCondition (){
        if (gameData.score[gameData.index] > gameData.gameEnd){
            showCurrentScore();
            gameControl.innerHTML = `<h2>${gameData.players[gameData.index] } wins with ${gameData.score[gameData.index]} points!</h2><br> <button id = "quit"> Wanna Quit? </button>`;
            actionArea.innerHTML = '';
            quitArea.innerHTML = '';

            document.querySelector('#quit').innerHTML = 'start new game';
        } else {
            //show current score 
            showCurrentScore();
        }
    }

    function showCurrentScore (){
        scoreOne.innerHTML = `${gameData.score[0]}`;
        scoreTwo.innerHTML = `${gameData.score[1]}`;
    }



})();