import { Component } from '@angular/core';
import { ProductoService } from '../../service/producto.service';

@Component({
  selector: 'app-tabla',
  standalone: true,
  imports: [],
  templateUrl: './tabla.component.html',
  styleUrl: './tabla.component.css'
})
export class TablaComponent {

  constructor(private productServicio: ProductoService) { }

  productos: any[] = [];

  ngOnInit(): void {
    this.productServicio.getProductos().subscribe(data => {
      this.productos = data
    })
  }
}
