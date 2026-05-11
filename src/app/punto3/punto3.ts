import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-punto3',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './punto3.html',
  styleUrls: ['./punto3.css']
})
export class Punto3 {

  cartas: any[] = [];
  seleccionadas: any[] = [];
  intentos = 10;
  juegoIniciado = false;
  victoria = false;
  bloqueado = false;

  ngOnInit() {
    this.iniciar();
  }

  iniciar() {
    const imagenes = [
      'img1.webp',
      'img2.webp',
      'img3.webp',
      'img4.webp',
      'img5.webp',
      'img6.webp'
    ];

    let pares = [...imagenes, ...imagenes];

    this.cartas = pares
      .sort(() => Math.random() - 0.5)
      .map((img, i) => ({
        id: i,
        imagen: img,
        volteada: false,
        encontrada: false
      }));

    this.seleccionadas = [];
    this.intentos = 10;
    this.juegoIniciado = true;
    this.victoria = false;
    this.bloqueado = false;
  }

  reiniciar() {
    this.iniciar();
  }

  seleccionar(carta: any) {
    if (
      !this.juegoIniciado ||
      this.bloqueado ||
      carta.volteada ||
      carta.encontrada ||
      this.seleccionadas.length === 2
    ) return;

    carta.volteada = true;
    this.seleccionadas.push(carta);

    if (this.seleccionadas.length === 2) {
      this.verificar();
    }
  }

  verificar() {
    this.bloqueado = true;

    const [c1, c2] = this.seleccionadas;

    if (c1.imagen === c2.imagen) {

      c1.encontrada = true;
      c2.encontrada = true;

      this.seleccionadas = [];
      this.bloqueado = false;

      this.checkVictoria();

    } else {

      this.intentos--;

      setTimeout(() => {
        c1.volteada = false;
        c2.volteada = false;
        this.seleccionadas = [];
        this.bloqueado = false;
      }, 800);

      if (this.intentos <= 0) {
        this.juegoIniciado = false;
      }
    }
  }

  checkVictoria() {
    if (this.cartas.every(c => c.encontrada)) {
      this.victoria = true;
      this.juegoIniciado = false;
    }
  }
} 