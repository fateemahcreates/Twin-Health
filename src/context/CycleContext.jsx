import { createContext, useContext, useState } from "react";
import { getCyclePhase } from "../core/cycleEngine";

const CycleContext = createContext();

export function CycleProvider({ children }) {
  const [cycleDay, setCycleDay] = useState(1);

  const phase = getCyclePhase(cycleDay);

  return (
    <CycleContext.Provider
      value={{
        cycleDay,
        setCycleDay,
        phase,
      }}
    >
      {children}
    </CycleContext.Provider>
  );
}

export const useCycle = () => useContext(CycleContext);