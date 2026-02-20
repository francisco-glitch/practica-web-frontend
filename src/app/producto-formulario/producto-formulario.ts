import {AfterViewInit, ChangeDetectorRef, Component, Inject, Input, input, OnInit} from '@angular/core';
import {
  MAT_DIALOG_DATA, MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {TipoProductoSelect} from '../../tipo-producto-select/tipo-producto-select';
import {AgregarProveedor} from '../agregar-proveedor/agregar-proveedor';
import {CurrencyPipe} from '@angular/common';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow, MatRowDef, MatTable, MatTableDataSource
} from '@angular/material/table';
import {TipoProducto} from '../model/TipoProducto';
import {ProductoService} from '../services/producto-service';
import {tap} from 'rxjs';
import {MatIcon} from '@angular/material/icon';
import {ModificarProductoProveedor} from '../modificar-producto-proveedor/modificar-producto-proveedor';

@Component({
  selector: 'app-producto-formulario',
  imports: [
    MatDialogContent,
    MatDialogTitle,
    MatDialogActions,
    MatButton,
    MatDialogClose,
    MatFormField,
    MatLabel,
    FormsModule,
    MatInput,
    TipoProductoSelect,
    CurrencyPipe,
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderRow,
    MatHeaderRowDef,
    MatRow,
    MatRowDef,
    MatTable,
    MatHeaderCellDef,
    ReactiveFormsModule,
    MatIcon,
    MatIconButton,
  ],
  templateUrl: './producto-formulario.html',
  styles: [],
})
export class ProductoFormulario implements OnInit, AfterViewInit {
  displayedColumns: string[] = ['proveedor', 'clave', 'costo'];
  dataSource = new MatTableDataSource<any>();
  productoForm: FormGroup = new FormGroup({});
  selectedIdTipoProducto: undefined;
  accion: string = "";
  idproducto: number = 0;


  constructor(
    private service: ProductoService,
    private cd: ChangeDetectorRef,
    private dialogref: MatDialogRef<ProductoFormulario>,
    private dialog: MatDialog,
    private formBuilder: FormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {
  }

  ngOnInit() {
    this.productoForm = this.formBuilder.group({
      id: [undefined],
      clave: ['', Validators.required],
      nombre: ['', Validators.required],
      precio: [undefined, [Validators.required, Validators.min(0)]],
      tipoproducto: [undefined, Validators.required],
      proveedores: [[]],
      deleted_at: [undefined]
    })
  }

  ngAfterViewInit() {
    this.idproducto = this.data.producto.id;
    if (this.data.producto) {
      this.getProducto(this.idproducto);
    }
    this.accion = this.data.accion;
    if(this.accion !== "consultar"){
      this.displayedColumns.push('editar', 'eliminar');
    }
  }

  protected agregarProveedor() {
    this.dialog.open(AgregarProveedor, {}).afterClosed().subscribe(
      data => {
        if(data.proveedor?.id){
          this.dataSource.data.push(data);
          this.dataSource._updateChangeSubscription();
        }
      }
    );
  }

  guardarProducto() {
    this.productoForm.get('proveedores')?.patchValue(this.dataSource.data);
    this.service.saveProducto(this.productoForm.value).pipe(
      tap(data => {
        this.dialogref.close(data);
      })
    ).subscribe()
  }

  editarProducto() {
    this.productoForm.get('proveedores')?.patchValue(this.dataSource.data);
    this.service.updateProducto(this.productoForm.value).pipe(
      tap(data => {
        this.dialogref.close(data);
      })
    ).subscribe()
  }

  selectedTipoProducto(tipoProducto: TipoProducto): void {
    this.productoForm.get('tipoproducto')?.patchValue(tipoProducto);
  }

  getProducto(id: number) {
    this.service.getProducto(id).subscribe(producto => {
      this.productoForm.patchValue(producto);
      this.selectedIdTipoProducto = producto.tipoproducto;
      this.dataSource.data = producto.proveedores;
      this.dataSource._updateChangeSubscription();
      this.selectedTipoProducto(producto.tipoproducto);
    })
  }

  deleteProductoProveedor(id: number) {
    this.service.deleteProducto(id).subscribe(
      data => {
        this.getProducto(this.idproducto);
      }
    )
  }

  updateProductoProveedor(productoProveedor: any) {
    this.dialog.open(ModificarProductoProveedor, {
      data: {
        productoproveedor: productoProveedor,
      }
    }).afterClosed().subscribe(
      data => {
        this.getProducto(this.idproducto);
      }
    )
  }

  cambiarEstatusProducto() {
    this.service.cambiarEstatusProducto(this.idproducto).subscribe(
      data => {
        this.dialogref.close();
      }
    )
  }

  close(): void {
    this.dialogref.close();
  }

}
