const API_KEY = "cd27b3d40a2dc09219e5915f3d9d59e0"
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather"


export const getWeatherData = async (city, units = "metric") => {

    const url = `${BASE_URL}?q=${city}&units=${units}&appid=${API_KEY}&lang=tr`

    const req = await fetch(url)

    const data = await req.json()


    return data
}


export const getWeatherByCoords = async (lat, lon, units = "metric") => {

    const url = `${BASE_URL}?lat=${lat}&lon=${lon}&units=${units}&appid=${API_KEY}&lang=tr`

    const req = await fetch(url)

    const data = await req.json()

    console.log(data)
    return data
}

export const getFlagUrl = (countryCode) => `https://flagcdn.com/108x81/${countryCode.toLowerCase()}.png`

