import 'zone.js';
import { Component, inject } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { appConfig } from './app.config';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h1>Hello from {{ name }}!</h1>
    <a target="_blank" href="https://angular.dev/overview">
      Search User
    </a><br/><br/>
    <input placeholder=search [formControl]="searchControl">
    <ul>
      <li *ngFor="let user of users">
        {{ user.name }}
      </li>
    </ul>
  `,
})
export class App {
  name = 'User';
  http = inject(HttpClient);

  searchControl = new FormControl('');

  users: any[] = [];
  constructor() {
    this.searchControl.valueChanges

      .pipe(
        debounceTime(500),

        distinctUntilChanged(),

        switchMap((searchText) =>
          this.http.get<any[]>(
            `https://jsonplaceholder.typicode.com/users?q=${searchText}`
          )
        )
      )

      .subscribe((response) => {
        this.users = response;
      });
  }
}

bootstrapApplication(App, appConfig);
