import React from "react";  
import { createContext, useState } from "react";

export const MarksContext = createContext();
export default function MarkProvider({ children }) {
    const [marks, setMarks] = useState([]);
    function addMarks(student) {
        setMarks([...marks, student]);
    }
  return (
    <MarksContext.Provider value={{ marks, addMarks }}>
      {children}
    </MarksContext.Provider>        
    
  )
}