import { useState, useEffect } from "react";
import FogIc from "../Assets/images/fog.png"
import SnowIc from "../Assets/images/snow.png"
import StormIc from "../Assets/images/storm.png"
import CloudIc from "../Assets/images/cloudy.png"
import SunIc from "../Assets/images/sun.png"
import RainyIc from "../Assets/images/weather.png"
import WindIc from "../Assets/images/windy.png"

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

    const [icon, setIcon] = useState("null");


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
        <div className="w-[30rem]  sm:w-[30rem] h-[28rem] glassCard ">
            <div className="flex justify-center items-center gap-4 mt-10">
                <img src={icon} alt="weather_icon" className="w-16 h-16" />
                <p className="font-bold text-5xl">{temperature}°C</p>
            </div>

            <p className="text-center text-lg font-medium text-white/90 mb-1">
                📍 {place}, {country}
            </p>

            <p className="text-center text-xl text-white/70  mb-6">
                {conditions}
            </p>


            <div className="w-[70%] mx-auto grid grid-cols-2 gap-4">
                <div className="text-center py-3 rounded-xl bg-blue-800/10 border border-white/20">
                    <p className="text-lg text-white/70">◉ Pressure</p>
                    <p className="font-semibold text-lg mt-1">{Pressure}  hPa</p>
                </div>
                <div className="text-center py-3 rounded-xl bg-blue-800/10 border border-white/20">
                    <p className="text-lg text-white/70">💨 Wind</p>
                    <p className="font-semibold text-lg mt-1">{windSpeed} m/s</p>
                </div>
                <div className="text-center py-3 rounded-xl bg-blue-800/10 border border-white/20">
                    <p className="text-lg text-white/70">💧 Humidity</p>
                    <p className="font-semibold text-lg mt-1">{humidity}%</p>
                </div>
                <div className="text-center py-3 rounded-xl bg-blue-800/10 border border-white/20">
                    <p className="text-lg text-white/70">🌡️Feels like</p>
                    <p className="font-semibold text-lg mt-1">{feelslike}°C</p>
                </div>
            </div>
        </div>
    )
}

export default WeatherCard