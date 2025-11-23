const addData = () => {
    let inputDate = document.getElementById("inputDate").value;
    let inputTime = document.getElementById("inputTime").value;
    let inputTodo = document.getElementById("inputTodo").value;
    let option1 = document.getElementById("option1").value;
    let option2 = document.getElementById("option2").value;
    let option3 = document.getElementById("option3").value;
    let option4 = document.getElementById("option4").value;
    let option5 = document.getElementById("option5").value;
    let option6 = document.getElementById("option6").value;
    let option7 = document.getElementById("option7").value;


    if (inputDate === "" || inputTime === "" || inputTodo === "" || option1 === "" || option2 === "" ||
        option3 === "" || option4 === "" || option5 === "" || option6 === "" || option7 === "") {
        alert("masukan data terlebih dahulu!");
    }

    todoList.push({ date: inputDate, time: inputTime, todo: inputTodo, color: option1, color: option2,
         color: option3, color: option4, color: option5, color: option6, color: option7 });
    showList();
    document.getElementById("inputDate").value = ""
    document.getElementById("inputTime").value = ""
    document.getElementById("inputTodo").value = ""
    document.getElementById("option1").value = ""
    document.getElementById("option2").value = ""
    document.getElementById("option3").value = ""
    document.getElementById("option4").value = ""
    document.getElementById("option5").value = ""
    document.getElementById("option6").value = ""
    document.getElementById("option7").value = ""
}
showList()
