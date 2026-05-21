import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';


@Component({
  selector: 'app-page-not-found',
  standalone: true,
  imports: [MatButtonModule, RouterModule],
  templateUrl: './page-not-found.html',
  styleUrl: './page-not-found.css'
})
export class PageNotFoundComponent implements OnInit {

  attemptedUrl: string = '';

  constructor(private router: Router) {}

  ngOnInit(): void {

    this.attemptedUrl = this.router.url;
  }
}
