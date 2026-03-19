function turnoff(){
    let image=document.getElementById("image");
    if(image.src.match("ONbulb")){
        image.src="OFFbulb.jpg";
    }
    else if(image.src.match("OFFbulb")){
        image.src="ONbulb.jpg";
    }
}