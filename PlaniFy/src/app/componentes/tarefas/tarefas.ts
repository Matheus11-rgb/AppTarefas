import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tarefas',
  templateUrl: './tarefas.html',
  styleUrls: ['./tarefas.css']
})
export class Tarefas implements OnInit {

  apagarTarefas(event: Event){
    localStorage.clear()
  }

  listaDeTarefas: any[] = [];
  novaData: any
  hoje = new Date()

  ngOnInit() {
    this.ListaDeTarefas();
  }

  criarTarefas(event: Event) {
    event.preventDefault();

    const novaTarefa = {
      nome: (document.getElementById('nome') as HTMLInputElement).value,
      descTarefas: (document.getElementById('desc') as HTMLInputElement).value,
      dataTarefas: (document.getElementById('date') as HTMLInputElement).value
    };

    if (novaTarefa.nome === '' || novaTarefa.descTarefas === '' || novaTarefa.dataTarefas === '') {
      alert('Preencha todos os campos!');
      return;
    }
    
    this.novaData = new Date(novaTarefa.dataTarefas)

    if(this.novaData < this.hoje){
      alert('A data é invalida ou a entrega é hoje, FIQUE ALERTA')
      return
    }


    const TarefaSalvas = JSON.parse(localStorage.getItem('TarefasSalvas') || '[]');
    TarefaSalvas.push(novaTarefa);
    localStorage.setItem('TarefasSalvas', JSON.stringify(TarefaSalvas));

    this.ListaDeTarefas();
  }

  ListaDeTarefas() {
    const lista = document.getElementById('listagemDeTarefas');
    const Tarefas: any[] = JSON.parse(localStorage.getItem('TarefasSalvas') || '[]');

    if (lista) {
      lista.innerHTML = '';

      Tarefas.forEach(tarefa => {
        lista.innerHTML += `
          <div class="item_tarefa">
            <h3 class="tarefa_titulo">${tarefa.nome}</h3>
            <p class="tarefa_descricao">${tarefa.descTarefas}</p>
            <small class="tarefa_data">${tarefa.dataTarefas}</small>
          </div>
        `
      });
    }

  }
}