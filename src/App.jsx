import { useState } from 'react'
import search from './Assets/images/search.svg'
import { useStateContext } from './context/weathercontext.jsx'
import WeatherCard from './Components/weather.jsx'
import BackgroundLayout from './Components/background.jsx'
import logo from "./Assets/images/weathercock.png"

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
        <div className="relative w-full min-h-screen px-4 sm:px-8  text-white overflow-hidden">

            {/* ambient beacon glow, sits behind everything */}
            <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-amber-400/10 blur-3xl" />

            <nav className="relative z-10 w-full py-6 flex flex-wrap justify-between items-center gap-4 mb-10 border-b border-white/10">
                <h1 className="flex items-center gap-2 font-bold text-3xl sm:text-4xl tracking-tight">
                    <img src={logo} alt="weather_icon" className="w-10 h-10 sm:w-12 sm:h-12" />
                    <span>
                        Weather<span className="text-amber-400">.</span>
                    </span>
                </h1>
            </nav>

            <header className="relative z-10 flex flex-col items-center text-center gap-3 mb-8">
                <span className="text-[11px] uppercase tracking-[0.3em] text-amber-400/80 font-medium">
                    Scan the skies
                </span>
                <p className="max-w-md text-sm sm:text-base text-slate-300">
                    Check the current weather conditions for any city around the world.
                </p>
            </header>

            <div className="relative z-10 flex justify-center">
                <div className="w-full sm:w-[50%] flex items-center gap-3 rounded-full px-5 py-3.5
                                bg-white/95 backdrop-blur shadow-[0_8px_30px_rgba(0,0,0,0.3)]
                                ring-1 ring-white/20 focus-within:ring-2 focus-within:ring-amber-400
                                transition-shadow">
                    <img src={search} alt="search" className="w-5 h-5 opacity-50 shrink-0" />
                    <input
                        type="text"
                        placeholder="Search city"
                        className="w-full bg-transparent text-slate-900 text-sm outline-none placeholder:text-slate-400"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyUp={(e) => {
                            if (e.key === "Enter") submitCity();
                        }}
                    />
                    <button
                        onClick={submitCity}
                        className="shrink-0 rounded-full bg-amber-400 hover:bg-amber-300 active:scale-95
                                   text-[#0B1E3D] text-xs font-semibold uppercase tracking-wide
                                   px-4 py-2 transition-all"
                    >
                        Search
                    </button>
                </div>
            </div>

            <BackgroundLayout />

            <main className="relative z-10 w-full flex flex-wrap gap-8 py-10 px-[6%] items-center justify-center mt-10 ">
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
                        <p
                            className="text-center bg-red-500/15 border border-dashed border-red-400/50
                                       text-white px-6 py-5 rounded-2xl text-lg sm:text-xl backdrop-blur-sm"
                            role="alert"
                        >
                            {error}
                        </p>
                    </div>
                )}
            </main>
        </div>
    )
}

export default App