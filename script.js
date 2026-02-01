function namazTiming(){
    let userCity = document.getElementById("userCity").value;

    fetch(`https://api.aladhan.com/v1/timingsByCity?city=${userCity}&country=pakistan&method=1`)
    .then(function(res){
        return res.json()
    }).then(function(response){
            console.log(response)
            document.getElementById("fajr").innerHTML = `${response.data.timings.Fajr}`;
            document.getElementById("sunrise").innerHTML = `${response.data.timings.Sunrise}`;
            document.getElementById("dhuhr").innerHTML = `${response.data.timings.Dhuhr}`;
            document.getElementById("asr").innerHTML = `${response.data.timings.Asr}`;
            document.getElementById("maghrib").innerHTML = `${response.data.timings.Maghrib}`;
            document.getElementById("isha").innerHTML = `${response.data.timings.Isha}`;
            document.getElementById("sunset").innerHTML = `${response.data.timings.Sunset}`;
            document.getElementById("imsak").innerHTML = `${response.data.timings.Imsak}`;

            document.getElementById("date").innerHTML = `Date: ${response.data.date.readable}`



    }).catch((error) => {
        console.log("Error", error);
        
    })
            
        


}













//     .then(res => res.json())
//     .then(response => {
//     console.log(response);
//   });