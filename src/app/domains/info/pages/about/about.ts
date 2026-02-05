import { Component, signal } from '@angular/core';
import { Counter } from "../../../shared/components/counter/counter";
import { WaveAudio } from "../../components/wave-audio/wave-audio";
import { Highlight } from "@shared/directives/highlight";
import { Header } from '@shared/components/header/header';

@Component({
  selector: 'app-about',
  imports: [Counter, WaveAudio, Highlight, Header],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export default class About {

  duration = signal(1000);
  msg = signal('Hola');


  changeDuration(e: Event) {
    const input = e.target as HTMLInputElement;
    this.duration.set(input.valueAsNumber);
    console.log(this.duration());
  }

  changeMsg(e: Event) {
    const input = e.target as HTMLInputElement;
    this.msg.set(input.value);
  }
  

}
