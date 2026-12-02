
import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private document = inject(DOCUMENT);

  isDarkMode = false;

  constructor() {
    const savedTheme =
      this.document.defaultView?.localStorage.getItem('darkMode');

    this.isDarkMode = savedTheme === 'true';
    this.applyTheme();
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;

    this.document.defaultView?.localStorage.setItem(
      'darkMode',
      String(this.isDarkMode)
    );

    this.applyTheme();
  }

  private applyTheme(): void {
    this.document.body.classList.toggle('dark', this.isDarkMode);
  }
}
