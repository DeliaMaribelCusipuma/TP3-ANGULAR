import { Component } from '@angular/core';

@Component({
  selector: 'app-punto1',
  templateUrl: './punto1.html',
  styleUrls: ['./punto1.css']
})
export class Punto1 {

  indice: number = 0;

  eventos = [
    {
      nombre: 'Yoga',
      descripcion: 'Clase de relajación',
      img: 'imagen1.webp'
    },
    {
      nombre: 'Fútbol',
      descripcion: 'Partido recreativo',
      img: 'imagen2.webp'
    },
    {
      nombre: 'Música',
      descripcion: 'Concierto en vivo',
      img: 'imagen3.webp'
    }
  ];

  siguiente() {
    this.indice = (this.indice + 1) % this.eventos.length;
  }

  anterior() {
    this.indice = (this.indice - 1 + this.eventos.length) % this.eventos.length;
  }
}