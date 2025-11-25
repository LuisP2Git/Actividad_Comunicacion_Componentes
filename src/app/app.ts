import { Component } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { SideMenu } from './components/side-menu/side-menu';
import { HeaderBar } from './components/header-bar/header-bar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SideMenu, HeaderBar],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {

  currentSection: 'home' | 'search' | 'html' = 'home';

  constructor(private router: Router) {}

  setSection(section: 'home' | 'search' | 'html') {
    this.currentSection = section;
    this.router.navigate([section]);
  }
}
