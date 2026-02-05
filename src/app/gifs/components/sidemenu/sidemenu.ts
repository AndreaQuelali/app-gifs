import { Component } from '@angular/core';
import { SidemenuHeader } from './sidemenu-header/sidemenu-header';
import { SidemenuOptions } from './sidemenu-options/sidemenu-options';

@Component({
  selector: 'gifs-sidemenu',
  imports: [SidemenuHeader, SidemenuOptions],
  templateUrl: './sidemenu.html'
})
export class Sidemenu { }
