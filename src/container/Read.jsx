import { nanoid } from "nanoid";

import { Fragment } from "react";
const read = (props) => {

     const todos = props.todos;
  const settodos = props.settodos;


  const DeleteHandler = (id)=> {
   const filtertodo = todos.filter((todo) =>todo.id !=id);
   settodos(filtertodo)
    console.log(id);
  };

    const rendertodos=todos.map((todo)=>{
  return(
   <li key={todo.id} className="mb-2 flex justify-between items-center p-6 bg-[#4A1D1F] rounded">
   <span className="text-xl ">{todo.title} </span> |{" "}
     <span className=" border rounded p-2" 
     onClick={()=>DeleteHandler(todo.id)}>Delete</span>
    </li>
  );
});
  return (
    <div className="w-[40%] p-10 ">
        <h1 className="mb-10 text-5xl text-[#1F2937]"><span className="text-[#831843]">Pending</span>{" "}
         Todos</h1>
        <ol>{rendertodos}</ol>
    </div>
  )
}

export default read