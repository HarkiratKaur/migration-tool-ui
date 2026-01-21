import { Injectable } from '@angular/core';
import { MigrationProject } from '../models/migration-project.model';
import { Location } from '../models/location.model';

@Injectable({
  providedIn: 'root',
})
export class Migration {
  project: MigrationProject = {
    clientName: '',
    locations:[]
  };
  addLocation(location :Location){
    this.project.locations.push(location);
  }
  getLocations() {
    return this.project.locations;
  }
}
