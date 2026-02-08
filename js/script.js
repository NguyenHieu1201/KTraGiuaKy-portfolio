// Bai 1
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');
function showSlide(i){ if(slides.length===0) return; slides.forEach(s=>s.style.display='none'); slides[i].style.display='block'; }
function next(){ slideIndex=(slideIndex+1)%slides.length; showSlide(slideIndex); }
function prev(){ slideIndex=(slideIndex-1+slides.length)%slides.length; showSlide(slideIndex); }
if(slides.length>0){ showSlide(slideIndex); setInterval(next,3000); }


// Bai2
let todos = JSON.parse(localStorage.getItem('todos')) || [];
function renderTodo(){ const ul=document.getElementById('todoList'); if(!ul) return; ul.innerHTML=''; todos.forEach((t,i)=>{ const li=document.createElement('li'); li.innerHTML=`${t} <button onclick="removeTodo(${i})">Xóa</button>`; ul.appendChild(li); }); }
function addTodo(){ const input=document.getElementById('todoInput'); if(!input||input.value==='') return; todos.push(input.value); localStorage.setItem('todos',JSON.stringify(todos)); input.value=''; renderTodo(); }
function removeTodo(i){ todos.splice(i,1); localStorage.setItem('todos',JSON.stringify(todos)); renderTodo(); }
renderTodo();


//Bai 3
const randomNumber = Math.floor(Math.random()*100)+1; let count=0;
function checkGuess(){ const input=document.getElementById('guess'); const result=document.getElementById('result'); if(!input) return; const val=parseInt(input.value); count++; if(val>randomNumber) result.textContent='Quá cao'; else if(val<randomNumber) result.textContent='Quá thấp'; else result.textContent='Đúng sau '+count+' lần đoán'; }