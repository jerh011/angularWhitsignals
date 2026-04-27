import { Component, input } from '@angular/core';
import { RESTCountryResponse } from '../../Interfaces/rest-countries.interface';

@Component({
  selector: 'CoutryList',
  imports: [],
  templateUrl: './country-list-components.html',
})
export class CountryListComponents {
  countries = input.required<RESTCountryResponse[]>();
}
