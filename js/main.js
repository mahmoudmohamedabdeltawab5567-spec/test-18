let dayName = document.getElementById("today_date_day_name");
let dayNumber = document.getElementById("today_date_day_nubmber");
let dayMounth = document.getElementById("today_date_day_month");
let todayLocation = document.getElementById("today_location"); 
let todayTemp = document.getElementById("today_temp"); 
let todayConditionImg = document.getElementById("today_condition_img"); 
let todayConditionText = document.getElementById("today_condition_text"); 
let humidity = document.getElementById("humidity");
let wind = document.getElementById("wind");
let wind_dir = document.getElementById("wind_dir");

let nextDay = document.getElementsByClassName("next_day_name")
let nexMaxTemp = document.getElementsByClassName("next_max_temp")
let nextMinTemp = document.getElementsByClassName("next_min_temp")
let nextConditionImage = document.getElementsByClassName("next_condition_img")
let nextConditionText = document.getElementsByClassName("next_condition_text")


let searchInput = document.getElementById("searchInput");

//date

// let date = new Date();
// console.log(date.getDate());
// console.log(date.toLocaleDateString("en-Us",{weekday: "long"}));
// console.log(date.toLocaleDateString("en-Us",{month: "long"}));




async function getWeatherData(cityName){
    let res = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=71dbd040c45b418aa92175158231802&q=${cityName}&days=3`)
    let data = await res.json();
    return data;
}





// function display data
function displayTodayData(data){
    
    let todayDate = new Date()
    dayName.innerHTML = todayDate.toLocaleDateString("en-Us",{weekday: "long"});
    dayNumber.innerHTML = todayDate.getDate();
    dayMounth.innerHTML = todayDate.toLocaleDateString("en-Us",{month: "long"});
    todayLocation.innerHTML = data.location.name;
    todayTemp.innerHTML = data.current.temp_c;
    todayConditionImg.setAttribute("src", "https:" + data.current.condition.icon);

    todayConditionText.innerHTML = data.current.condition.text;
    humidity.innerHTML = data.current.humidity + "%";
    wind.innerHTML = data.current.wind_kph + "km/h";
    wind_dir.innerHTML = data.current.wind_dir;
    
}


// function next day 

function displayNextdata(data){

    let forcastData = data.forecast.forecastday;

    for(let i = 0 ; i < 2 ; i++){

        let nextDate = new Date(forcastData[i+1].date)
        // console.log(nextDate);
        nextDay[i].innerHTML = nextDate.toLocaleDateString("en-Us",{weekday: "long"})
        nexMaxTemp[i].innerHTML = forcastData[i+1].day.maxtemp_c;
        nextMinTemp[i].innerHTML = forcastData[i+1].day.mintemp_c;
        nextConditionImage[i].setAttribute("src", "https:" + forcastData[i+1].day.condition.icon);
        nextConditionText[i].innerHTML = forcastData[i+1].day.condition.text
    }

}

// function all app

async function startApp(city = "cairo"){
    let weatherData = await getWeatherData(city);
    if(!weatherData.error){
        displayTodayData(weatherData);
        displayNextdata(weatherData);
    }
}
startApp()


searchInput.addEventListener("input" , function(){

    startApp(searchInput.value);
    

})





//*********************************************************************************** */










// var weatherList = [];
// getWeather('london');
// async function getWeather(weather) {
//     var res = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=71dbd040c45b418aa92175158231802&q=${weather}&days=3`);

//     //https://api.weatherapi.com/v1/forecast.json?key=71dbd040c45b418aa92175158231802&q=london&days=3


//     var data = await res.json();

//     weatherList = data;


//   displayData();


// }

// function displayData(){
//     var cartona = "";

//     for(var i = 0 ; i < weatherList.length ; i++){
//          cartona += `
    
    
    
    
    
//     `
//     }



// document.getElementById("rowData").innerHTML = cartona;
// }












// https://api.weatherapi.com/v1/search.json?key=475eb30bcd8e41089f4103253253010&q=${weather}

