import type { RESTCountryResponse } from "../Interfaces/rest-countries.interface";
import type { Country } from "../Interfaces/Country.interface";
export class CountryMapper {
  static mapRestCountryToCountry(restCountry: RESTCountryResponse): Country {
    return {
      cca2: restCountry.cca2,
      flag: restCountry.flag,
      flagsvg: restCountry.flags.svg,
      name: restCountry.name.common,
      capital: restCountry.capital.join(', '),
      population: restCountry.population,
    };
  }

  static mapRestCountryArrayToCountryArray(restCountries: RESTCountryResponse[]): Country[] {
    return restCountries.map(this.mapRestCountryToCountry);
  }
}