import { Component } from '@angular/core';

import { Store } from '@ngrx/store';
import { decrement, set } from 'src/store/counter.actions';
import { increment } from 'src/store/counter.actions';

@Component({
  selector: 'app-counter-controls',
  templateUrl: './counter-controls.component.html',
  styleUrls: ['./counter-controls.component.css'],
})
export class CounterControlsComponent {
  constructor(private store: Store) {}

  increment() {
    this.store.dispatch(increment({ value: 1}));
  }

  decrement() {
    this.store.dispatch(decrement({ value: 1 }));
  }
  reset() {
    this.store.dispatch(set({value: 0}));
  }
}
