import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {
  MatCell, MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef,
  MatTable,
  MatTableDataSource
} from '@angular/material/table';
import {ProductoService} from '../services/producto-service';
import {MatCard, MatCardActions, MatCardContent, MatCardHeader} from '@angular/material/card';
import {debounceTime, distinctUntilChanged, finalize, tap} from 'rxjs';
import {CurrencyPipe} from '@angular/common';
import {MatDialog} from '@angular/material/dialog';
import {ProductoFormulario} from '../producto-formulario/producto-formulario';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatIcon} from '@angular/material/icon';
import {TipoProductoService} from '../services/tipo-producto-service';
import {TipoProductoSelect} from '../../tipo-producto-select/tipo-producto-select';
import {Producto} from '../model/Producto';
import {TipoProducto} from '../model/TipoProducto';
import {MatCheckbox} from '@angular/material/checkbox';

@Component({
  selector: 'app-productos-listado',
  imports: [
    MatTable,
    MatCard,
    MatCardContent,
    MatColumnDef,
    MatHeaderCell,
    MatCell,
    MatHeaderRow,
    MatRow,
    MatHeaderRowDef,
    MatRowDef,
    MatCellDef,
    MatHeaderCellDef,
    CurrencyPipe,
    MatCardActions,
    MatButton,
    MatCardHeader,
    MatFormField,
    MatLabel,
    MatInput,
    ReactiveFormsModule,
    MatIcon,
    TipoProductoSelect,
    MatIconButton,
    MatCheckbox
  ],
  templateUrl: './productos-listado.html',
  styles: [],
})
export class ProductosListado implements OnInit {
  displayedColumns: string[] = ['clave', 'nombre', 'precio', 'editar', 'consultar'];
  dataSource = new MatTableDataSource<Producto>();
  isLoading: boolean = false;
  filtro = new FormControl('');
  tipoproductos: TipoProducto[] = [];
  selectedidtipoproducto: number = 0;

  constructor(
    private service: ProductoService,
    private tipoProductoService: TipoProductoService,
    private dialog: MatDialog,
    private cd: ChangeDetectorRef,
  ) { }

  ngOnInit() {
    this.findAll();
    this.findAllTipoProducto();
    this.filtro.valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged()
    ).subscribe((value) => {
      this.findAll(value?.toString());
    });
  }

  findAll(termino?: string, soloactivos = false) {
    this.isLoading = true;
    this.service.findProducto(soloactivos, termino, this.selectedidtipoproducto).pipe(
      tap(productos => {
        this.dataSource.data = productos;
        this.isLoading = false;
      }),
      finalize(() => this.isLoading = false),
    ).subscribe();
  }

  findAllTipoProducto() {
    this.isLoading = true;
    this.tipoProductoService.findTipoProducto(0).pipe(
      tap(productos => {
        this.tipoproductos = productos;
        this.isLoading = false;
        this.cd.detectChanges();
      }),
      finalize(() => this.isLoading = false),
    ).subscribe();
  }

  changeTipoProducto(tipoProducto: TipoProducto) {
    this.selectedidtipoproducto = tipoProducto.id;
    this.findAll(this.filtro.value!);
  }

  openModal(producto?: Producto, accion?: string) {
    this.dialog.open(ProductoFormulario, {
      data:{
        producto: producto,
        accion: accion,
      }
    }).afterClosed().subscribe(
      result => {
        if (result) {
          this.findAll();
        }
      }
    );
  }


}
