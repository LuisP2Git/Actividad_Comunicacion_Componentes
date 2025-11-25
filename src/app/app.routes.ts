import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { SearchComponent } from './pages/search/search';
import { HtmlComponent } from './pages/html/html';
import { ImageViewerComponent } from './pages/image-viewer/image-viewer';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  { path: 'home', component: HomeComponent },
  { path: 'search', component: SearchComponent },
  { path: 'html', component: HtmlComponent },
  { path: 'image', component: ImageViewerComponent },
];
