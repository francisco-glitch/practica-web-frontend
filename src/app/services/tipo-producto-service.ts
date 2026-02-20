import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {TipoProducto} from '../model/TipoProducto';

@Injectable({
  providedIn: 'root',
})
export class TipoProductoService {
  private apiURL = 'http://localhost:8080/tipoproducto';

  constructor(private http: HttpClient) { }

  findTipoProducto(soloActivos: number): Observable<TipoProducto[]> {
    let params = new HttpParams()
      .set('soloActivos', soloActivos);

    return this.http.get<TipoProducto[]>(`${this.apiURL}/listado`, { params: params });
  }
}
