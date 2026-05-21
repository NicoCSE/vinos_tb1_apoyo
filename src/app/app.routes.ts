import { Routes } from '@angular/router';
import { HomeComponent } from './preservation/presentation/views/home/home';
import { NewPreservationItemComponent } from './preservation/presentation/views/new-preservation-item/new-preservation-item';
import { PageNotFoundComponent } from './shared/presentation/views/page-not-found/page-not-found';

export const routes: Routes = [

  { path: 'home', component: HomeComponent },
  { path: 'preservation/items/new', component: NewPreservationItemComponent },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', component: PageNotFoundComponent }
];
