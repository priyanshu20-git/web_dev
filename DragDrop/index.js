
const box1 = document.querySelector(".box1");
const box2 = document.querySelector(".box2");

const items = document.getElementsByClassName("item");

let draggedItem = null;

// DRAG START
for (let item of items) {
    item.addEventListener("dragstart", (e) => {
        draggedItem = e.target;
        console.log(draggedItem);
    });
}

// BOX 1 EVENTS
box1.addEventListener("dragover", (e) => {
    e.preventDefault();
});

box1.addEventListener("drop", (e) => {
    e.preventDefault();

    if (draggedItem) {
        box1.append(draggedItem);
        draggedItem = null;
    }
});

// BOX 2 EVENTS
box2.addEventListener("dragover", (e) => {
    e.preventDefault();
});

box2.addEventListener("drop", (e) => {
    e.preventDefault();

    if (draggedItem) {
        box2.append(draggedItem);
        draggedItem = null;
    }
});
