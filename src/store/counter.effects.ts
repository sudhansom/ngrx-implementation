import { Actions, createEffect, ofType } from '@ngrx/effects';
import { increment, decrement, set, init } from './counter.actions';
import { switchMap, tap, withLatestFrom } from 'rxjs/operators';
import {Injectable} from '@angular/core';
import { Store } from '@ngrx/store';
import { selectCounter } from './counter.selectors';
import { of } from 'rxjs';

@Injectable()
export class CounterEffects {
    loadCount$ = createEffect(() => this.actions$.pipe(
        ofType(init),
        switchMap(() => {
            console.log('Loading counter value from localStorage');
            const storedCounter = localStorage.getItem('counter');
            const counterValue = storedCounter ? JSON.parse(storedCounter) : 0;
            return of(set({ value: counterValue }));
        })
    ));

    saveCount$ = createEffect(() => this.actions$.pipe(
        ofType(increment, decrement, set),
        withLatestFrom(this.store.select(selectCounter) ),
        tap(([action,value]) => {
            console.log(action);
            localStorage.setItem('counter', JSON.stringify(value));
        })
    ), {dispatch: false});

    constructor(private actions$: Actions, private store: Store<{ counter: number }>) {

    }
}