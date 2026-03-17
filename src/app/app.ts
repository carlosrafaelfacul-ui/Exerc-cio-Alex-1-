import { Component } from '@angular/core';
import { CardProduto } from './card-produto/card-produto';
import { Footer } from './footer/footer';
import { FormularioProduto } from './formulario-produto/formulario-produto';
import { Header } from './header/header';
import { Home } from './home/home';

@Component({
  selector: 'app-root',
  imports: [Header, Home, CardProduto, FormularioProduto, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  produtos = [
    { nome: 'Notebook', preco: 3500, disponivel: true },
    { nome: 'Mouse Gamer', preco: 150, disponivel: true },
    { nome: 'Monitor 27', preco: 1200, disponivel: false },
     { nome: 'Headset', preco: 250, disponivel: true },
  ];

  mensagemCompra = '';

  comprarProduto(nome: string) {
    this.mensagemCompra = `Produto selecionado: ${nome}`;
    console.log(`Compra iniciada: ${nome}`);
  }
}
