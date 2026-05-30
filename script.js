function checkAttendance(){

    let attendance =
    document.getElementById(
        "attendance"
    ).value;

    let result =
    document.getElementById(
        "attendanceResult"
    );

    if(attendance >= 75){

        result.innerHTML =
        "✅ Attendance requirement satisfied";

        result.style.color =
        "green";

    }else{

        result.innerHTML =
        "⚠️ Attendance below 75%";

        result.style.color =
        "red";
    }
}

function showCGPA(){

    let cgpa =
    parseFloat(
    document.getElementById(
        "cgpa"
    ).value);

    let result =
    document.getElementById(
        "cgpaResult"
    );

    result.innerHTML =
    "🎯 Current CGPA: " + cgpa;

    if(cgpa >= 8.5){

        result.style.color =
        "green";

    }else if(cgpa >= 7){

        result.style.color =
        "orange";

    }else{

        result.style.color =
        "red";
    }
}

function addTask(){

    let task =
    document.getElementById(
        "taskInput"
    ).value;

    if(task === "") return;

    let li =
    document.createElement("li");

    li.textContent = task;

    document
    .getElementById(
        "taskList"
    )
    .appendChild(li);

    document
    .getElementById(
        "taskInput"
    ).value = "";
}