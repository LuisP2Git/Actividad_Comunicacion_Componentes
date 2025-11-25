import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class NavigationService {
  private selectedSubject = new BehaviorSubject<string>('Sena presentation');
  selected$ = this.selectedSubject.asObservable();

  setSelected(option: string) {
    this.selectedSubject.next(option);
  }
}
