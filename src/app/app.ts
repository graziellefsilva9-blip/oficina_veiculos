import { Component } from '@angular/core';
import { Cadastro } from './cadastro/cadastro';
import { ListaVeiculos } from './lista-veiculos/lista-veiculos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Cadastro, ListaVeiculos],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}