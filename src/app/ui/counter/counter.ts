import { Component, computed, input, model, output } from '@angular/core';

@Component({
  selector: 'counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class CounterComponent  {
// input-Signal: Read-only vom Parent
 public readonly initialCount = input<number>(0);
  
  // output-Signal: Emittiert Updates an Parent
  countChanged = output<number>();
  
  // model-Signal: Two-Way-Binding (read/write)
  count = model<number>(0);
  
  // computed-Signal: Abgeleitet aus count
  doubleCount = computed(() => this.count() * 2);
  
  increment() {
    const newValue = this.count() + 1;
    this.count.set(newValue);
    this.countChanged.emit(newValue);  // Für output
  }

  double() {
    this.count.update(v => v * 2);
    this.countChanged.emit(this.count());  // Für output
  }
}
