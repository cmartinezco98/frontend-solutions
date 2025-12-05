import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Route } from '../interfaces/resources/route.interface';
import { Observable } from 'rxjs';
import { MissingType } from '../interfaces/resources/missing-type.interface';

@Injectable({
  providedIn: 'root'
})
export class ResourcesService {

  constructor(private readonly http: HttpClient) { }

  public getAllRoutes(): Observable<Route[]> {
    const getRoutes = this.http.get<Route[]>('http://localhost:1803/api-missings/resources/routes');
    return getRoutes;
  }


  public getAllMissingTypes(): Observable<MissingType[]> {
    const getMissingTypes = this.http.get<MissingType[]>('http://localhost:1803/api-missings/resources/missing-types');
    return getMissingTypes;
  }
}
