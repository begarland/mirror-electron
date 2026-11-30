import { useEffect, useState } from "react";

// Today's date, re-checked every minute so it rolls over at midnight.
export const useDate = () => {
  const [today, setToday] = useState<Date>(new Date());

  useEffect(() => {
    const id = setInterval(() => setToday(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  return {
    day: today.getDay(),
    date: today.getDate(),
    month: today.getMonth(),
    year: today.getFullYear(),
  };
};
