'use server'

import db from '../lib/db'

import { revalidatePath } from 'next/cache'

export async function listaTarefas(){
    return db.prepare('SELECT * FROM Tarefas').all()
}
export async function adicionar(formData){
    const titulo = String(formData.get('titulo') ?? '').trim()

    if (!titulo) return

    db.prepare('INSERT INTO Tarefas (TITULO) VALUES (?)').run(titulo)
    revalidatePath('/Tarefas')
}