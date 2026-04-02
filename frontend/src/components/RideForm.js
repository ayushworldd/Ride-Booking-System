import React, { useState } from "react";
import axios from "axios";

export default function RideForm({ setRide }) {
    const [pickup, setPickup] = useState("");
    const [drop, setDrop] = useState("");

    const bookRide = async () => {
        const res = await axios.post("http://localhost:8080/ride/request", {
            pickup,
            dropLocation: drop,
            userId: 1
        });
        setRide(res.data);
    };

    return (
        <div>
            <h3>Book Ride</h3>
            <input onChange={e => setPickup(e.target.value)} placeholder="Pickup"/>
            <input onChange={e => setDrop(e.target.value)} placeholder="Drop"/>
            <button onClick={bookRide}>Book</button>
        </div>
    );
}