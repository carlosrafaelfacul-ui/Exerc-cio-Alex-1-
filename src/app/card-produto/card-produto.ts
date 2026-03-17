import { CurrencyPipe } from '@angular/common';
import { Component, input, OnInit, output } from '@angular/core';

@Component({
  selector: 'app-card-produto',
  imports: [CurrencyPipe],
  templateUrl: './card-produto.html',
  styleUrl: './card-produto.css',
})
export class CardProduto implements OnInit {
  nome = input.required<string>();
  preco = input(0);
  disponivel = input(true);
  comprar = output<string>();

  ngOnInit() {
    console.log(`Card carregado: ${this.nome()}`);
  }

  emitirCompra() {
    this.comprar.emit(this.nome());
  }
}
