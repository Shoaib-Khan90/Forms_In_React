import { useState } from "react"

export default function Form(){
    let [fullName , setFullName] = useState("Shoaib")

    let handlenamechange = (event) =>{
        setFullName (event.target.value);
    }
    return <>
    <div>
        <h1>Forms In React</h1>
    </div>
    <form >
        <input type="text" placeholder="Enter the key" value={fullName} onChange={handlenamechange}/>
        <button>Submit</button>
    </form>
    </>
}