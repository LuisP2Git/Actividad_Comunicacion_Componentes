import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationService } from '../../services/navigation.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './search.html',
  styleUrls: ['./search.scss']
})
export class SearchComponent implements OnInit {

  selectedOption = 'Buscar alumno';

  constructor(private nav: NavigationService) {}

  ngOnInit() {
    this.nav.selected$.subscribe(opt => {
      this.selectedOption = opt;
    });
  }

}
