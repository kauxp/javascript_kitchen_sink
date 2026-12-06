var Knight = function(config){
    this.type = 'knight';
    this.constructor(config);
};



Knight.prototype = new Piece({});
Knight.prototype.isValidMove = function(targetPosition){
    let currCol = this.position.charCodeAt(0);
    let currRow = Number(this.position.charAt(1));
    let targetCol = targetPosition.col.charCodeAt(0);
    let targetRow = Number(targetPosition.row);
    let col = false;
    let row = false;
    console.log(currCol, currRow, targetCol, targetRow);
    if(currCol+2===targetCol || currCol-2===targetCol){
        if(currRow+1===targetRow || currRow-1===targetRow){
            col = true;
            row = true;
        }
    }
    else if(currCol+1===targetCol || currCol-1===targetCol){
        if(currRow+2===targetRow || currRow-2===targetRow){
            col = true;
            row = true;
        }
    }
    
    return col && row;
}
Knight.prototype.moveTo = function(newPosition){
    
    if(this.isValidMove(newPosition)){
        this.position = newPosition.col+newPosition.row;
        this.render();
    }
    else{
        alert("Invalid move");
    }
}