import { Injectable } from '@angular/core';
import { Veiculo } from './veiculo';

@Injectable({
  providedIn: 'root'
})
export class VeiculoService {

  private veiculos: Veiculo[] = [];

  adicionar(veiculo: Veiculo): void {
    this.veiculos.push(veiculo);
  }

  listar(): Veiculo[] {
    return this.veiculos;
  }
}