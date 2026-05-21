import { Component, OnInit, signal } from '@angular/core';
import { MatGridListModule } from '@angular/material/grid-list';
import { CellarService } from '../../../infrastructure/services/cellar';
import { Cellar } from '../../../domain/model/cellar.entity';
import { CellarSummaryComponent } from '../../components/cellar-summary/cellar-summary';


@Component({
  selector: 'app-home',
  standalone: true,

  imports: [MatGridListModule, CellarSummaryComponent],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {

  cellars = signal<Cellar[]>([]);


  constructor(private cellarService: CellarService) {}

  ngOnInit(): void {
    this.loadCellars();
  }

  private loadCellars(): void {
    this.cellarService.getAllCellars().subscribe({
      next: (data: Cellar[]) => {

        this.cellars.set(data);
      },
      error: (err) => {
        console.error('Error fetching cellars', err);
      }
    });
  }
}
