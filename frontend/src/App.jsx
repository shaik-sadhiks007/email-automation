import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ManualEmail from "./ManualEmail";
import AutoEmail from "./AutoEmail";

const App = () => {

    return (
        <>
        
            <ToastContainer />

            <AutoEmail />

            {/* <ManualEmail/> */}

        </>
    );
};

export default App;
