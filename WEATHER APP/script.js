const btn = document.getElementById("showWeather");

btn.addEventListener("click", async function () { 
    const country = document.getElementById("country").value;
    const message = document.getElementById("result");
    try {
        const URL = `http://api.weatherapi.com/v1/current.json?key=9f205716380942268bf170527251107&q=${country}&aqi=no`;
        const response = await fetch(URL);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
        message.innerHTML = "";
        const p1 = document.createElement("p");
        p1.innerText = "Location: " + data.location.country + ", " + data.location.name;
        const p2 = document.createElement("p");
        p2.innerText = "Temprature In Celcius: " + data.current.temp_c;
        const p3 = document.createElement("p");
        p3.innerText = "Temprature In Fahrenheit: " + data.current.temp_f;
        const p4 = document.createElement("p");
        p4.innerText = "Humidity: " + data.current.humidity;
        const p5 = document.createElement("p");
        p5.innerText = "Date of current data: " + data.current.last_updated;
        const p = document.createElement("p");
        p.innerText = "Result Not Found!";
        if (response.status === 200) {
            message.appendChild(p1);
            message.appendChild(p2);
            message.appendChild(p3);
            message.appendChild(p4);
            message.appendChild(p5);
        }
       

    } catch (error) {
        console.error("Something went wrong:", error.message);
        message.innerHTML = "";
        const p = document.createElement("p");
        p.innerText = "Result Not Found!";
        message.appendChild(p);
    }
});