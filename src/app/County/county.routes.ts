import { Routes } from "@angular/router";
import { ByCapitalPage } from "./Page/by-capital-page/by-capital-page";
import { CountyLayoutComponent } from "./layouts/county-layout-component/county-layout-component";
import { ByCountryPage } from "./Page/by-country-page/by-country-page.component";
import { ByRegionPage } from "./Page/by-region-page/by-region-page.component";
import { CountryPageComponent } from "./Page/country-page-component/country-page-component";

export const countryRoutes: Routes = [
  {
    path: '',
    // component:ByCapitalPage
    component: CountyLayoutComponent,
    children:[
        {
            path:'por-capital',
            component:ByCapitalPage
        },
        {
          path:'por-país',
          component:ByCountryPage
        },
        {
          path:'por-region',
          component:ByRegionPage
        },
        {
          path:'by/:code',
          component:CountryPageComponent
        }
    ]
  },
  {
    path:'**',
    redirectTo:'por-capital',
  }
];
export default countryRoutes;