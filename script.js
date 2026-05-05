let students = [
    {
        name: "Aman Bhat",
        age: 20,
        department: "Information Technology",
        percentage: "90%",
        image: "images/Student1.jpg"
    },
    {
        name: "Vansh Raina",
        age: 24,
        department: "Computer Science",
        percentage: "85%",
        image: "images/Student1.jpg"
    },
    {
        name: "Vasu Pandey",
        age: 18,
        department: "Electronics And Telecommunication Engineering",
        percentage: "91%",
        image: "images/Student1.jpg"
    },
    {
        name: "Abhishek Gupte",
        age: 15,
        department: "Computer Science",
        percentage: "75%",
        image: "images/Student1.jpg"
    },
    {
        name: "Ayush Raina",
        age: 34,
        department: "Electronics And Telecommunication Engineering",
        percentage: "81%",
        image: "images/Student1.jpg"
    },
    {
        name: "Vasu Pandey",
        age: 29,
        department: "Information Technology",
        percentage: "98%",
        image: "images/Student1.jpg"
    }
];

function displayStudents() {
    let output = "";

    students.forEach(s => {
        output += `
            <div class="col-md-4 col-sm-6 col-12 mb-3">
                <div class="card">
                    <img src="${s.image}" class="card-img-top">
                    <div class="card-body">
                        <b>Name</b><p> ${s.name} </p>
                        <b>Age</b><p> ${s.age} </p>
                        <b>Department</b><p> ${s.department} </p>
                        <b>Percentage</b><p> ${s.percentage} </p>
                    </div>
                </div>
            </div>
        `;
    });

    document.getElementById("result").innerHTML = output;
}

// Initial Load
displayStudents();