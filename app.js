

let input = document.querySelector("input");
let button = document.querySelector('button');
let ol = document.querySelector('ol');
let reset = document.querySelector(".reset");
input.style.height = '40px';
input.style.width = '600px';
button.style.backgroundColor = 'blue';
button.style.height = "40px";
button.style.width = "100px";
reset.style.height = '40px';
reset.style.width = '100px'
reset.style.backgroundColor = 'red';
button.addEventListener("click", function () {
    if (input.value == "") {
        alert("the task cannot be empty ");

    } else {

        console.log(input.value);
        let task = input.value;
        let li = document.createElement('li');
        li.style.fontSize = '40px';
        let delbtn = document.createElement('button');
        delbtn.innerHTML = "<span style='color : white;'>&#10004;</span>";
        delbtn.classList.add('completed');
        delbtn.classList.add("delete");


        li.innerText = task;

        ol.appendChild(li);
        li.appendChild(delbtn);


        input.value = "";
    }

});

reset.addEventListener("click", function () {
    ol.innerText = '';
});

ol.addEventListener("click", function (event) {
    if (event.target.nodeName == "BUTTON") {
        let t = event.target.parentElement;
        t.remove();
    }

});