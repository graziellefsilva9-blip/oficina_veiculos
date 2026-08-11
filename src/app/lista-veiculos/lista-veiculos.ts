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
import { NgFor, NgIf } from '@angular/common';
import { VeiculoService } from '../veiculo.service';
import { Veiculo } from '../veiculo';

@Component({
  selector: 'app-lista-veiculos',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './lista-veiculos.html',
  styleUrl: './lista-veiculos.css'
})
export class ListaVeiculos {

  constructor(private service: VeiculoService) {}

  get veiculos(): Veiculo[] {
    return this.service.listar();
  }

  excluir(index: number): void {

    const confirmar = confirm('Deseja realmente excluir este veículo?');

    if (confirmar) {
      this.service.excluir(index);
    }
  }

  editar(index: number): void {

    const veiculo = this.veiculos[index];

    const marca = prompt('Marca:', veiculo.marca);
    const modelo = prompt('Modelo:', veiculo.modelo);
    const ano = prompt('Ano:', veiculo.ano.toString());
    const placa = prompt('Placa:', veiculo.placa);
    const servico = prompt('Serviço:', veiculo.servico);
    const valor = prompt('Valor:', veiculo.valor.toString());

    if (
      marca !== null &&
      modelo !== null &&
      ano !== null &&
      placa !== null &&
      servico !== null &&
      valor !== null
    ) {

      const veiculoEditado: Veiculo = {
        marca: marca,
        modelo: modelo,
        ano: Number(ano),
        placa: placa,
        servico: servico,
        valor: Number(valor)
      };

      this.service.editar(index, veiculoEditado);

    }
  }
}