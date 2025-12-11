import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";

// ICONS
import CheckIcon from "@mui/icons-material/CheckRounded";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

import { useContext, useState } from "react";
import { TodosContext } from "../context/TodosContext";

// DELETE DIALOG IMPORTS
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { Button, TextField } from "@mui/material";
// ########################### DELETE DIALOG IMPORTS  ###########################

export default function Todo({ todo }) {
  // STATE 
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [updatedTodo, setUpdatedTodo] = useState({title:"", description:""});
  // ========== STATE ===========
  // CONTEXT
  const { todos, setTodos } = useContext(TodosContext);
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
  }
  function handleDeleteClick() {
    setShowDeleteDialog(true);
  }
  function handleUpdateClick() {
    setUpdatedTodo({ title: todo.title, description: todo.description });
    setShowUpdateDialog(true);
  }
  function handleDeleteDialogClose() {
    setShowDeleteDialog(false);
  }

  function handleUpdateClose() {
    setShowUpdateDialog(false);
  }

  function handleDeleteConfirm() {
    const updatedhandleDeleteConfirm = todos.filter((t) => t.id !== todo.id);
    setTodos(updatedhandleDeleteConfirm);
    handleDeleteDialogClose();
    localStorage.setItem("todos", JSON.stringify(updatedhandleDeleteConfirm));
  }
  function handleUpdateConfirm() {
   const updatedhandleUpdateConfirm = todos.map((t) => {
    if(t.id === todo.id ){
      return {...t, title: updatedTodo.title , description: updatedTodo.description}
    }else return t
   })

   setTodos(updatedhandleUpdateConfirm)
   setShowUpdateDialog(false)
   localStorage.setItem("todos", JSON.stringify(updatedhandleUpdateConfirm));
  }

  // ======== HANDLE FUNCTIONS ========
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
      {/* ########## DELETE DIALOG ############ */}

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
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="text"
            label="عنوان المهمة"
            type="text"
            fullWidth
            variant="standard"
            value={updatedTodo.title}
            onChange={(e) => setUpdatedTodo({...updatedTodo, title: e.target.value})}
          />
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="text"
            label="التفاصيل "
            type="text"
            fullWidth
            variant="standard"
             value={updatedTodo.description}
            onChange={(e) => setUpdatedTodo({...updatedTodo, description: e.target.value})}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateClose}>إلغاء</Button>
          <Button onClick={handleUpdateConfirm} autoFocus>
            تعديل
          </Button>
        </DialogActions>
      </Dialog>
      {/* ########## UPDATE DIALOG ############ */}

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
                sx={{ textAlign: "right", fontWeight: "normal" , textDecoration: todo.isCompleted ? "line-through" : "none"}}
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
              onClick={() =>{
                handleUpdateClick()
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
      {/* ########## CARD ############ */}
    </>
  );
}
