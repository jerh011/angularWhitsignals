import { Component, inject, signal } from '@angular/core';
import { CountrySearchInputComponent } from "../../Components/country-search-input-component/country-search-input.component";
import { CountryListComponents } from '../../Components/coutry-list-components/country-list.component';
import { CountryService } from '../../Services/country.service';
import { RESTCountryResponse } from '../../Interfaces/rest-countries.interface';
@Component({
  selector: 'app-by-capital-page',
  imports: [CountrySearchInputComponent, CountryListComponents],
  templateUrl: './by-capital-page.html',
})
export class ByCapitalPage {
  countryService = inject(CountryService);

  isLoading = signal(false);
  isError = signal<string | null>(null);
  countries = signal<RESTCountryResponse[]>([]);

onSearch(query: string) {
     if (this.isLoading()) return;

     this.isLoading.set(true);
     this.isError.set(null);

     this.countryService.searchByCapital(query).subscribe({
       next: (countries) => {
         this.isLoading.set(false);
         this.countries.set(countries);
       },
       error: (err) => {
         this.isLoading.set(false);
         this.countries.set([]);
         this.isError.set(err);
       },
     });
   }
}