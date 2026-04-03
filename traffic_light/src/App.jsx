import React from "react"
import { useState, useEffect } from "react"
import './App.css'

function App() {
    const [light, setLight] = useState("red")

    useEffect(() => {
        let timer;

        if (light === "red") {
            timer = setTimeout(() => {
                setLight("yellow");
            }, 1000)
        } 
        else if (light === "yellow") {
            timer = setTimeout(() => {
                setLight("green");
            }, 1000)
        } 
        else {
            timer = setTimeout(() => {
                setLight("red");
            }, 1000)
        }

        // ✅ CLEANUP FUNCTION
        return () => {
            clearTimeout(timer);
        }

    }, [light])

    return (
        <div className="mainscreen">
            <div className="container">
                <div className={`light red ${light === "red" ? "active" : ""}`}></div>
                <div className={`light yellow ${light === "yellow" ? "active" : ""}`}></div>
                <div className={`light green ${light === "green" ? "active" : ""}`}></div>
            </div>
        </div>
    )
}

export default App;