function currentDateTime(){
    let dateTime = new Date();

    let date = dateTime.toLocaleDateString();
    let time = dateTime.toLocaleTimeString();
     document.getElementById('para').innerHTML=`Date: ${date} &nbsp &nbsp Time : ${time}`;
     console.log(time)
}

currentDateTime();

setInterval(currentDateTime,1000);

              

let count = localStorage.getItem("visitors");

if (count === null) {
    count = 0;
}

count++;

localStorage.setItem("visitors", count);

document.getElementById("visitorCount").innerText = count;

