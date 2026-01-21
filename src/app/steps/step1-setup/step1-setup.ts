import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

export interface Location {
  id: string;
  name: string;
  fss: boolean;
  nss: boolean;
  templateFile?: File;
  transactionFile?: File;
}

@Component({
  selector: 'app-step1-setup',
  standalone: true,
  templateUrl: './step1-setup.html',
  styleUrls: ['./step1-setup.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatTableModule,
    MatButtonModule,
    MatCardModule
  ]
})
export class Step1SetupComponent implements OnInit {

  clientName = new FormControl<string>('Hospital A', { nonNullable: true });
  
  // Simple approach - individual form controls
  locationNameControl = new FormControl<string>('', { nonNullable: true });
  fssControl = new FormControl<boolean>(false, { nonNullable: true });
  nssControl = new FormControl<boolean>(false, { nonNullable: true });
  
  locations: Location[] = [];
  isAddLocationDisabled = true;

  displayedColumns: string[] = [
    'name',
    'fss',
    'nss',
    'templateFile',
    'transactionFile',
    'actions'
  ];

  constructor() {}

  ngOnInit(): void {
    // Add sample location
    this.locations = [{
      id: '1',
      name: 'Location A1',
      fss: true,
      nss: true
    }];

    // Subscribe to changes and update button state
    this.locationNameControl.valueChanges.subscribe(value => {
      this.updateButtonState(value);
    });

    // Initial button state
    this.updateButtonState(this.locationNameControl.value);
  }

  private updateButtonState(value: string): void {
    this.isAddLocationDisabled = !value || value.trim().length === 0;
  }

  addLocation(): void {
    const name = this.locationNameControl.value.trim();
    if (!name) return;

    const location: Location = {
      id: crypto.randomUUID(),
      name,
      fss: this.fssControl.value,
      nss: this.nssControl.value
    };

    this.locations = [...this.locations, location];

    // Reset form
    this.locationNameControl.setValue('');
    this.fssControl.setValue(false);
    this.nssControl.setValue(false);
  }

  removeLocation(id: string): void {
    this.locations = this.locations.filter(loc => loc.id !== id);
  }

  onFileSelect(
    event: Event,
    location: Location,
    type: 'template' | 'transaction'
  ): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];

    if (type === 'template') {
      location.templateFile = file;
    } else {
      location.transactionFile = file;
    }
  }
}
