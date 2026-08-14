import { useContext, createContext, useState, useEffect } from "react";
import axios from "axios";

const StateContext = createContext();

export const StateContextProvider = ({ children }) => {
    const [weather, setWeather] = useState("");
    const [place, setPlace] = useState("chennai");
     const [country, setCountry] = useState("");
    const [thisLocation, setLocation] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

   

    const fetchWeather = async () => {
        setLoading(true);

        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${place}&appid=a2b2b8027bb2242f0fc82f9dffb70011 `;

            const response = await axios.get(url);

            setWeather(response.data);
            setLocation(response.data.name);
            setError("");
        } catch (err) {
      setWeather(null);

      if (err.response && err.response.status === 404) {
        setError(`City "${place}" not found. Check the spelling and try again.`);
      } else if (err.response && err.response.status === 401) {
        setError("Invalid or missing API key. Check your .env file.");
      } else {
        setError("Something went wrong while fetching the weather. Please try again.");
      }
    } finally {
      setLoading(false);
    }
    };

    useEffect(() => {
        fetchWeather();
    }, [place]);

    return (
        <StateContext.Provider
            value={{
                weather,
                setPlace,
                thisLocation,
                place,
                error,
                loading,
                country,
            }}
        >
            {children}
        </StateContext.Provider>
    );
};

export const useStateContext = () => useContext(StateContext);