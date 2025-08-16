import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Destination} from './destination/destination';

export const routes: Routes = [
  { path: '', component: Home },
  {
    path: 'destination',
    loadComponent: () =>
      import('./destination/destination')
        .then(m => m.Destination)
  },
  { path: '**', redirectTo: '' }
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }