/**import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { VeiculoService } from '../veiculo.service';
import { Veiculo } from '../veiculo';

@Component({
  selector: 'app-lista-veiculos',
  standalone: true,
  imports: [NgFor],
  templateUrl: './lista-veiculos.html',
  styleUrl: './lista-veiculos.css'
})
export class ListaVeiculos {

  constructor(private service: VeiculoService) {}

  get veiculos(): Veiculo[] {
    return this.service.listar();
  }

}*/

import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { VeiculoService } from '../veiculo.service';
import { Veiculo } from '../veiculo';

@Component({
  selector: 'app-lista-veiculos',
  standalone: true,
  imports: [NgFor],
  templateUrl: './lista-veiculos.html',
  styleUrl: './lista-veiculos.css'
})
export class ListaVeiculos {

  constructor(private service: VeiculoService) {}

  get veiculos(): Veiculo[] {
    const lista = this.service.listar();

    console.log('LISTA COMPONENTE:', lista);

    return lista;
  }
}