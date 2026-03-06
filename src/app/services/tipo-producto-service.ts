import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {TipoProducto} from '../model/TipoProducto';
import {environment} from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class TipoProductoService {
  private apiURL= '';

  constructor(
    private http: HttpClient,
  ) {
    this.apiURL = `${environment.apiUrl}/tipoproducto`;
  }

  findTipoProducto(soloActivos: number): Observable<TipoProducto[]> {
    let params = new HttpParams()
      .set('soloActivos', soloActivos);

    return this.http.get<TipoProducto[]>(`${this.apiURL}/listado`, { params: params });
  }
}
