
let form = document.getElementById("taskForm");

form.addEventListener("submit",(e) =>{
    e.preventDefault();
    let formData = new FormData(form);

    let task = formData.get("task");
    let description = formData.get("description");

    if (task === "" || description === ""){
        alert("Fill all the fields");
    } else{
        let taskDetails ={
            task: task,
            description: description,
        };
        console.log(taskDetails);
        addTaskDetails(taskDetails);
    }
});



// Add task details
// POST=sending the data

let addTaskDetails = async(data) =>{
    try{
        
    await fetch("http://localhost:3000/tasks",{
        method:"POST",
        headers:{
            "content-type":"application/json"
        },
        body: JSON.stringify(data)
    });
    } catch{
        alert("Try Again After sometime");
    }
};