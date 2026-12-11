import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { AnniversaryScreen } from "./components/AnniversaryScreen";
import { CountdownScreen } from "./components/CountdownScreen";
import { EndScreen } from "./components/EndScreen";
import { LilyBorders } from "./components/LilyBorders";
import { UsMomentsScreen } from "./components/UsMomentsScreen";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { WhatsNextScreen } from "./components/WhatsNextScreen";

type Screen =
  | "welcome"
  | "anniversary"
  | "countdown"
  | "moments"
  | "whats-next"
  | "end";

export default function App() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [devUnlocked, setDevUnlocked] = useState(false);
  const pressedKeysRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      pressedKeysRef.current.add(key);

      if (
        pressedKeysRef.current.has("m") &&
        pressedKeysRef.current.has("tab")
      ) {
        e.preventDefault();
        setDevUnlocked(true);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      pressedKeysRef.current.delete(e.key.toLowerCase());
    };

    const handleBlur = () => {
      pressedKeysRef.current.clear();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-dvh w-full overflow-x-hidden">
        <LilyBorders screen={screen} />

        <AnimatePresence mode="wait">
          {screen === "welcome" && (
            <WelcomeScreen
              key="welcome"
              devUnlocked={devUnlocked}
              onContinue={() => setScreen("anniversary")}
            />
          )}
          {screen === "anniversary" && (
            <AnniversaryScreen
              key="anniversary"
              onHome={() => setScreen("welcome")}
              onNext={() => setScreen("countdown")}
            />
          )}
          {screen === "countdown" && (
            <CountdownScreen
              key="countdown"
              onBack={() => setScreen("anniversary")}
              onHome={() => setScreen("welcome")}
              onNext={() => setScreen("moments")}
            />
          )}
          {screen === "moments" && (
            <UsMomentsScreen
              key="moments"
              onBack={() => setScreen("countdown")}
              onHome={() => setScreen("welcome")}
              onNext={() => setScreen("whats-next")}
            />
          )}
          {screen === "whats-next" && (
            <WhatsNextScreen
              key="whats-next"
              onHome={() => setScreen("welcome")}
              onEnd={() => setScreen("end")}
            />
          )}
          {screen === "end" && (
            <EndScreen
              key="end"
              onHome={() => setScreen("welcome")}
            />
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}
