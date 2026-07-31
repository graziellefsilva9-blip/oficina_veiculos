import { Injectable } from '@angular/core';
import { Veiculo } from './models/veiculo';

@Injectable({
  providedIn: 'root'
})
export class VeiculoService {

  private veiculos: Veiculo[] = [];

  constructor() { }

  adicionar(veiculo: Veiculo){
    this.veiculos.push(veiculo);
  }

  listar(){
    return this.veiculos;
  }
}