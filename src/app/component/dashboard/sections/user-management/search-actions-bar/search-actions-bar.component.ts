import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-search-actions-bar',
  imports: [],
  templateUrl: './search-actions-bar.component.html',
  styleUrl: './search-actions-bar.component.css'
})
export class SearchActionsBarComponent {
  @Output() search = new EventEmitter<Event>();
  @Output() createUser = new EventEmitter<void>();
}
