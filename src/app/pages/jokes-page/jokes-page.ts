import {Component, inject, OnInit, signal} from '@angular/core';
import {JokeCategories} from '../../components/joke-categories/joke-categories';
import {JokesService} from '../../services/jokes-service';
import {JokeModel} from '../../model/joke-model';
import {AppDisplayJoke} from '../../components/app-display-joke/app-display-joke';
import {FormsModule} from '@angular/forms';
import {TitleCasePipe} from '@angular/common';

@Component({
  selector: 'app-jokes-page',
  imports: [JokeCategories, AppDisplayJoke, FormsModule, TitleCasePipe],
  templateUrl: './jokes-page.html',
  styleUrl: './jokes-page.scss'
})
export class JokesPage implements OnInit {
  public readonly selectedCategory = signal<string | null>(null)
  public readonly searchText = signal<string>('')
  public readonly joke = signal<JokeModel | undefined>(undefined)
  public readonly searchResults = signal<JokeModel[]>([])
  public readonly categories = signal<string[]>([])
  public readonly isLoading = signal<boolean>(false)
  public readonly error = signal<string | null>(null)
  private readonly jokesService = inject(JokesService)

  ngOnInit(): void {
    this.jokesService.getJokeCategories().subscribe({
      next: categories => {
        this.categories.set(categories)
        // Automatically get a random joke when the app loads
        this.getJoke()
      },
      error: err => this.error.set('Failed to load categories')
    })
  }

  onCategorySelected(category: string) {
    if (!category) {
      this.selectedCategory.set(null)
      this.joke.set(undefined)
      this.searchResults.set([])
      return
    }
    
    this.selectedCategory.set(category)
    this.getJoke()
  }

  private getJoke() {
    this.isLoading.set(true)
    this.error.set(null)
    this.searchResults.set([])
    
    const category = this.selectedCategory()
    
    if (category) {
      // If a category is selected, get a random joke from that category
      this.jokesService.getRandomJokeByCategory(category).subscribe({
        next: joke => {
          this.joke.set(joke)
          this.isLoading.set(false)
        },
        error: err => {
          this.error.set('Failed to load joke from category')
          this.isLoading.set(false)
        }
      })
    } else {
      // If no category is selected, get a completely random joke
      this.jokesService.getRandomJoke().subscribe({
        next: joke => {
          this.joke.set(joke)
          this.isLoading.set(false)
        },
        error: err => {
          this.error.set('Failed to load random joke')
          this.isLoading.set(false)
        }
      })
    }
  }

  onSearchJokes() {
    const query = this.searchText().trim()
    if (!query) return
    
    this.isLoading.set(true)
    this.error.set(null)
    this.joke.set(undefined)
    
    this.jokesService.searchJoke(query).subscribe({
      next: response => {
        this.searchResults.set(response.result)
        this.isLoading.set(false)
      },
      error: err => {
        this.error.set('Failed to search jokes')
        this.isLoading.set(false)
      }
    })
  }

  onGetRandomJoke() {
    // This will get a joke based on the current category selection
    this.getJoke()
  }

  onClearCategory() {
    this.selectedCategory.set(null)
    this.getJoke()
  }

  onSelectSearchResult(joke: JokeModel) {
    this.joke.set(joke)
    this.searchResults.set([])
  }
}
