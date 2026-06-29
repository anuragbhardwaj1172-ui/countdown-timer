function startInterval(){
const startDate = new Date(document.getElementById("startDate").value).getTime();
const endDate = new Date(document.getElementById("endDate").value).getTime();

let x = setInterval(function updateTimer(){
    const now= new Date().getTime();

    const distanceCovered = now - startDate;
    const distanceRemaining = endDate - now;

    const days= Math.floor(distanceRemaining/(24*60*60*1000))
    const hrs= Math.floor(distanceRemaining%(24*60*60*1000)/(60*60*1000))
    const mins= Math.floor(distanceRemaining%(60*60*1000)/(60*1000))
    const secs= Math.floor(distanceRemaining%(60*1000)/(1000))

    document.getElementById("days").innerHTML= days;
    document.getElementById("hours").innerHTML= hrs;
    document.getElementById("minutes").innerHTML= mins;
    document.getElementById("seconds").innerHTML= secs;


    // making progress bar

    const totalDistance = endDate - startDate
    const percentageDistance = distanceCovered/totalDistance * 100;
     
    document.getElementById('progress-bar').style.width= percentageDistance +"%";

    if(distanceRemaining<0){
        clearInterval(x);
        document.getElementById('countdown').innerHTML="EXPIRED"
        document.getElementById('progress-bar').style.width='100%'
    }
},1000)
}

