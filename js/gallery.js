
function settabindex(){
  myImages=document.querySelectorAll(".flex img")
  for (let i = 0; i < myImages.length ; i++)
  {
    myImages[i].setAttribute("tabindex","0")
   
  }

}
function upDate(aimage)
{
   document.getElementById("image").innerHTML=aimage.alt;
   document.getElementById("image").style.backgroundImage="url('"+ aimage.src +"')";
   document.getElementById("image").style.border="10px solid orange";
    document.getElementById("image").style.color="black";
    document.getElementById("image").style.lineHeight="50px";
    document.getElementById("image").style.backgroundSize="100%";
 

}

 
  
	function unDo(){
         document.getElementById("image").style.backgroundColor="#c5b8ee";
         document.getElementById("image").innerHTML = "Hover over an image below to display here.";
         document.getElementById("image").style.color="black";
        document.getElementById("image").style.border="10px solid black";
        document.getElementById("image").style.backgroundImage="url('')";''
         document.getElementById("image").style.lineHeight="300px";
    }
  /*  1) Update the url for the background image of the div with the id = "image" 
    back to the orginal-image.  You can use the css code to see what that original URL was
    
    2) Change the text  of the div with the id = "image" 
    back to the original text.  You can use the html code to see what that original text was
    */
		
	