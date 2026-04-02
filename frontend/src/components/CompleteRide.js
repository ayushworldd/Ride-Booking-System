import React, { useState } from "react";
import axios from "axios";

export default function CompleteRide() {
    const [id, setId] = useState("");

    const complete = async () => {
        await axios.put(`http://localhost:8080/ride/complete/${id}`);
        alert("Ride Completed");
    };

    return (
        <div>
            <h3>Complete Ride</h3>
            <input onChange={e => setId(e.target.value)} placeholder="Ride ID"/>
            <button onClick={complete}>Complete</button>
        </div>
    );
}