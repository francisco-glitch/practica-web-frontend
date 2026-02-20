import {AfterViewInit, Component, Inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatButton} from '@angular/material/button';
import {MatCard, MatCardContent} from '@angular/material/card';
import {MAT_DIALOG_DATA, MatDialogClose, MatDialogRef} from '@angular/material/dialog';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatGridList} from '@angular/material/grid-list';
import {ProveedorSelect} from '../proveedor-select/proveedor-select';
import {ProductoService} from '../services/producto-service';

@Component({
  selector: 'app-modificar-producto-proveedor',
  imports: [
    FormsModule,
    MatButton,
    MatCard,
    MatCardContent,
    MatDialogClose,
    MatFormField,
    MatGridList,
    MatInput,
    MatLabel,
    ProveedorSelect,
    ReactiveFormsModule
  ],
  templateUrl: './modificar-producto-proveedor.html',
  styles: [],
})
export class ModificarProductoProveedor implements OnInit, AfterViewInit {
  form: FormGroup = new FormGroup({});

  constructor(
    private dialogref: MatDialogRef<ModificarProductoProveedor>,
    private formBuilder: FormBuilder,
    private productoService: ProductoService,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {
  }

  ngOnInit() {
    this.form = this.formBuilder.group({
      id: [undefined],
      clave: [undefined, Validators.required],
      costo: [undefined, [Validators.required, Validators.min(0)]],
    })
  }

  ngAfterViewInit() {
    this.form.patchValue(this.data.productoproveedor);
  }


  guardar() {
    this.productoService.updateproductoproveedor(this.form.value).subscribe(
      data => {
        this.dialogref.close(data);
      }
    )
  }

  close() {
    this.dialogref.close();
  }

}
