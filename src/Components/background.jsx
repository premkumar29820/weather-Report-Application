import React, { useEffect, useState } from 'react'
import { useStateContext } from '../context/weathercontext.jsx'
import Clear from "../Assets/images/Clear.jpg"
import Cloudy from "../Assets/images/Cloudy.jpg"
import Fog from "../Assets/images/fog (1).png"
import Rainy from "../Assets/images/Rainy.jpg"
import Storm from "../Assets/images/Stormy.jpg"
import Snow from "../Assets/images/snow.jpg"


const BackgroundLayout = () => {

    const { weather } = useStateContext();

    const [image, setImage] = useState(Clear);

    useEffect(() => {

        // API data has not arrived yet
        if (!weather) return;

        const description = weather.weather[0].description;

        if (description.toLowerCase().includes("clear")) {
            setImage(Clear);
        }

        else if (description.toLowerCase().includes("cloud")) {
            setImage(Cloudy);
        }

        else if (
            description.toLowerCase().includes("rain") ||
            description.toLowerCase().includes("shower")
        ) {
            setImage(Rainy);
        }

        else if (description.toLowerCase().includes("snow")) {
            setImage(Snow);
        }

        else if (description.toLowerCase().includes("fog")) {
            setImage(Fog);
        }

        else if (
            description.toLowerCase().includes("thunder") ||
            description.toLowerCase().includes("storm")
        ) {
            setImage(Storm);
        }

    }, [weather]);

  return (
    <div className="fixed left-0 top-0 -z-10 h-screen w-full">
      <img
        src={image}
        alt="weather_image"
        className="h-full w-full object-cover"
      />
      {/* scrim so white text stays readable over any photo */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1E3D]/70 via-[#0B1E3D]/40 to-[#0B1E3D]/70" />
    </div>
  )
}

export default BackgroundLayout