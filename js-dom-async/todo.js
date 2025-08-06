    // gets the element with the id ul i.e my unordered list and assigns it to the constant list
    const ul = document.getElementById("list");
    //adds an event listener with the handler click that evokes a function named change
    ul.addEventListener("click", change); 
    function change(event){
        // if the target in which the function is executed has the tagname li
        if(event.target.tagName === "LI"){
            //check through the classlists of that target element and check (toggle), if the class ticked is there, remoe it and if not, add it
            event.target.classList.toggle("ticked");        }
       
    }

    let add = document.getElementById("add");
    const submit = document.getElementById("submit");
    // creates a new list item element
    
    submit.addEventListener("click", newList);
    function newList(event) {
        event.preventDefault(); // Prevent form submission if inside a form
        const ul = document.getElementById("list"); // Replace with your actual ul id
        const inputValue = add.value.trim();
        if (inputValue) {
            const li = document.createElement("li");
            li.textContent = inputValue;
            ul.appendChild(li);
            add.value = ""; // Clear input after adding
        }
    }

