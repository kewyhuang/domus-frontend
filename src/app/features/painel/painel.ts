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
  usuarioId: number = 1; // Fallback padrão caso não ache no token (Garante o funcionamento no H2)
  usuarioNome: string = 'Carregando...';
  usuarioNivel: string = 'N5'; // Padrão da Matriz de Permissões (Morador)
  usuarioUnidade: string = 'Apartamento Padrão';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.decodificarTokenDoKewy();
  }

  decodificarTokenDoKewy() {
    if (typeof window === 'undefined' || !window.localStorage) {
      this.usuarioNome = 'Acesso Anônimo';
      return;
    }

    const token = localStorage.getItem('token'); 

    if (token) {
      try {
        const payloadBase64 = token.split('.')[1];
        const payloadString = atob(payloadBase64);
        const tokenDados = JSON.parse(payloadString);

        // Alimenta as variáveis com os dados vindos do JWT do Pierre
        this.usuarioId = tokenDados.id || 1;
        this.usuarioNome = tokenDados.nome || tokenDados.sub || 'Usuário DOMUS';
        this.usuarioNivel = tokenDados.perfil || tokenDados.role || 'N5';
        this.usuarioUnidade = tokenDados.unidade || 'Unidade 101 - Bloco A';

      } catch (erro) {
        console.error('Erro ao decodificar o token JWT:', erro);
        this.usuarioNome = 'Erro no Token';
      }
    } else {
      this.usuarioNome = 'Acesso Anônimo';
    }
  }

  // RF05: Solicitação de Reservas alinhada com os atributos da Entidade Java
  solicitarReserva() {
    const dadosReserva = { 
      local: 'Salão de Festas', 
      dataReserva: '2026-06-12', // Formato LocalDate aceito pelo Spring
      horaInicio: '19:00:00',     // Formato LocalTime
      horaFim: '22:00:00',        // Formato LocalTime
      morador: { id: this.usuarioId } // Vincula o morador atual obrigatoriamente
    };

    this.http.post('http://localhost:8080/reservas', dadosReserva).subscribe({
      next: (res) => alert('🎉 Reserva realizada com sucesso para o Salão de Festas!'),
      error: (err) => {
        if (err.status === 409) alert('⚠️ Conflito: Este local já está ocupado neste horário!');
        else alert('Erro ao registrar reserva. Verifique o console.');
      }
    });
  }

  // RF07 e RF08: Registro de Ocorrência com os novos campos de prioridade do MVP
  registrarOcorrencia() {
    const dadosOcorrencia = {
      descricao: 'Vazamento de água detectado na garagem do Bloco B.',
      prioridade: 'ALTA', // Atende ao requisito de classificação por prioridade
      morador: { id: this.usuarioId }
    };

    this.http.post('http://localhost:8080/ocorrencias', dadosOcorrencia).subscribe({
      next: (res) => alert('⚠️ Ocorrência registrada com sucesso! A administração foi notificada.'),
      error: (err) => alert('Erro ao registrar ocorrência.')
    });
  }

  // RF09: Aplicação de Multas exclusiva para a visualização do Síndico
  aplicarMulta() {
    const dadosMulta = {
      valor: 250.00,
      motivo: 'Desrespeito ao horário de silêncio após às 22h (Som alto).',
      infrator: { id: 1 } // No MVP, aplica direto para o ID do morador de testes
    };

    this.http.post('http://localhost:8080/multas', dadosMulta).subscribe({
      next: (res) => alert('🚨 Multa aplicada com sucesso e registrada no histórico financeiro!'),
      error: (err) => alert('Erro ao aplicar multa.')
    });
  }
}