
    function playGame(playerChoice) {
    choice=["pierre","feuille","ciseaux"] 
    nbalea = Math.floor(Math.random()*choice.length); 
    ComputerChoice=choice[nbalea]; 
    switch(ComputerChoice){
      case "ciseaux":src="images/img4.png";break;
      case "feuille":src="images/img3.png";break;
      case "pierre":src="images/img2.jpg";break;
    } 
    document.getElementById("img").src=src; 
    if((playerChoice=="ciseaux" && ComputerChoice=="feuille") ||
     (playerChoice=="feuille" && ComputerChoice=="pierre") ||
     (playerChoice=="pierre" && ComputerChoice=="ciseaux")){

      document.getElementById("res").innerHTML="gagné  "
     }else if(playerChoice == ComputerChoice){

      document.getElementById("res").innerHTML="égalité  "
     }else{

      document.getElementById("res").innerHTML="perdu  "
     }
  }