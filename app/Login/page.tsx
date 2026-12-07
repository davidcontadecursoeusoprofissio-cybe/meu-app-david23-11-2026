"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";
export default function LoginPage() {

    
const[ email, setEmail] = useState("")
const[senha, setSenha] = useState("")

const router = useRouter()



function validar(){
    
    if (email == "davidalarconcamisao@gmail.com" && senha ==  "231467")
    {
        router.push("/Tarefas")
              
    }
    else
    {
       console.log("Recusado")
    }
}
return (
<main className="min-h-screen flex items-center justify-center bg-slate-100">
<div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8">
<h1 className="text-2xl font-bold text-slate-800 text-center mb-2">
Bem-vindo(a)
</h1>
<p className="text-sm text-slate-500 text-center mb-6">
Entre com seu e-mail e senha
</p>
<div className="mb-4">
<label className="block text-sm font-medium text-slate-700 mb-1">
E-mail
</label>
<input
value={email}
onChange={(e)=>setEmail(e.target.value)}
type="email"
placeholder="seuemail@exemplo.com"
className="w-full border border-slate-300 rounded-lg px-3 py-2
focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
</div>
<div className="mb-6">
<label className="block text-sm font-medium text-slate-700 mb-1">
Senha
</label>
<input
value={senha}
onChange={(e)=>setSenha(e.target.value)}
type="password"
placeholder="********"
className="w-full border border-slate-300 rounded-lg px-3 py-2
focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
</div>
<button onClick={validar}
className="w-full bg-blue-600 hover:bg-blue-700 text-white
font-semibold py-2 rounded-lg transition"
>
Login
</button>
<p className="mt-4 text-center text-sm font-medium text-slate-700">
{/* a mensagem de resultado deve aparecer aqui */}
</p>
</div>
</main>
);
}