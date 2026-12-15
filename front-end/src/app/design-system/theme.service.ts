import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly dark = signal(false);
  readonly isDark = this.dark.asReadonly();

  toggle() {
    const dark = !this.dark();
    this.document.documentElement.toggleAttribute('data-dark-theme', dark);
    this.dark.set(dark);
  }
}
