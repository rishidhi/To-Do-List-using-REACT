import { useState } from "react";
import { nanoid } from "nanoid";
const Create = (props) => {

    const todos = props.todos;
  const settodos = props.settodos;

      const[title,settitle]= useState("");
      const [Completed, setcompleted] = useState(false)

      const submitHandler =(e) =>{
  e.preventDefault();

const newtodo ={
  id: nanoid(),
  title: title,
  isComplete: false,


};

settodos([...todos,newtodo])

settitle("");
};

  return (
    <div className="border rounded-[20px] bg-[#FBCFE8] w-[80%] p-10 ">  
         <h1 className="text-5xl text-[#4A1D1F] ">Set <span className="text-red-400">Remainder </span>for <br />Tasks</h1>
            <form onSubmit={submitHandler}>

                <input  
                className="border-b border-b-[#694444]  w-full text-2xl p-2 text-[#694444] outline-0"
                onChange={(e)=>settitle(e.target.value)}
                value={title}
                type="text" placeholder="title"/>
                
                <br />
                <br />

                <input 
                onChange={(e)=>setcompleted(e.target.checked)}
                type="checkbox" />Completed

                <br /><br />


                <button className="text-xl px-10 py-2 border bg-[#4A1D1F] rounded mt-5">Create</button>
            </form>
            </div>
  )
}

export default Create