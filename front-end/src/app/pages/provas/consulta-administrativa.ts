import { DatePipe, DecimalPipe, NgTemplateOutlet } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AlertComponent, ButtonDirective, CardComponent, FieldComponent, InputDirective } from '../../design-system/components';
import { PaginationComponent } from '../../design-system/pagination';
import { TableScrollComponent } from '../../design-system/table-scroll';
import { Pagina } from '../../models/aluno';
import { Materia } from '../../models/materia';
import { Professor } from '../../models/professor';
import { LiberacaoDetalhe } from '../../models/prova';
import { Turma } from '../../models/turma';
import { ApiService } from '../../services/api.service';

interface LiberacaoAdministrativa {
  id: number;
  titulo: string;
  professor: string;
  materia: string;
  turma: Turma;
  criadoEm: string;
  disponivelEm: string;
  encerraEm: string;
}

interface ConsultaToken {
  id: number;
  carregando: boolean;
  erro?: boolean;
  token?: string | null;
}

type ConfiguracaoLiberacao = Pick<LiberacaoDetalhe,
  'titulo' | 'materia' | 'disponivelEm' | 'encerraEm' | 'duracaoMinutos' |
  'valorTotal' | 'quantidadeQuestoes' | 'assuntos' | 'configuracao' | 'composicao'>;

interface ConsultaDetalhes {
  id: number;
  carregando: boolean;
  configuracao?: ConfiguracaoLiberacao;
}

const endpoint = '/administradores/provas';

@Component({
  selector: 'app-consulta-administrativa-provas',
  imports: [DatePipe, DecimalPipe, NgTemplateOutlet, FormsModule, AlertComponent, ButtonDirective, CardComponent, FieldComponent, InputDirective,
    PaginationComponent, TableScrollComponent],
  templateUrl: './consulta-administrativa.html',
  styleUrls: ['../../design-system/list-filters.css', '../../design-system/exam-releases.css', './consulta-administrativa.css'],
})
export class ConsultaAdministrativaProvasComponent implements OnInit {
  private readonly api = inject(ApiService);
  protected readonly resultado = signal<Pagina<LiberacaoAdministrativa> | null>(null);
  protected readonly carregando = signal(false);
  protected readonly erro = signal(false);
  protected readonly consultaToken = signal<ConsultaToken | null>(null);
  protected readonly detalhe = signal<ConsultaDetalhes | null>(null);
  protected readonly professores = signal<Professor[]>([]);
  protected readonly materias = signal<Materia[]>([]);
  protected readonly carregandoOpcoes = signal(false);
  protected readonly erroOpcoes = signal(false);
  protected professorId = '';
  protected materiaId = '';
  protected dataInicial = '';
  protected dataFinal = '';
  private filtrosAplicados = new URLSearchParams();
  private tamanhoPagina = 15;

  protected get periodoInvalido() {
    return !!(this.dataInicial && this.dataFinal && this.dataInicial > this.dataFinal);
  }

  ngOnInit() {
    void this.carregar();
    void this.carregarOpcoes();
  }

  protected async carregarOpcoes() {
    this.carregandoOpcoes.set(true);
    this.erroOpcoes.set(false);
    try {
      const [professores, materias] = await Promise.all([
        this.api.get<Professor[]>('/professores'),
        this.api.get<Materia[]>('/materias'),
      ]);
      this.professores.set(professores);
      this.materias.set(materias);
    } catch {
      this.erroOpcoes.set(true);
    } finally {
      this.carregandoOpcoes.set(false);
    }
  }

  protected aplicarFiltros() {
    if (this.periodoInvalido || this.carregando()) return;
    this.filtrosAplicados = new URLSearchParams();
    for (const [nome, valor] of Object.entries({
      professorId: this.professorId, materiaId: this.materiaId, dataInicial: this.dataInicial, dataFinal: this.dataFinal,
    })) {
      if (valor) this.filtrosAplicados.set(nome, valor);
    }
    void this.carregar();
  }

  protected limparFiltros() {
    this.professorId = '';
    this.materiaId = '';
    this.dataInicial = '';
    this.dataFinal = '';
    this.aplicarFiltros();
  }

  protected async carregar(pagina = 1, tamanho = this.tamanhoPagina) {
    if (this.carregando()) return;
    this.tamanhoPagina = tamanho;
    this.consultaToken.set(null);
    this.detalhe.set(null);
    this.erro.set(false);
    this.carregando.set(true);
    try {
      const parametros = new URLSearchParams(this.filtrosAplicados);
      parametros.set('pagina', String(pagina));
      parametros.set('tamanho', String(tamanho));
      this.resultado.set(await this.api.get<Pagina<LiberacaoAdministrativa>>(
        `${endpoint}?${parametros}`,
      ));
    } catch {
      this.resultado.set(null);
      this.erro.set(true);
    } finally {
      this.carregando.set(false);
    }
  }

  protected alternarDetalhes(id: number) {
    this.consultaToken.set(null);
    if (this.detalhe()?.id === id) {
      this.detalhe.set(null);
    } else {
      void this.carregarDetalhes(id);
    }
  }

  protected nomeAssunto(dados: ConfiguracaoLiberacao, id: number) {
    return dados.assuntos.find(assunto => assunto.id === id)?.nome ?? `Assunto ${id}`;
  }

  protected async carregarDetalhes(id: number) {
    const consulta = { id, carregando: true };
    this.detalhe.set(consulta);
    try {
      const configuracao = await this.api.get<ConfiguracaoLiberacao>(`${endpoint}/${id}`);
      if (this.detalhe() === consulta) {
        this.detalhe.set({ id, carregando: false, configuracao });
      }
    } catch {
      if (this.detalhe() === consulta) {
        this.detalhe.set({ id, carregando: false });
      }
    }
  }

  protected async alternarToken(id: number) {
    if (this.consultaToken()?.id === id) {
      this.consultaToken.set(null);
      return;
    }

    const consulta = { id, carregando: true };
    this.consultaToken.set(consulta);
    try {
      const { token } = await this.api.get<{ token: string | null }>(`${endpoint}/${id}/token`);
      if (this.consultaToken() === consulta) {
        this.consultaToken.set({ id, carregando: false, token });
      }
    } catch {
      if (this.consultaToken() === consulta) {
        this.consultaToken.set({ id, carregando: false, erro: true });
      }
    }
  }
}
