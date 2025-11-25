import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavigationService } from '../../services/navigation.service';

@Component({
  selector: 'app-side-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './side-menu.html',
  styleUrls: ['./side-menu.scss']
})
export class SideMenu {

  @Input() mode: 'home' | 'search' | 'html' = 'home';

  selected: string = 'Sena presentation';

  constructor(
    private nav: NavigationService,
    private router: Router
  ) {}

  navigateMain(section: 'home' | 'search' | 'html') {
    this.mode = section;
    this.router.navigate([section]);
  }

  select(option: string) {
    this.selected = option;
    this.nav.setSelected(option);
  }

}
