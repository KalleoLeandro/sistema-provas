import { Component, inject } from '@angular/core';
import { ThemeService } from './theme.service';

@Component({
  selector: 'visual-theme-toggle',
  template: `
    <button type="button" role="switch" aria-label="Tema escuro"
      [attr.aria-checked]="theme.isDark()" (click)="theme.toggle()">
      <span class="indicador" aria-hidden="true"></span>
      <span class="icone sol" aria-hidden="true">☀︎</span>
      <span class="icone lua" aria-hidden="true">☾</span>
    </button>
  `,
  styles: `
    :host { display: inline-flex; flex-shrink: 0; }
    button {
      position: relative;
      display: grid;
      grid-template-columns: repeat(2, 24px);
      align-items: center;
      width: 56px;
      height: 32px;
      padding: 3px;
      border: 1px solid var(--cor-edicao-borda);
      border-radius: 999px;
      background: var(--cor-info-fundo);
      color: var(--cor-info);
    }
    button:hover { background: var(--cor-info-hover); }
    .indicador {
      position: absolute;
      inset: 3px auto 3px 3px;
      width: 24px;
      border-radius: 50%;
      background: var(--cor-primaria);
      box-shadow: var(--sombra-cartao);
      transition: transform .18s ease;
    }
    .icone {
      position: relative;
      font: 18px/1 'Segoe UI Symbol', sans-serif;
      text-align: center;
    }
    [aria-checked="false"] .sol,
    [aria-checked="true"] .lua { color: var(--cor-sobre-primaria); }
    [aria-checked="true"] .indicador { transform: translateX(24px); }
    @media (prefers-reduced-motion: reduce) {
      .indicador { transition: none; }
    }
  `,
})
export class ThemeToggleComponent {
  protected readonly theme = inject(ThemeService);
}
