import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [FormsModule, RouterLink], // CORREÇÃO: Importando as ferramentas de formulário e rotas do Angular
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.scss',
})
export class Cadastro {
  // Injeta as ferramentas do Angular sem precisar de construtor poluído
  private http = inject(HttpClient);
  private router = inject(Router);

  // Objeto que vai espelhar os inputs do HTML
  usuario = {
    nome: '',
    cpf: '',
    email: '',
    senha: '',
    perfil: 'N5' // Define "N5" (Morador) como padrão para autocadastro, conforme a Matriz de Permissões
  };

  cadastrar() {
    // Endereço local da API do Spring Boot
    const url = 'http://localhost:8080/auth/register';

    // Dispara o POST enviando o objeto usuario
    this.http.post(url, this.usuario, { responseType: 'text' }).subscribe({
      next: (resposta) => {
        alert('Cadastro realizado com sucesso!');
        this.router.navigate(['/login']); // Redireciona o usuário para a tela de login
      },
      error: (erro) => {
        // Exibe o erro retornado pelo backend (Ex: "E-mail já cadastrado!")
        alert('Erro ao cadastrar: ' + (erro.error || 'Falha na conexão com o servidor.'));
      }
    });
  }
}