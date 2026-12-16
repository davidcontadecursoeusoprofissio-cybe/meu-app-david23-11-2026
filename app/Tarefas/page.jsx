import { Suspense } from "react"
import { adicionar, listaTarefas } from "./actions"
import { connection } from "next/server"

export default function Page(){
    return(
        <Suspense fallback = {<p>Carregando...</p>}>
            <Tarefas/>
        </Suspense>
    )
}




  async function Tarefas(){
    await connection()

    const tarefas = await listaTarefas()


  
    return(
        <div className="bg-gray-200 w-85 h-60  ms-100 mt-20 rounded-md ">
            <h1 className="text-[20px] font-bold">📝Minhas Tarefas</h1>
            <p className="ms-2">{tarefas.length} tarefas pendentes</p>
            <form action={adicionar}>
                <input
                    name="titulo"
                    type="text"
                    placeholder="O que deseja fazer"
                    className="ms-2 mt-4 border bg-white border-black rounded-md text-[15px] w-55"
                />
                <button type="submit" className="bg-blue-700  text-white ms-2  h-6 w-20 rounded-md cursor-pointer  ">Adicionar</button>
            </form>
            <nav >
                <ul className="flex gap-5 mt-4">
                    <li className="bg-blue-700 rounded-md text-white ms-2 cursor-pointer">Todas</li>
                    <li className="bg-gray-400 rounded-md w-20 cursor-pointer">Pendentes</li>
                    <li className="bg-gray-400 rounded-md w-21 cursor-pointer">Concluídas</li>
                    
                </ul>
            </nav>

            <ul>
                {
                   tarefas.map((tarefa)=>(
                    <li
                        key={tarefa.ID}
                        className="bg-gray-400 h-18 w-80 mt-4 ms-2 overflow-auto"
                    >
                        {tarefa.TITULO}
                    </li>
                   ))
                }
            </ul>
   
         
        </div>
    )
}