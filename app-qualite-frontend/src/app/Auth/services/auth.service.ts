import { Injectable } from '@angular/core';
import { Observable } from "rxjs";
import { environment } from "../../../environments/environment";
import { HttpClient, HttpHeaders } from "@angular/common/http";

const AUTH_API = 'auth/';  // Ajout du slash pour une meilleure concaténation

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly baseUrl = environment.apiUrl + AUTH_API;
  private readonly httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(private http: HttpClient) { }

  login(username: string, password: string): Observable<any> {
    return this.http.post(
      `${this.baseUrl}signin`,
      { username, password },
      this.httpOptions
    );
  }

  register(
    username: string,
    password: string,
    nom: string,
    prenom: string,
    session: string,
    sexe: string,
    rolesUser: string[]
  ): Observable<any> {
    return this.http.post(
      `${this.baseUrl}signup`,
      { username, password, nom, prenom, session, sexe, rolesUser },
      this.httpOptions
    );
  }
getCurrentUser(): any {
  const user = localStorage.getItem('auth-user');
  return user ? JSON.parse(user) : null;
}

  // Méthodes supplémentaires utiles
  refreshToken(refreshToken: string): Observable<any> {
    return this.http.post(
      `${this.baseUrl}refreshtoken`,
      { refreshToken },
      this.httpOptions
    );
  }


  logout(): Observable<any> {
    return this.http.post(
      `${this.baseUrl}signout`,
      {},
      this.httpOptions
    );
  }
}
