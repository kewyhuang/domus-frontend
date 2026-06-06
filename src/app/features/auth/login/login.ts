import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink], // CORREÇÃO: Adicionado RouterLink para navegação livre
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  // Injeção direta das ferramentas essenciais do Angular
  private http = inject(HttpClient);
  private router = inject(Router);

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    senha: new FormControl('', [Validators.required])
  });

  entrar() {
    if (this.loginForm.valid) {
      const dados = this.loginForm.value;
      const url = 'http://localhost:8080/auth/login';

      // CORREÇÃO CRÍTICA: O responseType: 'text' impede que o Angular quebre ao ler o token puro do Java
      this.http.post(url, dados, { responseType: 'text' }).subscribe({
        next: (token) => {
          // CORREÇÃO: Guarda o token JWT com segurança no navegador do usuário
          localStorage.setItem('token', token);
          
          // Guarda também o e-mail para sabermos quem está logado no sistema
          localStorage.setItem('usuario_email', dados.email || '');

          alert('Login efetuado com sucesso!');
          
          // CORREÇÃO: Redireciona o morador/síndico direto para o coração do sistema
          this.router.navigate(['/painel']); 
        },
        error: (erro) => {
          alert('Erro ao fazer login. Verifique se o e-mail/senha estão corretos.');
          console.error('Detalhes do erro do backend:', erro);
        }
      });

    } else {
      alert('Por favor, preencha o e-mail e a senha corretamente.');
    }
  }
}