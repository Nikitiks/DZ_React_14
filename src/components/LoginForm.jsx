import { useRef } from "react";
import { useState } from "react";

export default function LoginForm(){
    const [user,setUser] = useState({
        name: "",
        password: "",
    });
    const nameRef = useRef(null);
    const passwordRef = useRef(null);

    const handleSubmit = (e)=>{
        e.preventDefault();

        setUser({
            name: "",
            password: "",
        });

        const name = nameRef.current.value.trim();
        const password = passwordRef.current.value.trim();
        if(!name || !password)
            return;

        const newUser = {
            name,
            password
        };

        setUser(newUser);

        alert(`Submitted: ${name} ${password}`);

        nameRef.current = "";
        passwordRef.current = "";
    };

    return(
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name: </label><input type="text" id="name" ref={nameRef}/>
            <label htmlFor="password">Password: </label><input type="password" id="password" ref={passwordRef}/>
            <button type="submit">Submit</button>
        </form>
    )
}