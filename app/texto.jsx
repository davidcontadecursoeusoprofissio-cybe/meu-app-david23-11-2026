export default function Tarefas(){
    const nome = "Gabriel"

    const pessoa = {
        nome: "Gabriel",
        idade: 27,
        dataNasci: "21-04-1999"
    }
    return(
        <div className="bg-gray-200 w-85 h-60  ms-100 mt-20 rounded-md">
            <h1 className="text-[20px] font-bold">📝Minhas Tarefas</h1>
            <p className="ms-2">0 tarefas pendentes</p>
                <div>
        <input type="text" placeholder="O que deseja fazer" className="ms-2 mt-4 border bg-white border-black rounded-md text-[15px] w-55" />
        <button className="bg-blue-700  text-white ms-2  h-6 w-20 rounded-md cursor-pointer  ">Adicionar</button>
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
         <button className="text-red-500 rounded-md ms-60 mt-8 cursor-pointer">exluir tarefas</button>
         <div>
            <h1>Dados Pessoas</h1>
            <p>Nome:{nome}</p>

            <h1>Dados Pessoas Objetos</h1>
            <p>nome:{pessoa.nome}</p>
            <p>idade:{pessoa.idade}</p>
            <p>data de nascimento:{pessoa.dataNasci}</p>
         </div>
        </div>
    )
}