import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup,FormControl,Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-formulario-contacto',
  styleUrl: './formulario-contacto.css',
  templateUrl: './formulario-contacto.html',
})
export class FormularioContacto {
  formulario = new FormGroup({
    nombre: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('',[Validators.required]),
    mensaje: new FormControl('')
  })

  public guardar(){
    console.log(this.formulario.value)
    this.formulario.reset()
  }
}
