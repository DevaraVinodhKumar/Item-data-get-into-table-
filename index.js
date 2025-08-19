document.querySelector("form").addEventListener("submit",showMeTableData);

function showMeTableData(){
    event.preventDefault();
    let ItemName = document.querySelector("#item").value;
    let Quality = document.querySelector("#qantity").value;
    let Priority = document.querySelector("#select").value; 

    let tr = document.createElement("tr");

    let td1 =document.createElement("td");
    td1.innerText = ItemName;
    let td2 =document.createElement("td");
    td2.innerText = Quality;
    let td3 =document.createElement("td");
    td3.innerText = Priority;

    tr.append(td1,td2,td3);
    document.querySelector("tbody").append(tr);
    document.querySelector("#item").value = "";
    document.querySelector("#qantity").value = "";
}    