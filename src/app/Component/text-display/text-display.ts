import { Component, input } from '@angular/core';

@Component({
  selector: 'app-text-display',
  imports: [],
  templateUrl: './text-display.html',
  styleUrl: './text-display.scss',
})
export class TextDisplay {
  textInput = input.required<string>()
  private readonly textLength = 24;
  protected textTrimmed: string[] = new Array<string>(this.textLength).fill(" ")
  protected nextIndex = 0;

  ngOnChanges() {
    let textTrimmed = this.textInput().slice(-this.textLength + 1).padEnd(this.textLength, " ")
    console.log(textTrimmed.length)
    this.nextIndex = Math.min(this.textLength - 1, this.textInput().length)
    this.textTrimmed = [...textTrimmed]
  }

}
