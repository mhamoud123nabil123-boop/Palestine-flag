let body=document.querySelector("body")
body.style.margin="0"
let container=document.createElement("div")
container.style.width="100%"
container.style.height="100vh"
container.style.position="relative"
body.appendChild(container)

//black
let black=document.createElement("div")
black.style.width="100%"
black.style.height="33.33333%"
black.style.position="absolute"
black.style.top="0px"
black.style.backgroundColor="black"
container.appendChild(black)

//green
let green=document.createElement("div")
green.style.width="100%"
green.style.height="33.33333%"
green.style.position="absolute"
green.style.bottom="0px"
green.style.backgroundColor="green"
container.appendChild(green)

//red
let red=document.createElement("div")
red.style.position="absolute"
red.style.left="0px"
red.style.borderStyle="solid"
red.style.borderWidth="50vh"
red.style.borderColor="transparent transparent transparent red"
container.appendChild(red)