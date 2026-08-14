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
    <img src={image} alt="weather_image" className='h-screen w-full fixed left-0 top-0 -z-[10]' />
  )
}

export default BackgroundLayout