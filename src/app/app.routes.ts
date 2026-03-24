import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Tasks } from './pages/tasks/tasks';
import { Users } from './pages/users/users';
import { Settings } from './pages/settings/settings';

import { MainLayout } from './layout/main-layout/main-layout';
import { AddTask } from './pages/add-task/add-task';
import { EditTask } from './pages/edit-task/edit-task';

export const routes: Routes = [

  { path: 'login', component: Login },

  {
    path: '',
    component: MainLayout,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'tasks', component: Tasks },
      { path: 'users', component: Users },
      { path: 'settings', component: Settings },
      { path: 'add-task', component: AddTask },
      { path: 'edit-task/:id', component: EditTask },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }

];