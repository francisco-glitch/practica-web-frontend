import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Proveedor} from '../model/Proveedor';
import {environment} from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProveedorService {
  private apiURL = '';

  constructor(
    private http: HttpClient,
  ) {
    this.apiURL = `${environment.apiUrl}/proveedor`;
  }

  findProveedor(soloActivos: number): Observable<Proveedor[]> {
    return this.http.get<Proveedor[]>(`${this.apiURL}/listado?soloActivos=${soloActivos}`);
  }
}
