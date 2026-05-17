const fNameSpan = document.querySelector("#fName");
const lNameSpan = document.querySelector("#lName");
const ageSpan = document.querySelector("#age");
const skillsList = document.querySelector("#skills");


//const person = {

//    fName: "Marten",
//    lName: "Aolaid",
//    age: 26,
//    skills: ["HTML/CSS", "JavaScript", "Git"]
//}

window.onload = () => {

    fetch("person.json")
    .then(response => response.json())
    .then(data => {

        console.log(data);

        fNameSpan.textContent = data.fName;
        lNameSpan.textContent = data.lName;
        ageSpan.textContent = data.age;

        for( let i = 0; i < data.skills.length; i++) {

            let li = document.createElement("li");
            li.innerHTML = data.skills[i];

            skillsList.appendChild(li);


        }
    })


    // fNameSpan.textContent = person.fName;
    // lNameSpan.textContent = person.lName;
    // ageSpan.textContent = person.age;

    // for( let i = 0; i < person.skills.length; i++) {

    //     let li = document.createElement("li");
    //     li.innerHTML = person.skills[i];

    //     skillsList.appendChild(li);


    // }

}



//console.log(person.fName);

