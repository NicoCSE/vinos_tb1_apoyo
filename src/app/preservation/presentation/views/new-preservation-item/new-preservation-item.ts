import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

import { CellarService } from '../../../infrastructure/services/cellar';
import { PreservationItemService } from '../../../infrastructure/services/preservation-item';
import { WineryService } from '../../../../winery/infrastructure/services/winery';
import { Cellar } from '../../../domain/model/cellar.entity';


@Component({
  selector: 'app-new-preservation-item',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatFormFieldModule,
    MatInputModule, MatSelectModule, MatButtonModule
  ],
  templateUrl: './new-preservation-item.html',
  styleUrl: './new-preservation-item.css'
})
export class NewPreservationItemComponent implements OnInit {
  preservationForm!: FormGroup;
  cellars: Cellar[] = [];
  externalWines: any[] = [];
  availableCapacity: number = 0;
  selectedCellarId: string = '';


  wineTypes: string[] = ['reds', 'whites', 'sparkling', 'rose', 'dessert', 'port'];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private cellarService: CellarService,
    private preservationService: PreservationItemService,
    private wineryService: WineryService
  ) {
    this.preservationForm = this.fb.group({
      wineType: ['', Validators.required],
      wineId: [{ value: '', disabled: true }, Validators.required],
      quantity: [{ value: 1, disabled: true }, [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {

    this.cellarService.getAllCellars().subscribe({
      next: (data) => this.cellars = data,
      error: (err) => console.error(err)
    });


    this.preservationForm.get('wineType')?.valueChanges.subscribe(type => {
      if (type) {
        this.onWineTypeSelected(type);
      }
    });
  }

  onWineTypeSelected(type: string): void {

    this.preservationForm.get('wineId')?.disable();
    this.preservationForm.get('quantity')?.disable();
    this.externalWines = [];


    this.wineryService.getWinesByType(type).subscribe(wines => {
      this.externalWines = wines;
      this.preservationForm.get('wineId')?.enable();
    });


    const matchedCellar = this.cellars.find(c =>
      c.wineType.toLowerCase() === type.toLowerCase() ||
      c.wineType.toLowerCase() + 's' === type.toLowerCase() // por si uno dice "red" y el otro "reds"
    );

    if (matchedCellar) {
      this.selectedCellarId = matchedCellar.id;


      this.preservationService.getItemsByCellarId(matchedCellar.id).subscribe(items => {
        const totalUsed = items.reduce((sum, item) => sum + item.quantity, 0);
        this.availableCapacity = matchedCellar.capacity - totalUsed;

        // Actualizamos la validación dinámica: Mínimo 1, Máximo la capacidad disponible
        const quantityControl = this.preservationForm.get('quantity');
        quantityControl?.enable();
        quantityControl?.setValidators([
          Validators.required,
          Validators.min(1),
          Validators.max(this.availableCapacity)
        ]);
        quantityControl?.updateValueAndValidity();
      });
    } else {

      this.availableCapacity = 0;
    }
  }

  onSubmit(): void {
    if (this.preservationForm.valid && this.selectedCellarId) {
      const formValue = this.preservationForm.value;
      const selectedWineData = this.externalWines.find(w => w.id === formValue.wineId);


      const newItem = {
        id: `pi-${Math.floor(Math.random() * 10000)}`,
        cellarId: this.selectedCellarId,
        wineType: formValue.wineType,
        wineId: selectedWineData.id,
        wineName: selectedWineData.wine,
        quantity: formValue.quantity,
        registeredAt: new Date().toISOString()
      };

      this.preservationService.create(newItem).subscribe({
        next: () => this.router.navigate(['/home']),
        error: (err) => console.error(err)
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/home']);
  }
}
