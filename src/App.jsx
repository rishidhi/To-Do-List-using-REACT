import {useState} from 'react'
import { nanoid } from "nanoid";
import Create from './container/Create';
import Read from './container/Read';
const App = () => {
     const[todos,settodos]=useState([
          {id:1,title:"kam karle bhai",isComplete:false},
        ]);
  return (
    <div className="flex w-screen h-screen bg-[#FDF2F8]  p-10"
    style={{background:"url('https://i.pinimg.com/736x/65/1c/36/651c364d6676cd5084689e1f95e7fdbf.jpg')"}}>
     <Create todos={todos} settodos={settodos}/>
      <Read todos={todos} settodos={settodos}/>
    </div>
  )
}
export default App