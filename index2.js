let username = document.getElementById("username");
let batch = document.getElementById("batch");
let city = document.getElementById("city");
let btn = document.getElementById("btn");
let table = document.getElementById("table");
let delBtn = document.getElementById("delBtn")
let del = document.getElementById("delete")
let btnContainer = document.getElementById("btnContainer");
let update = document.getElementById("update")
let updateBtn = document.getElementById("updateBtn");
let serach = document.getElementById("search");
let pageContainer = document.getElementById("pageContainer");
let currentPage = 1;
let rowsPerPage = 5;

function getDetails(){
    let data = localStorage.getItem("details");
    if(data==null){
        return []
    }else{
        return JSON.parse(data);
    }
}

let details = getDetails()


function teableHeader(){
    let tr = document.createElement("tr");
    table.appendChild(tr);

    let th1 = document.createElement("th");
    th1.textContent = "Name";
    tr.appendChild(th1);

    let th2 = document.createElement("th");
    th2.textContent = "Batch";
    tr.appendChild(th2);

    let th3 = document.createElement("th");
    th3.textContent = "City";
    tr.appendChild(th3);
}

teableHeader();

// for(let i of details){  
//     createAndAppendRow(i.username,i.batch,i.city)
// }

function displayRows(data){
    table.textContent="";
    teableHeader();
    start = (currentPage-1)*rowsPerPage;
    end=start+rowsPerPage;
    let filteredData = data.slice(start,end);
    for(let i of filteredData){
        createAndAppendRow(i.username,i.batch,i.city)
    }

    pageContainer.textContent="";
    for(let i=1;i<=(Math.ceil(data.length/rowsPerPage));i++){
        let button = document.createElement("button");
        button.textContent=i;
        pageContainer.appendChild(button);

        button.onclick=function(){
            currentPage=i;
            displayRows(data);
        }
    }
}
displayRows(details)




function createAndAppendRow(username,batch,city){
    let tr = document.createElement("tr");
    table.appendChild(tr)

    let td1 = document.createElement("td");
    td1.textContent = username;
    tr.appendChild(td1);

    let td2 = document.createElement("td");
    td2.textContent = batch;
    tr.appendChild(td2);

    let td3 = document.createElement("td");
    td3.textContent = city;
    tr.appendChild(td3);
}


btn.onclick=function(){
    
    if(username.value=="" || batch.value=="" || city.value==""){
        alert("Please enter valid inputs");
        return
    }
    for(let i of details){
        if(i.username==username.value){
            alert("User already exits.")
            username.value="";
            batch.value="";
            city.value="";
            return
        }
    }
    // createAndAppendRow(username.value, batch.value,city.value);
    let new_data={
        username:username.value,
        batch:batch.value,
        city:city.value
    }
    details.push(new_data);
    localStorage.setItem("details",JSON.stringify(details))
    currentPage=Math.ceil(details.length/rowsPerPage);
    displayRows(details)
    username.value="";
    batch.value="";
    city.value="";
}

delBtn.onclick=function(){
    if(del.value==""){
        alert("Please Enter valid input");
        return
    }
    let indexValue;
    for(let i=0;i<details.length;i++){
        if(details[i].username==del.value){
            indexValue=i;
            break;
        }
    }
    if(indexValue==undefined){
        alert("User not found");
        del.value="";
        return;
    }
    details.splice(indexValue,1);
    // table.textContent="";
    // teableHeader();
    // for(let i of details){
    //     createAndAppendRow(i.username,i.batch,i.city)
    // }
    del.value="";
    localStorage.setItem("details",JSON.stringify(details));
    
    currentPage = Math.ceil(indexValue/rowsPerPage)
    displayRows(details);
}

let updateCount=0
let indexValue;
updateBtn.onclick=function(){
    if(update.value==""){
        alert("Enter valid input.");
        return;
    }
    if(updateCount==1){
        let new_data={
            username:username.value,
            batch:batch.value,
            city:city.value
        }
        details.splice(indexValue,1,new_data);
        // table.textContent="";
        // teableHeader();
        // for(let o of details){
        //     createAndAppendRow(o.username,o.batch,o.city)
        // }
        localStorage.setItem("details",JSON.stringify(details))
        currentPage=Math.ceil(indexValue/rowsPerPage);
        displayRows(details);
        updateCount=0;
        username.value="";
        batch.value="";
        city.value="";
        update.value="";
        updateBtn.textContent="Update";
        btn.disabled=false;
        return;
    }

    for(let i of details){
        if(i.username==update.value){
            username.value=i.username;
            batch.value=i.batch;
            city.value=i.city;
            updateBtn.textContent="Save"
            indexValue = details.indexOf(i);
            break;
        }
    }
    if(indexValue==undefined){
        alert("User is not found");
        return
    }
    btn.disabled=true;
    updateCount++
}


serach.onkeyup = (event)=>{
    // if(event.key=="Enter"){
        let filteredData=[]
        for(let i of details){
            if(i.batch.includes(event.target.value)){
                filteredData.push(i);
            }
        }
        // table.textContent="";
        // teableHeader();
        // for(let i of filteredData){
        //     createAndAppendRow(i.username,i.batch,i.city);
        // }
        displayRows(filteredData)
    }
// }