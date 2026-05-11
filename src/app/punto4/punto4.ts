import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InscripcionService } from '../services/inscripcion';

@Component({
  selector: 'app-punto4',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './punto4.html',
  styleUrls: ['./punto4.css']
})
export class Punto4 {

  inscripcion = {
    dni: '',
    precio: null as number | null,
    categoriaAlumno: '',
    fechaInscripcion: '',
    email: '',
    curso: ''
  };

  total = 0;

  // VALIDACIONES
  errorDni = '';
  errorEmail = '';
  errorCurso = '';
  errorPrecio = '';
  errorCategoria = '';
  errorFecha = '';

  constructor(public service: InscripcionService) {}

  calcularTotal() {

    let precio = this.inscripcion.precio || 0;

    switch(this.inscripcion.categoriaAlumno) {

      case '1':
        this.total = precio - (precio * 0.35);
        break;

      case '2':
        this.total = precio - (precio * 0.50);
        break;

      case '3':
        this.total = precio;
        break;

      default:
        this.total = 0;
    }
  }

  registrar() {

    // LIMPIAR ERRORES
    this.errorDni = '';
    this.errorEmail = '';
    this.errorCurso = '';
    this.errorPrecio = '';
    this.errorCategoria = '';
    this.errorFecha = '';

    let valido = true;

    // DNI
    if (!this.inscripcion.dni) {
      this.errorDni = 'Ingrese el DNI';
      valido = false;
    }

    // EMAIL
    if (!this.inscripcion.email) {

      this.errorEmail = 'Ingrese el email';
      valido = false;

    } else {

      const emailValido =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailValido.test(this.inscripcion.email)) {

        this.errorEmail = 'Email inválido';
        valido = false;
      }
    }

    // CURSO
    if (!this.inscripcion.curso) {
      this.errorCurso = 'Ingrese el curso';
      valido = false;
    }

    // PRECIO
    if (
      this.inscripcion.precio === null ||
      this.inscripcion.precio <= 0
    ) {

      this.errorPrecio = 'Ingrese un precio válido';
      valido = false;
    }

    // CATEGORIA
    if (!this.inscripcion.categoriaAlumno) {

      this.errorCategoria =
      'Seleccione una categoría';

      valido = false;
    }

    // FECHA
    if (!this.inscripcion.fechaInscripcion) {

      this.errorFecha = 'Seleccione una fecha';
      valido = false;
    }

    // SI HAY ERROR
    if (!valido) return;

    // REGISTRAR
    const nueva = {
      ...this.inscripcion,
      total: this.total
    };

    this.service.agregar(nueva);

    // LIMPIAR FORM
    this.inscripcion = {
      dni: '',
      precio: null,
      categoriaAlumno: '',
      fechaInscripcion: '',
      email: '',
      curso: ''
    };

    this.total = 0;
  }

  eliminar(index: number) {
    this.service.eliminar(index);
  }

  get estudiantes() {
    return this.service.obtener()
      .filter(i => i.categoriaAlumno === '1').length;
  }

  get egresados() {
    return this.service.obtener()
      .filter(i => i.categoriaAlumno === '2').length;
  }

  get particulares() {
    return this.service.obtener()
      .filter(i => i.categoriaAlumno === '3').length;
  }

  get totalGeneral() {
    return this.service.obtener()
      .reduce((sum, i) => sum + i.total, 0);
  }
}