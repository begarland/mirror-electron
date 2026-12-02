import { createContext } from "react";
import DigitalClock from "./components/DigitalClock";
import GreetingMessage from "./components/GreetingMessage";
import ScreenSaver from "./components/ScreenSaver";
import CurrentWeather from "./components/CurrentWeather";
import TodayIs from "./components/TodayIs";
import { useMessages } from "./hooks/useMessages";
import { CharlieStats, CharlieTrain } from "./components/CharlieProgress";

export const ThemeContext = createContext({
  primaryColor: "bg-green-600",
});

function App() {
  const { messages } = useMessages();

  return (
    <ThemeContext.Provider value={{ primaryColor: "bg-green-600" }}>
      <ScreenSaver>
        <div className="bg-black h-screen w-screen flex justify-start items-start relative overflow-hidden">
          <div className="w-full flex flex-col h-screen">
            <div className="h-5/6 w-full flex justify-center items-start mt-24">
              {messages.map((msg) => (
                <h2
                  key={msg.message}
                  className={`text-7xl font-textbook text-center px-12 ${msg.special ? "rainbow-text-animated" : "text-white"}`}
                >
                  {msg.message}
                </h2>
              ))}
            </div>

            <div className="h-1/6 w-full flex justify-center items-end mb-32">
              <h1 className="text-7xl text-white font-dailycroquete">
                <GreetingMessage />
              </h1>
            </div>
          </div>
          {/* stops above Charlie's train strip (h-28) so nothing slides under it */}
          <div className="w-1/3 flex justify-end h-[calc(100vh-7.5rem)]">
            <div className="flex flex-col h-full min-h-0">
              <TodayIs />
              <div className="flex flex-col justify-center border-y-4 p-4 border-t-[#d72638] border-b-[#f46036] ">
                <DigitalClock />
              </div>
              <div className="flex flex-col justify-start"></div>
              <CurrentWeather />
              <CharlieStats />
            </div>
          </div>
          <CharlieTrain />
        </div>
      </ScreenSaver>
    </ThemeContext.Provider>
  );
}

export default App;
