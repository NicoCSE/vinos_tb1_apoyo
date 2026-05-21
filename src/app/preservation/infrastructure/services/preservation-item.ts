import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environment/environment';
import { PreservationItem } from '../../domain/model/preservation-item.entity';


@Injectable({
  providedIn: 'root'
})
export class PreservationItemService {
  private basePath: string = `${environment.serverBasePath}/preservation-items`;

  constructor(private http: HttpClient) {}



  getItemsByCellarId(cellarId: string): Observable<PreservationItem[]> {

    return this.http.get<PreservationItem[]>(`${this.basePath}?cellarId=${cellarId}`);
  }
  create(item: any): Observable<any> {

    return this.http.post<any>(this.basePath, item);
  }
}
