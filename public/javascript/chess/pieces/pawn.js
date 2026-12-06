var Pawn = function(config){
    this.type = 'pawn';
    this.constructor(config);
};



Pawn.prototype = new Piece({});
Pawn.prototype.isValidMove = function(targetPosition){
    let color = this.color;
    let currCol = this.position.charAt(0);
    let currRow = Number(this.position.charAt(1));
    let targetCol = targetPosition.col;
    let targetRow = Number(targetPosition.row);
    let col=false;
    let row=false;
    if(currCol===targetCol){
        col=true;
    }
    if(currRow===2 || currRow===7){
        if((currRow+2===targetRow || currRow+1===targetRow) && color==="white"){
            row=true;
        }
        else if(color==="black" &&  (currRow-1===targetRow || currRow-2===targetRow)){
            row = true;
        }
    }
    else {
        if(currRow+1===targetRow && color==="white"){
            row=true;
        }
        else if(color==="black" && currRow-1===targetRow){
            row = true;
        }
    }
    return col && row;
}

Pawn.prototype.moveTo = function(targetPosition){
    console.log("Pawn moveTo");
    console.log(this.position);
    
    if(this.isValidMove(targetPosition)){
        this.position = targetPosition.col+targetPosition.row;
        this.render();
    }else{
        alert("Invalid move");
    }
}