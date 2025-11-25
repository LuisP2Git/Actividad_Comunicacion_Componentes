import { Component, OnInit  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationService } from '../../services/navigation.service';

@Component({
  selector: 'app-html',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './html.html',
  styleUrls: ['./html.scss']
})
export class HtmlComponent implements OnInit {

  selectedOption = 'Etiqueta p';

  constructor(private nav: NavigationService) {}

  ngOnInit() {
    this.nav.selected$.subscribe(opt => {
        this.selectedOption = opt;
      });
    }
}
