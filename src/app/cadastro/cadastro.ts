import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { VeiculoService } from '../veiculo.service';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css',
})
export class Cadastro {

  veiculo = {
    marca: '',
    modelo: '',
    ano: 0,
    placa: '',
    servico: '',
    valor: 0
  };

  constructor(private service: VeiculoService) {}

  cadastrar() {

    this.service.adicionar(this.veiculo);

    alert('Veículo cadastrado com sucesso!');

    this.veiculo = {
      marca: '',
      modelo: '',
      ano: 0,
      placa: '',
      servico: '',
      valor: 0
    };
  }
}