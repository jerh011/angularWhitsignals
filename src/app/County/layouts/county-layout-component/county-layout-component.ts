import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopMenuComponent } from "../../Components/top-menu-component/top-menu-component";

@Component({
  selector: 'app-county-layout-component',
  imports: [RouterOutlet, TopMenuComponent],
  templateUrl: './county-layout-component.html',
})
export class CountyLayoutComponent {}
