// install package.json and prompt-sync
// npm init -y
// npm install prompt.sync

// TODO - Find your hat challenge project

// const prompt = require("prompt-sync")({ sigint: true });
import promptSync from 'prompt-sync';
import process from 'process';
const prompt = promptSync({ sigint: true });


// TODO: Game elements/assets constants
const HAT = '^';
const HOLE = 'O';
const GRASS = '░';
const PLAYER = '*';

// TODO: UP / DOWN / LEFT / RIGHT / QUIT keyboard constants
const UP = "w";
const DOWN = "s";
const LEFT = "a";
const RIGHT = "d";
const QUIT = "q";


// TODO: MSG_UP / MSG_DOWN / MSG_LEFT / MSG_RIGHT / MSG_ QUIT / MSG_INVALID message constants
const FEEDBACK_UP = "You moved up.";
const FEEDBACK_DOWN = "You moved down.";
const FEEDBACK_LEFT = "You moved left.";
const FEEDBACK_RIGHT = "You moved right.";
const FEEDBACK_QUIT = "You have quit the game.";
const FEEDBACK_INVALID = "Invalid key.";


// TODO: WIN / LOSE / OUT / QUIT / MOVE messages constants
const FEEDBACK_WIN_MSG = "🎉 You found the hat!";
const FEEDBACK_LOSE_MSG = "💀 You fell into a hole!";
const FEEDBACK_OUT_MSG = "❌ You went out of bounds!";
const FEEDBACK_QUIT_MSG = "Thank you for playing. Good bye.";
const FEEDBACK_MOVE_MSG = "Enter (w)up, (s)down, (a)left, (d)right or (q) quit";

// TODO: MAP ROWS, COLUMNS AND PERCENTAGE
const ROWS = 10;
const COLS = 10;
const PERCENT = .2; // random number of holes in the field

class Field {
    // TODO: constructor, a built-in method of a class (invoked when an object of a class is instantiated)
    constructor(map) {
        this.gamePlay = false;  // prepare the start of the game
        this.field = map;       // prepare the field (map)
        this.playerPos = {
            x: 0,
            y: 0
        };
        // console.log(this.playerPos);
    }

    // TODO: generateField is a static method, returning a 2D array of the fields
    static generateField(rows, cols, percent) {
        const map = [];                     // map stores the 2D array
        for (let i = 0; i < rows; i++) {    // row
            map[i] = [];

            for (let j = 0; j < cols; j++) {                        // column
                map[i][j] = Math.random() < percent ? HOLE : GRASS; // 20% HOLES, 80% GRASS
            }

            map[0][0] = GRASS;
        }
        
        return map;                        // returns a 2D array of the game map

    }

    // TODO: welcomeMessage is a static method, displays a string
    static welcomeMessage(msg) {
        console.log(msg);
    }

    // TODO: setHat positions the hat along a random x and y position within field array
    // * Ensure that the HAT does not sit on field[0][0]

    setHat() {
        let x;
        let y;

        do {
            x = Math.floor(Math.random() * ROWS);
            y = Math.floor(Math.random() * COLS);
        } while (x === 0 && y === 0);

        this.field[x][y] = HAT;
    }

    // TODO: printField displays the updated status of the field position
    printField() {
        this.field.forEach(row => {
            console.log(row.join(""));
        });
    }

    // !! TODO: updateGame Assessment Challenge
    updateGame(key) {

        let newRow = this.playerPos.x;
        let newCol = this.playerPos.y;
        let feedback = "";

        // Calculate next position

        switch (key) {
            case UP:
                newRow--;                   // player moves up
                feedback = FEEDBACK_UP;
                break;

            case DOWN:
                newRow++                    // player moves down
                feedback = FEEDBACK_DOWN;
                break;

            case LEFT:
                newCol--                    // player moves left
                feedback = FEEDBACK_LEFT;
                break;

            case RIGHT:
                newCol++                    // player moves right
                feedback = FEEDBACK_RIGHT;
                break;


            case QUIT:
                feedback = FEEDBACK_QUIT;   // player quits, exit console (game)
                console.log(FEEDBACK_QUIT_MSG);
                process.exit();

            default:                        // key is invalid
                console.log(FEEDBACK_INVALID)
                break;
        }

        console.log(feedback);

        // check if player walked outside the map
        if (
            newRow < 0 ||
            newRow >= ROWS ||
            newCol < 0 ||
            newCol >= COLS
        ) {
            console.log(FEEDBACK_OUT_MSG);  
            this.gamePlay = false;
            return;
        }

        // check if player moved on a tile with a hole

        const tile = this.field[newRow][newCol];    // the move the player wants to move to

        if (tile === HOLE) {
            console.log(FEEDBACK_LOSE_MSG);         // enter hole, print lose message
            this.gamePlay = false;
            return;
        }

        if (tile === HAT) {
            console.log(FEEDBACK_WIN_MSG);          // reach hat, prints winning message
            this.gamePlay = false;
            return;
        }

        // Move the player visually and update its tracked position in the 2D field array
        // Replaces the player's old tile with grass
        this.field[this.playerPos.x][this.playerPos.y] = GRASS;

        // update player's position
        this.playerPos.x = newRow;
        this.playerPos.y = newCol;

        // Places player at new position
        this.field[newRow][newCol] = PLAYER;
    }

    //  TODO: start() a public method of the class to start the game
    start() {
        this.gamePlay = true;                                        // start the game
        this.field[this.playerPos.x][this.playerPos.y] = PLAYER;     // place player && hat
        this.setHat();                                               // call method setHat() to set the random hat position

        // while loop to track the player and game status
        while (this.gamePlay) {
            this.printField();                                      // Display game board

            console.log(FEEDBACK_MOVE_MSG);
            

            const input = prompt("Which way will you go: ")  // Get player's move
                .trim()
                .toLowerCase();

            // this.updateMove(input);

            // !! TODO: call updateGame here
            if (![UP, DOWN, LEFT, RIGHT, QUIT].includes(input)) {
                console.log(FEEDBACK_INVALID);
                continue;
            }
            this.updateGame(input);

            // Quit game
            if (input === QUIT) {
                console.log("Game ended.");
                this.gamePlay = false;
                break;
            }
        }
    }

}

// TODO: Generate a new field - using Field's static method: generateField
const map = Field.generateField(ROWS, COLS, PERCENT);

// TODO: Generate a welcome message
Field.welcomeMessage("\n ********** WELCOME TO FIND YOUR HAT ********** \n");

// TODO: Create a new instance of the game
const field = new Field(map);

// TODO: Invoke method start(...) from the instance of game object
field.start();
