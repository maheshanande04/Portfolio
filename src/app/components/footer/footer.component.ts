import { Component } from '@angular/core';
import { PORTFOLIO } from '../../data/portfolio.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly name = PORTFOLIO.name;
  readonly contact = PORTFOLIO.contact;
  readonly resume = PORTFOLIO.resume;
  readonly year = new Date().getFullYear();
}
