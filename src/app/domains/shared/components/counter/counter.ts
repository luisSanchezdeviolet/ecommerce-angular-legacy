import { Component, Input, signal, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  @Input({required: true}) duration = 0;
  @Input({required: true}) msg = '';
  counter = signal(0);
  counterRef: number | undefined;

  constructor() {
    //No async
    console.log('Constructor');
    console.log('-'.repeat(10));

  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('ngOnChanges');
    console.log('-'.repeat(10));
    console.log(changes)
    const duration = changes['duration'];
    if(duration) {
      this.doSomething();
    }
  }

  ngOnInit(): void {
    //after render
    //corre una vez
    //asnc, then subs
    console.log('ngOnInit');
    console.log('-'.repeat(10));
    console.log('duration => ', this.duration);
    console.log('msg => ', this.msg);
    this.counterRef = window.setInterval(() => {
      console.log('run interval')
      this.counter.update(statePrev => statePrev +1);
    }, 1000)

  }

  ngAfterViewInit(): void {
    //hijos ya fueron pintados
    console.log('ngAfterViewInit');
    console.log('-'.repeat(10));
    
    
  }

  ngOnDestroy(): void {
    //
    console.log('ngAfterViewInit');
    console.log('-'.repeat(10));
    window.clearInterval(this.counterRef)
    
  }

  doSomething() {
    console.log('change duration')
    //async
  }

}
