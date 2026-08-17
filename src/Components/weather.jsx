import { useState, useEffect } from "react";
import FogIc from "../Assets/images/fog.png"
import SnowIc from "../Assets/images/snow.png"
import StormIc from "../Assets/images/storm.png"
import CloudIc from "../Assets/images/cloudy.png"
import SunIc from "../Assets/images/sun.png"
import RainyIc from "../Assets/images/weather.png"
import WindIc from "../Assets/images/windy.png"
import { useDate } from "../utils/usedate";

const WeatherCard = ({
    place,
    temperature,
    conditions,
    humidity,
    windSpeed,
    iconString,
    country,
    Pressure,
    feelslike,
}) => {

    const [icon, setIcon] = useState(null);
    const { time } = useDate();

    useEffect(() => {

        if (!iconString) return;

        if (iconString.toLowerCase().includes("cloud")) {
            setIcon(CloudIc);
        }
        else if (iconString.toLowerCase().includes("rain")) {
            setIcon(RainyIc);
        }
        else if (iconString.toLowerCase().includes("clear")) {
            setIcon(SunIc);
        }
        else if (iconString.toLowerCase().includes("thunder")) {
            setIcon(StormIc);
        }
        else if (iconString.toLowerCase().includes("fog")) {
            setIcon(FogIc);
        }
        else if (iconString.toLowerCase().includes("snow")) {
            setIcon(SnowIc);
        }
        else if (iconString.toLowerCase().includes("wind")) {
            setIcon(WindIc);
        }

    }, [iconString]);

    return (
        <div className="w-full max-w-md rounded-3xl bg-white/10 backdrop-blur-xl
                         border border-white/20 shadow-[0_8px_40px_rgba(0,0,0,0.35)]
                         px-6 sm:px-8 py-8">

            {/* Temperature + icon */}
            <div className="flex justify-center items-center gap-4">
                {icon && (
                    <img src={icon} alt="weather_icon" className="w-14 h-14 sm:w-16 sm:h-16" />
                )}
                <p className="font-mono font-bold text-5xl sm:text-6xl tracking-tight text-white">
                    {temperature}°<span className="text-2xl sm:text-3xl align-top text-white/60">C</span>
                </p>
            </div>

            {/* Location */}
            <p className="text-center text-lg font-medium text-white mt-4">
                📍{place},{country}
            </p>
          
             {/* Conditions */}
            <p className=" text-center text-sm uppercase  text-amber-300/90 mt-1 ml-5">
                    {conditions}
            </p>

            {/* Date / time readout */}
            <div className="w-full flex justify-between items-center mt-6 pt-4
                             border-t border-white/10 font-mono text-xs sm:text-sm text-white/60">
                <span>{new Date().toDateString()}</span>
                <span className="text-white/80">{time}</span>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3 mt-6">
                <div className="flex flex-col items-center gap-1 py-3 rounded-2xl
                                 bg-white/5 border border-white/10">
                    <span className="text-xs uppercase tracking-wide text-white/50">◉ Pressure</span>
                    <span className="font-mono font-semibold text-lg text-white">
                        {Pressure} <span className="text-xs text-white/50">hPa</span>
                    </span>
                </div>

                <div className="flex flex-col items-center gap-1 py-3 rounded-2xl
                                 bg-white/5 border border-white/10">
                    <span className="text-xs uppercase tracking-wide text-white/50">💨 Wind</span>
                    <span className="font-mono font-semibold text-lg text-white">
                        {windSpeed} <span className="text-xs text-white/50">m/s</span>
                    </span>
                </div>

                <div className="flex flex-col items-center gap-1 py-3 rounded-2xl
                                 bg-white/5 border border-white/10">
                    <span className="text-xs uppercase tracking-wide text-white/50">💧 Humidity</span>
                    <span className="font-mono font-semibold text-lg text-white">
                        {humidity}<span className="text-xs text-white/50">%</span>
                    </span>
                </div>

                <div className="flex flex-col items-center gap-1 py-3 rounded-2xl
                                 bg-white/5 border border-white/10">
                    <span className="text-xs uppercase tracking-wide text-white/50">🌡️ Feels like</span>
                    <span className="font-mono font-semibold text-lg text-white">
                        {feelslike}°<span className="text-xs text-white/50">C</span>
                    </span>
                </div>
         
            </div>
        </div>
    )
}

export default WeatherCard