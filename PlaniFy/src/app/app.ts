import { Component } from '@angular/core';
import { Cabecalho } from './componentes/cabecalho/cabecalho';
import { Rodape } from './componentes/rodape/rodape';
import { Tarefas } from './componentes/tarefas/tarefas';

@Component({
  selector: 'app-root',
  imports: [Cabecalho, Rodape, Tarefas],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'PlaniFy';
}
