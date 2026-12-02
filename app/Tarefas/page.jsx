"use client"
import { useState } from "react"




export default function Tarefas(){

    const [tarefa,SetTarefa]= useState("")

    const[tarefas,SetTarefas]= useState([])

    function AdicionarTarefas(){
        SetTarefas([...tarefas,tarefa])
        SetTarefa("")
    }

  
    return(
        <div className="bg-gray-200 w-85 h-60  ms-100 mt-20 rounded-md">
            <h1 className="text-[20px] font-bold">📝Minhas Tarefas</h1>
            <p className="ms-2">0 tarefas pendentes</p>
                <div>
        <input value={tarefa} onChange={(e)=>SetTarefa(e.target.value)} type="text" placeholder="O que deseja fazer" className="ms-2 mt-4 border bg-white border-black rounded-md text-[15px] w-55" />
        <button onClick={AdicionarTarefas} className="bg-blue-700  text-white ms-2  h-6 w-20 rounded-md cursor-pointer  ">Adicionar</button>
        <>
            <nav >
                <ul className="flex gap-5 mt-4">
                    <li className="bg-blue-700 rounded-md text-white ms-2 cursor-pointer">Todas</li>
                    <li className="bg-gray-400 rounded-md w-20 cursor-pointer">Pendentes</li>
                    <li className="bg-gray-400 rounded-md w-21 cursor-pointer">Concluídas</li>
                    
                </ul>
            </nav>
            <p className="text-gray-400 ms-2 mt-4">Nenhuma tarefa por aqui</p>
        </>
        </div>
        <h1>Tarefas para fazer:{tarefa}</h1>
        <ul>
            {
               tarefas.map((tarefa,index)=>(

                    <li key={index}>{tarefa}</li>


               ))
            }
        </ul>
         <button className="text-red-500 rounded-md ms-60 mt-5 cursor-pointer">exluir tarefas</button>
   
         
        </div>
    )
}