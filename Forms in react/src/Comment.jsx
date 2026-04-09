import { useState } from "react"

export default function Comments(){

    let [formData , setFormData] = useState ({
        username : "",
        remarks : "",
        rating : 5
    })

    let handleinputchange = (event) =>{
        setFormData ((currdata) =>{
            return {...currdata , [event.target.name] : event.target.value}
        })
    }

    let handleSubmit = (event) => {
        console.log(formData)
        event.preventDefault();
    }
    return <>
    <div>
            <h3>Give a Comments</h3>
    </div>

    <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username </label>
        <input name="username" id="username" type="text" placeholder="Enter username" value={formData.username} onChange={handleinputchange}/>
        <br /><br /><br /><br />
        <label htmlFor="remarks">Remarks </label>
        <textarea name="remarks" id="remarks" value={formData.remarks} placeholder="Add Few Remarks" onChange={handleinputchange}>Remarks</textarea>
        <br /><br /><br /><br />
        <label htmlFor="rating">Rating </label>
        <input name="rating" id="rating" type="number" placeholder="rating" min={1} max={5} value={formData.rating} onChange={handleinputchange}/>
        <br /><br /><br /><br />
        <button>Add Comments</button>
    </form>
        </>
}