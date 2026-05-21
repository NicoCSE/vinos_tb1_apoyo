import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class WineryService {
  private basePath: string = 'https://api.sampleapis.com/wines';

  constructor(private http: HttpClient) {}


  getWinesByType(wineType: string): Observable<any[]> {

    return this.http.get<any[]>(`${this.basePath}/${wineType}`);
  }
}
