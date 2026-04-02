import React, { useState } from "react";
import axios from "axios";

export default function UserForm() {
    const [name, setName] = useState("");

    const register = async () => {
        await axios.post("http://localhost:8080/user/register", {
            name,
            email: name + "@mail.com",
            password: "1234"
        });
        alert("User Created");
    };

    return (
        <div>
            <h3>User Register</h3>
            <input onChange={e => setName(e.target.value)} placeholder="Name"/>
            <button onClick={register}>Register</button>
        </div>
    );
}