import { Component } from '@angular/core';
import { AboutusComponent } from "../aboutus/aboutus.component";
import { NewarrivalComponent } from "../newarrival/newarrival.component";
import { FeaturesComponent } from "../features/features.component";
import { ProductshowcaseComponent } from "../productshowcase/productshowcase.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [AboutusComponent, NewarrivalComponent, FeaturesComponent, ProductshowcaseComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
