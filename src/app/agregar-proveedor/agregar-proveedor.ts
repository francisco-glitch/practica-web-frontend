import {Component, OnInit} from '@angular/core';
import {ProveedorSelect} from '../proveedor-select/proveedor-select';
import {MatDialogClose, MatDialogRef} from '@angular/material/dialog';
import {MatCard, MatCardContent} from '@angular/material/card';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatButton} from '@angular/material/button';
import {MatGridList} from '@angular/material/grid-list';
import {Proveedor} from '../model/Proveedor';

@Component({
  selector: 'app-agregar-proveedor',
  imports: [
    ProveedorSelect,
    MatCard,
    MatCardContent,
    ReactiveFormsModule,
    MatFormField,
    MatInput,
    MatLabel,
    MatButton,
    MatGridList,
    MatDialogClose,
  ],
  templateUrl: './agregar-proveedor.html',
  styles: [],
})
export class AgregarProveedor  implements OnInit {
  proveedorForm: FormGroup = new FormGroup({});

  constructor(
    private dialogref: MatDialogRef<AgregarProveedor>,
    private formBuilder: FormBuilder,
  ) {
  }

  ngOnInit() {
    this.proveedorForm = this.formBuilder.group({
      proveedor: [undefined, Validators.required],
      clave: [undefined, Validators.required],
      costo: [undefined, [Validators.required, Validators.min(0)]],
    })
  }

  selectProveedor(proveedor: Proveedor) {
    this.proveedorForm.get('proveedor')?.patchValue(proveedor)
  }

  addProveedor() {
    this.dialogref.close(this.proveedorForm.value);
  }

  close() {
    this.dialogref.close();
  }
}
