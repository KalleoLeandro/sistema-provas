import { TestBed } from '@angular/core/testing';
import { ThemeToggleComponent } from './theme-toggle';

describe('Seletor de tema', () => {
  afterEach(() => document.documentElement.removeAttribute('data-dark-theme'));

  it('inicia no tema claro e alterna o tema para toda a página', async () => {
    const root = document.documentElement;
    const fixture = TestBed.createComponent(ThemeToggleComponent);
    await fixture.whenStable();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('[role="switch"]');
    expect(button.getAttribute('aria-checked')).toBe('false');
    expect(root.hasAttribute('data-dark-theme')).toBe(false);

    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-checked')).toBe('true');
    expect(root.hasAttribute('data-dark-theme')).toBe(true);

    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-checked')).toBe('false');
    expect(root.hasAttribute('data-dark-theme')).toBe(false);
  });
});
