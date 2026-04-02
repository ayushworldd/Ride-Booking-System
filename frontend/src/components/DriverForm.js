import React, { useState } from "react";
import axios from "axios";

export default function DriverForm() {
    const [name, setName] = useState("");

    const addDriver = async () => {
        await axios.post("http://localhost:8080/driver/add", {
            name,
            vehicle: "Car"
        });
        alert("Driver Added");
    };

    return (
        <div>
            <h3>Add Driver</h3>
            <input onChange={e => setName(e.target.value)} placeholder="Driver Name"/>
            <button onClick={addDriver}>Add</button>
        </div>
    );
}