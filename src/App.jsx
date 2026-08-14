import { useState } from 'react'
import search from './Assets/images/search.svg'
import { useStateContext } from './context/weathercontext.jsx'
import WeatherCard from './Components/weather.jsx'
import BackgroundLayout from './Components/background.jsx'

function App() {

    const [input, setInput] = useState('')
    const {
        weather,
        thisLocation,
        setPlace,
        error,
    } = useStateContext();
    // console.log(weather)

    const submitCity = () => {
        setPlace(input)
        setInput('')
    }
   

    return (
        <div className="w-full min-h-screen text-white px-4 sm:px-8">
            < nav className="w-full py-4 flex flex-wrap justify-between items-center gap-4 mb-10">
                <h1 className="font-bold text-3xl sm:text-4xl">Weather App</h1>

                <div className="bg-white/90 w-full sm:w-[20rem] rounded-full flex items-center px-4 py-3 gap-2 shadow-lg">
                    <img src={search} alt="search" className="w-5 h-5 opacity-60" />
                    <input
                        type="text"
                        placeholder="Search city"
                        className="w-full bg-transparent text-black text-sm outline-none placeholder:text-gray-500"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyUp={(e) => {
                            if (e.key === "Enter") submitCity();
                        }}
                    />
                </div>
            </nav>

            <BackgroundLayout />

            <main className="w-full flex flex-wrap gap-8 py-10 px-[6%] items-center justify-center mt-35">
                {weather && (
                    <WeatherCard
                        place={thisLocation}
                        temperature={Math.round(weather.main.temp - 273.15)}
                        conditions={weather.weather[0].description}
                        humidity={weather.main.humidity}
                        windSpeed={weather.wind.speed}
                        feelslike={weather.main.feels_like}
                        iconString={weather.weather[0].description}
                        country={weather.sys.country}
                        Pressure={weather.main.pressure}
                    />
                )}

                {error && (
                    <div className="w-full flex justify-center items-center ">
                        <p className="text-center bg-red-500/60 border border-dashed border-white/40 text-white px-4 py-5 rounded-lg text-3xl " role="alert">
                            {error}
                        </p>
                    </div>
                )}
            </main>
        </div>
    )
}

export default App