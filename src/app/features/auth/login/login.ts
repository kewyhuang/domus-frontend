import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
// 1. Importamos o nosso serviço recém-criado
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    senha: new FormControl('', [Validators.required])
  });

  // 2. Injetamos o serviço aqui no construtor
  constructor(private authService: AuthService) {}

  entrar() {
    if (this.loginForm.valid) {
      const dados = this.loginForm.value;

      // 3. Chamamos a função do serviço enviando o que o usuário digitou
      this.authService.fazerLogin(dados).subscribe({
        next: (resposta) => {
          alert('Sucesso! O Token JWT foi salvo no navegador.');
          // Na próxima Sprint, colocaremos aqui o código para redirecionar o morador pro Dashboard!
        },
        error: (erro) => {
          alert('Erro ao fazer login. Verifique se o backend do Pierre está rodando!');
          console.error('Detalhes do erro:', erro);
        }
      });

    } else {
      alert('Por favor, preencha o e-mail e a senha corretamente.');
    }
  }
}