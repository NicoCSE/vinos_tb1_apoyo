import { Component, input, OnInit, signal, computed } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Cellar } from '../../../domain/model/cellar.entity';
import { PreservationItem } from '../../../domain/model/preservation-item.entity';
import { PreservationItemService } from '../../../infrastructure/services/preservation-item';


@Component({
  selector: 'app-cellar-summary',
  standalone: true,
  imports: [MatCardModule],
  templateUrl: './cellar-summary.html',
  styleUrl: './cellar-summary.css'
})
export class CellarSummaryComponent implements OnInit {
  cellar = input.required<Cellar>();


  items = signal<PreservationItem[]>([]);

  totalBottles = computed(() => {
    return this.items().reduce((total, item) => total + item.quantity, 0);
  });

  availableCapacity = computed(() => {
    return this.cellar().capacity - this.totalBottles();
  });

  constructor(private preservationItemService: PreservationItemService) {}

  ngOnInit(): void {
    // Al cargar la tarjeta, traemos los vinos de su respectiva bodega
    this.preservationItemService.getItemsByCellarId(this.cellar().id)
      .subscribe({
        next: (data) => this.items.set(data),
        error: (err) => console.error(err)
      });
  }
}
