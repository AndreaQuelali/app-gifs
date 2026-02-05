import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";

interface SidemenuOption {
  label: string;
  sublabel: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'gifs-sidemenu-options',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidemenu-options.html'
})
export class SidemenuOptions {
  options: SidemenuOption[] = [
    {
      label: 'Trending',
      sublabel: 'Dashboard Overview',
      icon: 'fa-solid fa-chart-line',
      route: '/dashboard/trending'
    },
    {
      label: 'Search',
      sublabel: 'Find your favorite GIFs',
      icon: 'fa-solid fa-magnifying-glass',
      route: '/dashboard/search'
    }
  ];
 }
