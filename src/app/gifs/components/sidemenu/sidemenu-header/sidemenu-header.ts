import { Component } from '@angular/core';
import { environment } from '@envs/environment';

@Component({
  selector: 'gifs-sidemenu-header',
  imports: [],
  templateUrl: './sidemenu-header.html'
})
export class SidemenuHeader { 
  envs= environment
}
