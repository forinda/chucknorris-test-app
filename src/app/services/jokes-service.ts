import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {catchError, Observable, throwError} from 'rxjs';
import {JokeModel, JokeSearchResponse} from '../model/joke-model';

@Injectable({
  providedIn: 'root'
})
export class JokesService {
  private readonly BASE_URL = 'https://api.chucknorris.io/jokes';
  private readonly http = inject(HttpClient)

  constructor() {
  }

  public getJokeCategories():Observable<string[]>{
    return this.http.get<string[]>(`${this.BASE_URL}/categories`)
      .pipe(catchError(this.handleError))
  }

  public searchJoke(searchText: string):Observable<JokeSearchResponse> {
    return this.http.get<JokeSearchResponse>(`${this.BASE_URL}/search?query=${searchText}`)
      .pipe(catchError(this.handleError))
  }

  public getRandomJokeByCategory(category: string): Observable<JokeModel> {
    return this.http.get<JokeModel>(`${this.BASE_URL}/random?category=${category}`)
      .pipe(catchError(this.handleError))
  }

  public getRandomJoke(): Observable<JokeModel> {
    return this.http.get<JokeModel>(`${this.BASE_URL}/random`)
      .pipe(catchError(this.handleError))
  }


  protected handleError(error: any) {
    console.error('An error occurred:', error);
    return throwError(() => new Error(error.message ?? 'Something bad happened; please try again later.'))
  }
}
