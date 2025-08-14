import { Component } from '@angular/core';
import { ProductoService } from '../../service/producto.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css'
})
export class FormularioComponent {

  constructor(private productServicio: ProductoService){}

  nombre:string='';
  precio:number=0;
  stock:number=0;

  guardar=(formulario:any)=>{
    this.productServicio.postProducto(formulario.value).subscribe(()=>{
      window.location.reload();
    })
  }

}
