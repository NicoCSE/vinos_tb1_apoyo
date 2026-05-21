import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cellar } from '../../domain/model/cellar.entity';
import { environment } from '../../../../environment/environment';


@Injectable({
  providedIn: 'root'
})
export class CellarService {
  private basePath: string = `${environment.serverBasePath}/cellars`;

  constructor(private http: HttpClient) {}


  getAllCellars(): Observable<Cellar[]> {
    return this.http.get<Cellar[]>(this.basePath);
  }
}
