import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-punto2',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './punto2.html',
  styleUrl: './punto2.css'
})
export class Punto2 {

  productos = [
    {
      nombre: 'Notebook Asus 13L',
      descripcion: 'Disco 40GB, 15 pulgadas',
      img: 'notebook1.webp',
      precio: 600000
    },
    {
      nombre: 'Monitor LG 14',
      descripcion: 'Pantalla HD LED',
      img: 'monitor1.webp',
      precio: 900000
    },
    {
      nombre: 'Teclado Gamer RGB',
      descripcion: 'Iluminación LED multicolor',
      img: 'teclado.webp',
      precio: 25000
    }
  ];

  carrito: any[] = [];
  mostrarModal = false;

  agregarAlCarrito(producto: any) {
    this.carrito.push(producto);
  }

  abrirCarrito() {
    this.mostrarModal = true;
  }

  cerrarCarrito() {
    this.mostrarModal = false;
  }

  get total() {
    return this.carrito.reduce((sum, p) => sum + p.precio, 0);
  }
}