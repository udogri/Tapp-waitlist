import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";

import { ChakraProvider } from "@chakra-ui/react";
import { AuthToastProvider } from "./components/UseToast";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ChakraProvider>
      <AuthToastProvider>
        <App />
      </AuthToastProvider>    
      </ChakraProvider>
  </React.StrictMode>
);