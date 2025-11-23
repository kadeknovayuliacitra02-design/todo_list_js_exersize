/**
 * Color 1 : #607EAA
 * Color 2 : #AC7088
 * Color 3 : #EED180
 * Color 4 : #F37878
 * Color 5 : #90C8AC
 * Color 6 : #D8CCA3
 * Color 7 : #82A284
 */


let todoList = [
    {
        id: 1,
        date: "2022-08-10",
        time: "11:30",
        todo: "Belanja Mingguan",
        color: "#90C8AC"
    },
    {
        id: 2,
        date: "2022-08-10",
        time: "10:30",
        todo: "Memasak makanan",
        color: "#F37878"
    },
    {
        id: 3,
        date: "2022-08-20",
        time: "17:30",
        todo: "Belajar Coding",
        color: "#EED180"
    },
    {
        id: 4,
        date: "2022-08-13",
        time: "14:30",
        todo: "Bersih-bersih rumah",
        color: "#82A284"
    },
    {
        id: 5,
        date: "2022-08-16",
        time: "19:30",
        todo: "Mencuci Baju",
        color: "#607EAA"
    }
];

const showList = (data) => {
    let content = ""
    data.forEach(element => {
        content += ` 
        <div class="col-4" style="background-color:${element.color}">
        <h5>${element.todo}</h5>
        <p>${element.time}</p>
        <h6>${element.date}</h6>
        <a href="#" onclick="deleteList(${element.id})">Hapus</a>
        </div>
        `;
    })
    document.getElementById("list-todo").innerHTML = content;
}

showList(todoList)

const addData = () => {
    let inputDate = document.getElementById("inputDate").value;
    let inputTime = document.getElementById("inputTime").value;
    let inputTodo = document.getElementById("inputTodo").value;
    let option = document.querySelector('input[name="colorOption"]:checked');
    let color = ""
    if (option.value === "color2") {
        color = "#AC7088"
    }else if (option.value === "color3"){
        color = "#EED180"
    }else if (option.value === "color4"){
        color = "#F37878"
    }else if (option.value === "color5"){
        color = "#90C8AC"
    }else if (option.value === "color6"){
        color = "#D8CCA3"
    }else if (option.value === "color7"){
        color = "#82A284"
    }else{
        color = "#607EAA"
    }


if (inputDate === "" || inputTime === "" || inputTodo === "") {
    alert("masukan data terlebih dahulu!");
}

    todoList.push({date: inputDate, time: inputTime, todo: inputTodo, color: color});
    showList(todoList);
    document.getElementById("inputDate").value = ""
    document.getElementById("inputTime").value = ""
    document.getElementById("inputTodo").value = ""
}



function sortAscending () {
    const dataAscending = todoList.sort(function (a,b) {
        const date = new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`)
        return date;
    });
    showList(dataAscending);
}

function sortDescending () {
    const dataDes = todoList.sort(function (a,b) {
        const date = new Date(`${b.date}T${b.time}`) - new Date(`${a.date}T${a.time}`)
        return date;
    });
    console.log(dataDes)
    showList(dataDes);
}

const deleteList = (id) => {
    todoList.forEach((element, index) => {
        if (element.id === id){
             todoList.splice(index, 1);
        }
    })
    showList(todoList);
}

const searchItem = () => {

    let text =document.getElementById("search").value;
    const result = todoList.filter(element => element.todo.toLowerCase().indexOf(text.toLowerCase()) != -1);
    
    showList(result);
}