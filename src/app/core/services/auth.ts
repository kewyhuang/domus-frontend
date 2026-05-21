import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Essa é a URL da API em Java que o Pierre está construindo. 
  // O Spring Boot geralmente roda na porta 8080 localmente.
  private apiUrl = 'http://localhost:8080/auth/login';

  constructor(private http: HttpClient) { }

  // Função que dispara o POST com os dados para o backend
  fazerLogin(dadosLogin: any): Observable<any> {
    return this.http.post(this.apiUrl, dadosLogin).pipe(
      tap((resposta: any) => {
        // Se o login der certo, a API devolve um Token JWT.
        // Aqui nós salvamos esse token no "cofre" do navegador (LocalStorage)
        if (resposta && resposta.token) {
          localStorage.setItem('token', resposta.token);
        }
      })
    );
  }
}