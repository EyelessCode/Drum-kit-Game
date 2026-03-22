const keys=document.querySelectorAll(".key")

const playSound=(e)=>{
  e.preventDefault()
  const audio=document.querySelector(`audio[data-key="${
    e.keyCode||e.target.attributes["data-key"].value
  }"]`)
  const key=document.querySelector(`.screen-key[data-key="${
    e.keyCode||e.target.attributes["data-key"].value
  }"]`)
  
  if(!audio)return
  audio.currentTime=0
  audio.play()
  key.parentElement.classList.add("playing")
}

const removeTransition=(e)=>{
  if(!e.explicitOriginalTarget.classList.contains("playing"))return
  e.explicitOriginalTarget.classList.remove("playing")
}

keys.forEach((key)=>key.addEventListener("transitionend",removeTransition))
document.addEventListener("keydown",playSound)
document.querySelectorAll(".screen-key").forEach((key)=>
  key.addEventListener("click",playSound)
)
