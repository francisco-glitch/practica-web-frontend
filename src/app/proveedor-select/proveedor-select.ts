import {ChangeDetectorRef, Component, EventEmitter, OnInit, Output} from '@angular/core';
import {MatFormField, MatLabel} from "@angular/material/input";
import {MatOption} from "@angular/material/core";
import {MatSelect} from "@angular/material/select";
import {Proveedor} from '../model/Proveedor';
import {ProveedorService} from '../services/proveedor-service';
import {MatTooltip} from '@angular/material/tooltip';
import {TipoProducto} from '../model/TipoProducto';

@Component({
  selector: 'app-proveedor-select',
  imports: [
    MatFormField,
    MatLabel,
    MatOption,
    MatSelect,
    MatTooltip
  ],
  templateUrl: './proveedor-select.html',
  styles: [],
})
export class ProveedorSelect implements OnInit {
  proveedores: Proveedor[] = [];
  @Output() selected = new EventEmitter<TipoProducto>();


  constructor(
    private service: ProveedorService,
    private cd: ChangeDetectorRef,
  ) {
  }

  ngOnInit() {
    this.findAll()
  }

  findAll(): void {
    this.service.findProveedor(0).subscribe({
      next: (data) => {
        this.proveedores = data;
        this.cd.detectChanges();
      }
    });
  }

  protected changeProveedor(proveedor: Proveedor) {
    this.selected.emit(proveedor);
  }
}
