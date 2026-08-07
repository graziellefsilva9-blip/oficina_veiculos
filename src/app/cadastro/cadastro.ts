import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { VeiculoService } from '../veiculo.service';
import { Veiculo } from '../veiculo';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css',
})
export class Cadastro {

  veiculo: Veiculo= {
    marca: '',
    modelo: '',
    ano: 0,
    placa: '',
    servico: '',
    valor: 0
  };

  constructor(private service: VeiculoService) {}

  cadastrar(): void {

    this.service.adicionar({...this.veiculo});

    console.log('VEÍCULOS:', this.service.listar());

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