import{fetchdata} from "./stockData.js"
const data= await fetchdata("./plants.json")
console.log(data)

const menuButton = document.querySelector('#menu-toggle');
const sidebar = document.querySelector('#sidebar');

menuButton.addEventListener('click', () => {
  sidebar.classList.toggle('-translate-x-full');
});
 
