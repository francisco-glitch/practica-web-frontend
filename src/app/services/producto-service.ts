import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Producto} from '../model/Producto';
import {environment} from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  private apiURL = '';

  constructor(
    private http: HttpClient,
  ) {
    this.apiURL = `${environment.apiUrl}/producto`;
  }

  findProducto(soloActivos: boolean, termino?:string, idTipoProducto?: number): Observable<Producto[]> {
    let params = new HttpParams()
      .set('soloActivos', soloActivos? 1:0);
    if(termino){
      params = params.set('termino', termino);
    }
    if(idTipoProducto){
      params = params.set('idtipoproducto', idTipoProducto);
    }
    return this.http.get<Producto[]>(`${this.apiURL}/listado`, { params: params });
  }

  saveProducto(producto:any):Observable<any> {
    return this.http.post<any>(`${this.apiURL}/nuevo`, producto);
  }

  updateProducto(producto:any):Observable<any> {
    return this.http.put<any>(`${this.apiURL}`, producto);
  }

  deleteProducto(id:number):Observable<any>{
    return this.http.delete<any>(`${this.apiURL}/productoproveedor/${id}`);
  }

  getProducto(id:number):Observable<any> {
    return this.http.get<any>(`${this.apiURL}/${id}`);
  }

  updateproductoproveedor(producto:any):Observable<any> {
    return this.http.put<any>(`${this.apiURL}/productoproveedor`,producto);
  }

  cambiarEstatusProducto(id:number): Observable<any> {
    return this.http.put<any>(`${this.apiURL}/cambiarestatusproducto/${id}`,{});
  }
}
