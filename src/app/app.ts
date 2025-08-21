import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { NavbarComponents } from './components/navbar/navbar';  
import { HeroComponents } from './components/hero/hero';  
import { AboutComponents } from './components/about/about';  
import { FooterComponents } from './components/footer/footer';  

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponents,
    HeroComponents,
    AboutComponents,
    FooterComponents
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.less'] 
})
export class App { }