import React from "react";
import Body from "./components/body";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <Body />
     <Toaster
  position="top-center"
  reverseOrder={false}
  toastOptions={{
    duration: 3000,
    style: {
      background: "#fff",
      color: "#333",
    },
    success: {
      iconTheme: {
        primary: "#4ade80",
        secondary: "#fff",
      },
    },
  }}
/>
    </>
  );
}

export default App;

