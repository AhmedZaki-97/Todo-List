import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";

// ICONS
import CheckIcon from "@mui/icons-material/CheckRounded";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

import { useContext } from "react";
import { TodosContext } from "../context/TodosContext";
import {  useToast } from "../context/ToastContext";



export default function Todo({ todo, showDelete, showUpdate }) {
  // STATE


  // const [updatedTodo, setUpdatedTodo] = useState({
  //   title: "",
  //   description: "",
  // });
  // ========== STATE ===========
  // CONTEXT
  const { todos, setTodos } = useContext(TodosContext);
  const {showHideToast} = useToast();
  // ======== CONTEXT ========

  // HANDLE FUNCTIONS
  function handleClickCheck() {
    const updatedHandleClickCheck = todos.map((t) => {
      if (t.id === todo.id) {
        return { ...t, isCompleted: !t.isCompleted };
      }
      return t;
    });
    setTodos(updatedHandleClickCheck);
    localStorage.setItem("todos", JSON.stringify(updatedHandleClickCheck));
    showHideToast("تم تغيير حالة المهمة بنجاح!");
  }
  function handleDeleteClick() {
    showDelete(todo);
  }
  function handleUpdateClick() {
    showUpdate(todo);
  }

 

  // ======== HANDLE FUNCTIONS ========
  return (
    <>
      {/* CARD */}
      <Card
        className="todoCard"
        sx={{
          minWidth: 275,
          backgroundColor: "#283593",
          color: "white",
          marginTop: 2,
        }}
      >
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid size={8}>
              <Typography
                variant="h5"
                sx={{
                  textAlign: "right",
                  fontWeight: "normal",
                  textDecoration: todo.isCompleted ? "line-through" : "none",
                }}
              >
                {todo.title}
              </Typography>
              <Typography
                variant="h6"
                sx={{ textAlign: "right", fontWeight: "light" }}
              >
                {todo.description}
              </Typography>
            </Grid>
            <Grid
              size={4}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              {/* Check icon button */}
              <IconButton
                onClick={() => {
                  handleClickCheck();
                }}
                className="iconButton"
                aria-label="checkItem"
                style={{
                  color: todo.isCompleted ? "white" : "#8bc34a",
                  backgroundColor: todo.isCompleted ? "#8bc34a" : "white",
                  border: "solid #8bc34a 3px",
                }}
              >
                <CheckIcon />
              </IconButton>
              {/*### Check icon button ###*/}

              {/* Check edit button */}
              <IconButton
                onClick={() => {
                  handleUpdateClick();
                }}
                className="iconButton"
                aria-label="edit"
                style={{
                  color: "#1769aa",
                  backgroundColor: "white",
                  border: "solid #1769aa 3px",
                }}
              >
                <ModeEditOutlineOutlinedIcon />
              </IconButton>
              {/*### Check edit button ###*/}

              {/* Check delete button */}
              <IconButton
                className="iconButton"
                aria-label="delete"
                style={{
                  color: "#b23c17",
                  backgroundColor: "white",
                  border: "solid #b23c17 3px",
                }}
                onClick={handleDeleteClick}
              >
                <DeleteOutlineOutlinedIcon />
              </IconButton>
              {/*### Check delete button ###*/}
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
