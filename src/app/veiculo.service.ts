import { Injectable } from '@angular/core';
import { Veiculo } from './veiculo';

@Injectable({
  providedIn: 'root'
})
export class VeiculoService {

  private veiculos: Veiculo[] = [];

  constructor() {
    const dados = localStorage.getItem('veiculos');

    if (dados) {
      this.veiculos = JSON.parse(dados);
    }
  }

  adicionar(veiculo: Veiculo): void {
    this.veiculos.push(veiculo);

    localStorage.setItem(
      'veiculos',
      JSON.stringify(this.veiculos)
    );
  }

  listar(): Veiculo[] {
    return this.veiculos;
  }

  excluir(index: number): void {
    this.veiculos.splice(index, 1);

    localStorage.setItem(
      'veiculos',
      JSON.stringify(this.veiculos)
    );
  }

  editar(index: number, veiculo: Veiculo): void {
    this.veiculos[index] = veiculo;

    localStorage.setItem(
      'veiculos',
      JSON.stringify(this.veiculos)
    );
  }
}