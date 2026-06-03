import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-painel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './painel.html',
  styleUrls: ['./painel.scss']
})
export class PainelComponent implements OnInit {
  // Variáveis começam vazias ou com valores padrão de carregamento
  usuarioNome: string = 'Carregando...';
  usuarioNivel: string = 'N5 - MORADOR'; 
  usuarioUnidade: string = 'Unidade não identificada';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.decodificarTokenDoKewy();
  }

  decodificarTokenDoKewy() {
    // PROTEÇÃO PARA SSR: Se não estiver no navegador (se o window não existir), não faz nada ainda
    if (typeof window === 'undefined' || !window.localStorage) {
      this.usuarioNome = 'Acesso Anônimo';
      return;
    }

    // 1. Pega o token que o Kewy salvou no navegador após o login
    const token = localStorage.getItem('token'); 

    if (token) {
      try {
        // 2. Quebra o token nos pontos e pega a parte do meio (payload)
        const payloadBase64 = token.split('.')[1];
        
        // 3. Decodifica o Base64 para uma string de texto JSON comum
        const payloadString = atob(payloadBase64);
        
        // 4. Transforma o texto em um objeto JavaScript manipulável
        const tokenDados = JSON.parse(payloadString);

        // 5. Alimenta a tela com os dados reais do seu Java!
        this.usuarioNome = tokenDados.nome || tokenDados.sub || 'Usuário DOMUS';
        this.usuarioNivel = tokenDados.role || tokenDados.autorities || 'N5 - MORADOR';
        this.usuarioUnidade = tokenDados.unidade || 'Apartamento Vinculado';

      } catch (erro) {
        console.error('Erro ao decodificar o token JWT:', erro);
        this.usuarioNome = 'Erro no Token';
      }
    } else {
      this.usuarioNome = 'Acesso Anônimo';
    }
  }

  // Os métodos solicitarReserva(), registrarOcorrencia() e aplicarMulta() continuam exatamente iguais abaixo...
  solicitarReserva() {
    const dadosReserva = { area: 'Salão de Festas', data: '2026-06-05', hora: '19:00' };
    this.http.post('http://localhost:8080/reservas', dadosReserva).subscribe({
      next: (res) => alert('Reserva realizada com sucesso!'),
      error: (err) => {
        if (err.status === 409) alert('⚠️ Conflito: Horário ocupado! (Erro 409)');
        else alert('Erro ao conectar com o backend.');
      }
    });
  }
  registrarOcorrencia() { alert('Ocorrência enviada!'); }
  aplicarMulta() { alert('Multa aplicada!'); }
}