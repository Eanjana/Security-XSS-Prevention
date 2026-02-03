import { Component, inject, signal } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-xss-demo',
  imports: [],
  templateUrl: './xss-demo.html',
  styleUrl: './xss-demo.scss',
})
export class XssDemo {
 // User input signal
  htmlInput = signal<string>('');

  // Inject DomSanitizer
  private sanitizer = inject(DomSanitizer);

  //holds dangerously trusted HTML
  dangerousHtml = signal<SafeHtml | null>(null);

  //misuse of DOMSanitizer
  renderWithBypass(){
    this.dangerousHtml.set(
      this.sanitizer.bypassSecurityTrustHtml(this.htmlInput())
    );
  }
}
