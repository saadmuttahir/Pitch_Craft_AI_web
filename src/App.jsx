import { useState } from "react";
import AppRouter from "./Config/AppRouter";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify"; // ✅ import ToastContainer
import "react-toastify/dist/ReactToastify.css"; // ✅ import CSS

function App() {
  return (
    <BrowserRouter>
      <AppRouter />
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark" // optional: dark theme for your app
      />
    </BrowserRouter>
  );
}

export default App;
