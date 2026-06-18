import { Component, OnInit } from '@angular/core';
import { init } from 'src/store/counter.actions';
import {Store} from '@ngrx/store';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  ngOnInit() {
    // Dispatch the loadCount action to initialize the counter value from localStorage
    this.store.dispatch(init());
  }

  constructor(private store: Store<{ counter: number }>) {}
}
