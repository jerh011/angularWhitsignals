import { Component, inject, signal } from '@angular/core';
import { CountrySearchInputComponent } from '../../Components/country-search-input-component/country-search-input.component';
import { CountryListComponents } from '../../Components/coutry-list-components/country-list.component';
import { CountryService } from '../../Services/country.service';
import { RESTCountryResponse } from '../../Interfaces/rest-countries.interface';

@Component({
  selector: 'app-by-country-page',
  imports: [CountryListComponents, CountrySearchInputComponent],
  templateUrl: './by-country-page.html',
})
export class ByCountryPage {
  countrySercice = inject(CountryService);

  isLoading = signal(false);
  isError = signal<string | null>(null);
  countries = signal<RESTCountryResponse[]>([]);

  onSearch(query: string) {
    if (this.isLoading()) return;

    this.isLoading.set(true);

    this.isError.set(null);

    this.countrySercice.searchByCapital(query).subscribe((resp) => {
      console.log(resp);
    });
  }
}
