import { Component, input, output } from '@angular/core';

@Component({
  selector: 'CountrySearch',
  imports: [],
  templateUrl: './country-search-input-component.html',
})
export class CountrySearchInputComponent {
  placeholder = input('Buscar');
  onValue = output<string>();
}