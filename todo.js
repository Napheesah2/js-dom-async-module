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
    // gets the input element with the id add
    let add = document.getElementById("add");
    //gets the submit button with the id submit
    const submit = document.getElementById("submit");

    // adds an event listener to the submit button with the handler click that evokes a function named newList
    submit.addEventListener("click", newList);
    // defines the function newList that takes an event as a parameter
    function newList(event) {
        // Prevent form submission which is the default action of the submit input
        event.preventDefault(); 
        // gets the unordered list with the id list and assigns it to the constant ul
        const ul = document.getElementById("list");
        //gets the value of the input element with the id add, trims it to remove any leading or trailing whitespace, and assigns it to the constant inputValue
        const inputValue = add.value.trim();
        //checks if the inputValue is not empty
        // If inputValue is not empty, create a new list item and append it to the unordered list
        if (inputValue) {
            const li = document.createElement("li");
            // Sets the text content of the new list item to the input value which is the value entered by the user
            li.textContent = inputValue;
            // Appends the new list item to the unordered list
            ul.appendChild(li);
            add.value = ""; // Clear input after adding
        }
    }

