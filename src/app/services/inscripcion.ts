import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class InscripcionService {

  // ARRAY GENERAL
  inscripciones: any[] = [];

  // AGREGAR
  agregar(inscripcion: any) {
    this.inscripciones.push(inscripcion);
  }

  // OBTENER
  obtener() {
    return this.inscripciones;
  }

  // ELIMINAR
  eliminar(index: number) {
    this.inscripciones.splice(index, 1);
  }

}