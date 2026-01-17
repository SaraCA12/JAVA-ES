const prompt = require('prompt-sync')();

let player1= prompt("Introduce jugador1: ")
let player2= prompt("Introduce jugador2: ")

function match(winnerset){
    let contmatch1= 0
    let contmatch2= 0
    let winnermatch=""

    if (winnerset==="j1"){
        contmatch1++;
    }else if (winnerset==="j2"){
        contmatch2++;
    }

    if (contmatch1==5){
        console.log("Player 1 won the match");
        winnermatch = "PLayer 1";

    } else if (contmatch2==5){
        console.log("Player 2 won the match");
        winnermatch = "PLayer 2";
    }

    while (true){
        if (winnermatch!=""){
            console.log(winnermatch + "WON THE MATCH" );
            break
        }
    }
    
    return winnermatch
}

function set(winnergame){
    let contgame1= 0
    let contgame2= 0
    let winner=""
    let match= match(winner)

    // sum set
    while (true){
        if (winnergame==="j1"){
            contgame1++;
        }else if (winnergame==="j2"){
            contgame2++;
        }

        if (contgame1==6){
            console.log("Player 1 won the set")
            winner = "j1"
            contgame1= 0
            contgame2=0
        } else if (contgame2==6){
            console.log("Player 2 won the set")
            winner = "j2"
            contgame1= 0
            contgame2=0
        }
        if(match!=""){
            break
        }      
    }



}

function game(){
    let cont1= 0
    let cont2= 0
    let set= ""
    let punto2= ""


    //Ask who made the point
    while (true){
        let punto= prompt("Introduce que jugador hizo el punto (j1/j2): ").toLowerCase()
        if (punto==="j1" || punto=="j2"){
            punto2= punto
            break
        } else{
            console.log("Opción no valida")
        }
    }

    //count points
    if (punto2==="j1"){
        cont1++;
        console.log("PLayer 1: "+ cont1 + "PLayer 2:" + cont2 )
    } else if(punto2==="j2"){
        cont2++;
    }

    //verify game

    if (cont1>=4 || cont2>=4){
        resta= cont1-cont2;
        if (resta >=2){
            //set =sets("j1") // function to count sets return markdown
            console.log("Game Player 1")
            cont1=0
            cont2=0
        }else if( resta<=-2){
            //set =sets("j2") // function to count sets return markdown
            console.log("Game Player 2")
            cont1=0
            cont2=0
        } 
        else if(resta===0){
            console.log("Deuce")
        } else if(resta===1){
            console.log("Player 1 is in advantage")
        } else if(resta===-1){
            console.log("Player 2 is in advantage")
        }

    }




}
game()
console.log()