import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { VeiculoService } from '../veiculo.service';

@Component({
  selector: 'app-lista-veiculos',
  standalone: true,
  imports: [NgFor],
  templateUrl: './lista-veiculos.html',
  styleUrl: './lista-veiculos.css'
})
export class ListaVeiculos implements OnInit {

  veiculos: any[] = [];

  constructor(private service: VeiculoService) {}

  ngOnInit(): void {
    this.veiculos = this.service.listar();
  }

}