import {Component, input, output, signal, effect} from '@angular/core';
import {NgOptimizedImage} from '@angular/common';

@Component({
  selector: 'app-joke-categories',
  imports: [
    NgOptimizedImage
  ],
  templateUrl: './joke-categories.html',
  styleUrl: './joke-categories.scss'
})
export class JokeCategories {
  readonly logoUrl = signal('https://api.chucknorris.io/img/chucknorris_logo_coloured_small@2x.png')
  public categories = input<string[]>(['movies','animal'])
  public selectedCategory = input<string | null>(null)
  emitCategoryChange = output<string>()
  
  constructor() {
    // Reset the select element when selectedCategory changes from parent
    effect(() => {
      const category = this.selectedCategory()
      if (category === null) {
        // Reset select to first option
        const selectElement = document.querySelector('select[name="select-category"]') as HTMLSelectElement
        if (selectElement) {
          selectElement.value = ''
        }
      }
    })
  }

  handleCategoryChange(event: Event) {
    const text = (event!.target as HTMLInputElement).value
    this.emitCategoryChange.emit(text)
  }
}
