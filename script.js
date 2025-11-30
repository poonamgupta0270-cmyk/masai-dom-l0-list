// script.js - L0 Basic DOM Manipulation (baby steps)

// 1) select the UL using querySelector
const ul = document.querySelector("#myList");

// 2) select the Add Item button
const addBtn = document.querySelector("#addBtn");

// helper: style an li based on its sequence number (1-based)
function styleListItem(li, seq) {
  if (seq % 2 === 1) { // odd -> bold & blue
    li.style.fontWeight = "700";
    li.style.color = "blue";
    li.style.fontStyle = "normal";
  } else { // even -> italic & red
    li.style.fontStyle = "italic";
    li.style.color = "red";
    li.style.fontWeight = "400";
  }
}

// apply styles to existing items on load
function styleExistingItems() {
  const items = ul.querySelectorAll("li");
  items.forEach((li, index) => {
    const seq = index + 1; // convert 0-based index to 1-based sequence
    styleListItem(li, seq);
  });
}

// call it once when page loads
styleExistingItems();

// handle Add Item button click
addBtn.addEventListener("click", () => {
  // determine new sequence number
  const newSeq = ul.children.length + 1; // children returns only element nodes (li)
  // create new li
  const newLi = document.createElement("li");
  newLi.textContent = "New Item " + newSeq;
  // style based on seq (odd/even)
  styleListItem(newLi, newSeq);
  // append to ul
  ul.appendChild(newLi);
});
