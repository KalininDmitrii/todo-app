
import {loadData} from './api/api.js'
import {state} from './state/store.js'
import {render} from './render.js'
import {openModal,closeModal} from './components/modal.js'
import {renderFilters} from './components/filters.js'

const filtersContainer = document.getElementById("filters")
const modal = document.getElementById("modal")
const list = document.getElementById("taskList")

renderFilters(filtersContainer)

async function init() {
    try {
        const data = await loadData();
        state.todos = data.todos;
        state.users = data.users;
        state.loading = false;
        render();
    }   

    catch(e) {
        state.error = e.message;
        document.getElementById("feedback").innerText = "Ошибка загрузки";
    }
}

init()

document.addEventListener("input",(e)=> {
    if(e.target.id==="search"){
        state.search = e.target.value;
        render();
    }
})

document.addEventListener("change",(e)=> {
    if(e.target.id==="status"){
        state.status = e.target.value;
        render();
    }
})

list.addEventListener("click",(e)=> {
    const card = e.target.closest(".card");
    if(!card) return;
        const id = Number(card.dataset.id);
    if(state.selectedId === id){
        closeModal(modal);
        state.selectedId = null;
        return;
    }
    state.selectedId = id;
    const todo = state.todos.find(t=>t.id===id);
    const user = state.users.find(u=>u.id===todo.userId);
    openModal(modal,todo,user);
})

modal.addEventListener("click",(e)=> {
    if(e.target.id==="closeModal" || e.target.classList.contains("modal-overlay")){
        closeModal(modal);
        state.selectedId=null;
    }
})
