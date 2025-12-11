import * as React from "react";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Todo from "./Todo";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
// OTRHERS IMPORTS
import { v4 as uuidv4 } from "uuid";
import { TodosContext } from "../context/TodosContext";
import { useState, useContext, useEffect } from "react";

export default function TodoList() {
  // CONTEXT
  const { todos, setTodos } = useContext(TodosContext);
  // ======== CONTEXT ========

  // STATE
  const [titleInput, setTitleInput] = useState("");
  const [displayedTodosType, setDisplayedTodosType] = useState("all");
  // ======== STATE ========

  const completedTodos = todos.filter((t) => {
    return t.isCompleted;
  });
  // ====

  const notCompletedTodos = todos.filter((t) => {
    return !t.isCompleted;
  });

  let todosToBeRendered = todos;

  if (displayedTodosType === "completed") {
    todosToBeRendered = completedTodos;
  } else if (displayedTodosType === "non-completed") {
    todosToBeRendered = notCompletedTodos;
  } else {
    todosToBeRendered = todos;
  }

  const todo = todosToBeRendered.map((t) => {
    return <Todo key={t.id} todo={t} />;
  });

  //  USE EFFECT TO GET TODOS FROM LOCAL STORAGE
  useEffect(() => {
    const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    setTodos(storageTodos);
  }, []);
  // ======== USE EFFECT TO GET TODOS FROM LOCAL STORAGE ========

  // HANDLE FUNCTIONS
  function handleAddTodo() {
    const newTodo = {
      id: uuidv4(),
      title: titleInput,
      description: "",
      isCompleted: false,
    };

    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setTitleInput("");
  }

  function changeDisplayType(e) {
    setDisplayedTodosType(e.target.value);
  }

  return (
    <>
      <Container maxWidth="sm">
        <Card sx={{ minWidth: 275 }}
        style={{
          maxHeight:"80vh",
          overflow:"scroll"
        }}>
          <CardContent>
            <Typography variant="h2" style={{ fontWeight: "bold" }}>
              مهامي
            </Typography>
            <Divider />
            {/* FILTER BUTTONS */}
            <ToggleButtonGroup
              style={{ direction: "ltr", marginTop: "30px" }}
              color="primary"
              value={displayedTodosType}
              exclusive
              onChange={changeDisplayType}
              aria-label="Platform"
            >
              <ToggleButton className="toggleBtn" value="non-completed">
                غير منجز
              </ToggleButton>
              <ToggleButton className="toggleBtn" value="completed">
                منجز
              </ToggleButton>
              <ToggleButton className="toggleBtn" value="all">
                الكل
              </ToggleButton>
            </ToggleButtonGroup>
            {/* ##### FILTER BUTTONS ####*/}

            {/* ALL TODOS */}
            {todo }
            {/* ##### ALL TODOS ####*/}

            {/* INPUT + ADD BUTTON  */}
            <Grid container spacing={1} style={{ marginTop: "20px" }}>
              <Grid
                size={8}
                display="flex"
                justifyContent="space-around"
                alignItems="center"
              >
                <TextField
                  style={{ width: "100%" }}
                  id="outlined-basic"
                  label="عنوان المهمة"
                  variant="outlined"
                  value={titleInput}
                  onChange={(e) => {
                    setTitleInput(e.target.value);
                  }}
                />
              </Grid>
              <Grid
                size={4}
                display="flex"
                justifyContent="space-around"
                alignItems="center"
              >
                <Button
                  style={{ width: "100%", height: "100%" }}
                  variant="contained"
                  onClick={() => {
                    handleAddTodo();
                  }}
                  disabled={titleInput.trim() === ""}
                >
                  اضافة
                </Button>
              </Grid>
            </Grid>
            {/* ##### INPUT + ADD BUTTON ####*/}
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
