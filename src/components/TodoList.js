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
import { useMemo } from "react";
// DELETE DIALOG IMPORTS
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { useToast } from "../context/ToastContext";

export default function TodoList() {
  // CONTEXT
  const { todos, setTodos } = useContext(TodosContext);
  const { showHideToast } = useToast();

  // ======== CONTEXT ========

  // STATE
  const [dialogTodo, setDialogTodo] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [titleInput, setTitleInput] = useState("");
  const [displayedTodosType, setDisplayedTodosType] = useState("all");
  // ======== STATE ========

  // Filteration Arrays
  const completedTodos = useMemo(() => {
    return todos.filter((t) => {
      console.log("calliing completed todos");
      return t.isCompleted;
    });
  }, [todos]);

  const notCompletedTodos = useMemo(() => {
    return todos.filter((t) => {
      console.log("calliing not-completed todos");
      return !t.isCompleted;
    });
  }, [todos]);

  let todosToBeRendered = todos;

  if (displayedTodosType === "completed") {
    todosToBeRendered = completedTodos;
  } else if (displayedTodosType === "non-completed") {
    todosToBeRendered = notCompletedTodos;
  } else {
    todosToBeRendered = todos;
  }

  //  USE EFFECT TO GET TODOS FROM LOCAL STORAGE
  useEffect(() => {
    const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    setTodos(storageTodos);
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    showHideToast("تمت إضافة المهمة بنجاح!");
  }

  function changeDisplayType(e) {
    setDisplayedTodosType(e.target.value);
  }

  function openDeleteDialog(todo) {
    setDialogTodo(todo);
    setShowDeleteDialog(true);
  }

  function openUpdateDialog(todo) {
    setDialogTodo(todo);
    setShowUpdateDialog(true);
  }
  function handleDeleteDialogClose() {
    setShowDeleteDialog(false);
  }

  function handleDeleteConfirm() {
    const updatedhandleDeleteConfirm = todos.filter(
      (t) => t.id !== dialogTodo.id
    );
    setTodos(updatedhandleDeleteConfirm);
    handleDeleteDialogClose();
    localStorage.setItem("todos", JSON.stringify(updatedhandleDeleteConfirm));
    setShowDeleteDialog(false);
    showHideToast("تم حذف المهمة بنجاح!");
  }

  function handleUpdateClose() {
    setShowUpdateDialog(false);
  }

  function handleUpdateConfirm() {
    const updatedhandleUpdateConfirm = todos.map((t) => {
      if (t.id === dialogTodo.id) {
        return {
          ...t,
          title: dialogTodo.title,
          description: dialogTodo.description,
        };
      } else return t;
    });

    setTodos(updatedhandleUpdateConfirm);
    setShowUpdateDialog(false);
    localStorage.setItem("todos", JSON.stringify(updatedhandleUpdateConfirm));
    showHideToast("تم تعديل حالة المهمة بنجاح!");
  }

  const todo = todosToBeRendered.map((t) => {
    return (
      <Todo
        key={t.id}
        todo={t}
        showDelete={openDeleteDialog}
        showUpdate={openUpdateDialog}
      />
    );
  });

  return (
    <>
      {/* DELETE DIALOG */}
      <Dialog
        style={{ direction: "rtl" }}
        open={showDeleteDialog}
        onClose={handleDeleteDialogClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          هل أنت متأكد من حذف هذه المهمة؟
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            لا يمكن التراجع عن هذا الإجراء بعد الحذف.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteDialogClose}>إلغاء</Button>
          <Button onClick={handleDeleteConfirm} autoFocus>
            موافق
          </Button>
        </DialogActions>
      </Dialog>
      {/* UPDATE DIALOG */}
      <Dialog
        style={{ direction: "rtl" }}
        open={showUpdateDialog}
        onClose={handleUpdateClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">تعديل المهمة</DialogTitle>
        <DialogContent>
          {dialogTodo && (
            <>
              <TextField
                autoFocus
                required
                margin="dense"
                label="عنوان المهمة"
                fullWidth
                variant="standard"
                value={dialogTodo.title}
                onChange={(e) =>
                  setDialogTodo({ ...dialogTodo, title: e.target.value })
                }
              />

              <TextField
                margin="dense"
                label="التفاصيل"
                fullWidth
                variant="standard"
                value={dialogTodo.description}
                onChange={(e) =>
                  setDialogTodo({ ...dialogTodo, description: e.target.value })
                }
              />
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateClose}>إلغاء</Button>
          <Button onClick={handleUpdateConfirm} autoFocus>
            تعديل
          </Button>
        </DialogActions>
      </Dialog>
      <Container maxWidth="sm">
        <Card
          sx={{ minWidth: 275 }}
          style={{
            maxHeight: "80vh",
            overflow: "scroll",
          }}
        >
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
            {todo}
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
