import "./App.css";
import TodoList from "./components/TodoList";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { TodosContext } from "./context/TodosContext";

import {  ToastProvider } from "./context/ToastContext";


const theme = createTheme({
  typography: {
    fontFamily: ["Alexandria"],
  },
  palette: {
    primary: {
      main: "#dd2c00",
    },
  },
});

const initialTodos = [
  {
    id: uuidv4(),
    title: "المهمة الأولى",
    description: "وصف المهمة الأولى التي يجب القيام بها اليوم",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "المهمة الثانية",
    description: "وصف المهمة الثانية التي يجب القيام بها اليوم",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "المهمة الثالثة",
    description: "وصف المهمة الثالثة التي يجب القيام بها اليوم",
    isCompleted: false,
  },
];

function App() {
    const [todos, setTodos] = useState(initialTodos);




  return (
    <ThemeProvider theme={theme}>
      <ToastProvider>
      <div
        className="App"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          backgroundColor: "#f5f5f5",
          direction: "rtl",
      
        }}
      >
        
        <TodosContext.Provider value={{ todos, setTodos }}>
        <TodoList />
        </TodosContext.Provider>
      </div>
      </ToastProvider >
    </ThemeProvider>
  );
}

export default App;
