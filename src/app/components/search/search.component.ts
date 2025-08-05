import { ChangeDetectionStrategy, Component, input, OnDestroy, output, effect } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'search',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SearchComponent implements OnDestroy {
  searchControl = new FormControl('');
  searchChange = output<string>();
  disabled = input(false);
  private ngUnsubscribe = new Subject<void>();

  constructor() {
    this.init();
    this.watchDisabledState();
  }

  ngOnDestroy() {
    this.ngUnsubscribe.next();
    this.ngUnsubscribe.complete();
  }

  private init() {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntil(this.ngUnsubscribe)
      )
      .subscribe((value) => this.searchChange.emit(value ?? ''));
  }

  private watchDisabledState() {
    effect(() => {
      if (this.disabled()) {
        this.searchControl.disable();
      } else {
        this.searchControl.enable();
      }
    });
  }
}
