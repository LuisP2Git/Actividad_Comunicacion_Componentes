import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationService } from '../../services/navigation.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],   // ← NECESARIO PARA *ngIf
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent implements OnInit {

  selectedOption = 'Sena presentation';

  constructor(private nav: NavigationService) {}

  ngOnInit() {
    this.nav.selected$.subscribe(opt => {
      this.selectedOption = opt;
    });
  }

}
