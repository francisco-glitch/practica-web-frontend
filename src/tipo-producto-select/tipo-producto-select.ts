import {ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output, output} from '@angular/core';
import {MatFormField, MatLabel} from "@angular/material/input";
import {MatOption} from "@angular/material/core";
import {MatSelect} from "@angular/material/select";
import {MatTooltip} from '@angular/material/tooltip';
import {TipoProductoService} from '../app/services/tipo-producto-service';
import {tap} from 'rxjs';
import {TipoProducto} from '../app/model/TipoProducto';

@Component({
  selector: 'app-tipo-producto-select',
  imports: [
    MatFormField,
    MatLabel,
    MatOption,
    MatSelect,
    MatTooltip
  ],
  templateUrl: './tipo-producto-select.html',
  styles: [],
})
export class TipoProductoSelect implements OnInit {
  tipoproductos: TipoProducto[] = [];
  @Output() selected = new EventEmitter<TipoProducto>();
  @Input() selectedId: undefined;

  constructor(
    private service: TipoProductoService,
    private cd: ChangeDetectorRef,
  ) { }

  ngOnInit() {
    this.findAllTipoProducto();
  }

  findAllTipoProducto() {
    this.service.findTipoProducto(0).pipe(
      tap(productos => {
        this.tipoproductos = productos;
        this.cd.detectChanges();
      }),
    ).subscribe();
  }

  protected changeTipoProducto(tipoProducto: TipoProducto) {
    this.selected.emit(tipoProducto);
  }

  compareObjects(o1: any, o2: any): boolean {
    return o1 && o2 ? o1.id === o2.id : o1 === o2;
  }
}
