import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Proveedor} from '../model/Proveedor';

@Injectable({
  providedIn: 'root',
})
export class ProveedorService {
  private apiURL = 'http://localhost:8080/proveedor';

  constructor(private http: HttpClient) { }

  findProveedor(soloActivos: number): Observable<Proveedor[]> {
    return this.http.get<Proveedor[]>(`${this.apiURL}/listado?soloActivos=${soloActivos}`);
  }
}
