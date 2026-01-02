//generate randome color

const randomColor=function(){
  const hex='0123456789ABCDF';
  let color='#'
  for(let i=0;i<6;i++){
    color+=hex[Math.floor(  Math.random()*16)];

  }
  return color;
}

let intervalID;
  const startChangingColour=function(){
    if(!intervalID){
     intervalID= setInterval(changeBgColor,1000);
    }

    function changeBgColor(){
      document.body.style.backgroundColor= randomColor()
    }

  }

  const stopChangingColour=function(){
  clearInterval(intervalID) 
  intervalID= null; 
  }

  document.querySelector('#start').addEventListener('click',startChangingColour)

  document.querySelector('#stop').addEventListener('click',stopChangingColour)