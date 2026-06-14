let addBtn = document.querySelector("#addNote");
addBtn.addEventListener("click", () => {
    let note = document.querySelector("#note")


    let mainDiv = document.querySelector(".container")
    mainDiv.innerHTML += `<div class="card" style="width: 18rem;">
  <div class="card-body">
    <h5 class="card-title">${note.value}</h5>
    <a href="#" class="btn btn-primary" id="edit" onclick = "edit(event)">Edit</a>
    <a href="#" class="btn btn-danger" id="dlt" onclick = "deleteNote(event)">Delete</a>
  </div>
</div>`
})

// edit functionality

const edit = (event) => {
    let updateNote = prompt("Edit your Note", note.value);
   event.target.parentNode.parentNode.firstChild.nextSibling.innerHTML = updateNote;

   note.value = "";
}

const deleteNote = (event) => {
    event.target.parentNode.parentNode.remove();
}