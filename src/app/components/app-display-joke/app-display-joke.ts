import {Component, input} from '@angular/core';
import {JokeModel} from '../../model/joke-model';
import {DatePipe, NgOptimizedImage} from '@angular/common';

@Component({
  selector: 'app-app-display-joke',
  imports: [
    NgOptimizedImage,DatePipe
  ],
  templateUrl: './app-display-joke.html',
  styleUrl: './app-display-joke.scss'
})
export class AppDisplayJoke {
  joke = input<JokeModel>()
  selectedCategory = input<string | null | undefined>()
}
