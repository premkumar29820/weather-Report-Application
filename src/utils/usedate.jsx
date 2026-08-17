import { useEffect, useState } from "react";



export const useDate = () => {
    const locale = navigator.language;

    const [today, setDate] = useState(new Date());
     

    useEffect(() => {
        const timer = setInterval(() => {
            setDate(new Date());
        }, 60 * 1000);

        return () => {
            clearInterval(timer);
        };
    }, []);

    const day = today.toLocaleDateString(locale, {
        weekday: "long"
    });

    const date = `${day}, ${today.getDate()}, ${today.toLocaleDateString(locale, {
        month: "long"
    })}`;

    const time = today.toLocaleTimeString(locale, {
     
        hour: "numeric",
        minute: "numeric",
        hour12: true
    });

    return {
        date,
        time
    };
};