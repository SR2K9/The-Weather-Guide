import express from 'express';
import axios from 'axios';

const app = express();
const port = 3000;

app.use(express.static("public"));
app.set("view engine", "ejs");


const API_URL = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY = "6a3debf9e832ab20b822666528da10b0";

app.get("/", (req, res) => {
    res.render("home.ejs", { weather: null, error: null });
});

app.get ('/weather', async (req, res) => {
    const location = req.query.location;

    if(!location) {
        return res.render ('home.ejs', { weather: null,
            error: "City is required."
         });
    }
    try {
        const response = await axios.get(API_URL, {
            params: {
                q: location,
                units: "metric",
                appid: API_KEY,
              
            }
        });
        const data = response.data;
        res.render ('home.ejs', { 
            weather: {
                name: data.name,
                temp: data.main.temp,
                desc: data.weather[0].description,
                icon: data.weather[0].icon
            },
            error: null
        });
        console.log(data);
    } catch (error) {
        console.error("Error fetching weather data:", error);
        res.render ('home.ejs', { weather: null,
        error: "Error, please try again."
        });
    }
});

app.listen(port, () => {
    console.log(`Server is running on ${port}`);
});



