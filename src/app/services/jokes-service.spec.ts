import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { JokesService } from './jokes-service';
import { JokeModel, JokeSearchResponse } from '../model/joke-model';

describe('JokesService', () => {
  let service: JokesService;
  let httpMock: HttpTestingController;
  const BASE_URL = 'https://api.chucknorris.io/jokes';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [JokesService]
    });
    service = TestBed.inject(JokesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get joke categories', () => {
    const mockCategories = ['animal', 'career', 'celebrity'];

    service.getJokeCategories().subscribe(categories => {
      expect(categories).toEqual(mockCategories);
    });

    const req = httpMock.expectOne(`${BASE_URL}/categories`);
    expect(req.request.method).toBe('GET');
    req.flush(mockCategories);
  });

  it('should get random joke', () => {
    const mockJoke: JokeModel = {
      categories: [],
      created_at: '2020-01-05 13:42:18.823766',
      icon_url: 'https://api.chucknorris.io/img/avatar/chuck-norris.png',
      id: 'test-id',
      updated_at: '2020-01-05 13:42:18.823766',
      url: '',
      value: 'Chuck Norris test joke'
    };

    service.getRandomJoke().subscribe(joke => {
      expect(joke).toEqual(mockJoke);
    });

    const req = httpMock.expectOne(`${BASE_URL}/random`);
    expect(req.request.method).toBe('GET');
    req.flush(mockJoke);
  });

  it('should get random joke by category', () => {
    const category = 'animal';
    const mockJoke: JokeModel = {
      categories: [category],
      created_at: '2020-01-05 13:42:18.823766',
      icon_url: 'https://api.chucknorris.io/img/avatar/chuck-norris.png',
      id: 'test-id',
      updated_at: '2020-01-05 13:42:18.823766',
      url: '',
      value: 'Chuck Norris animal joke'
    };

    service.getRandomJokeByCategory(category).subscribe(joke => {
      expect(joke).toEqual(mockJoke);
    });

    const req = httpMock.expectOne(`${BASE_URL}/random?category=${category}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockJoke);
  });

  it('should search jokes', () => {
    const searchText = 'test';
    const mockResult: JokeSearchResponse = {
      total: 1,
      result: [{
        categories: [],
        created_at: '2020-01-05 13:42:18.823766',
        icon_url: 'https://api.chucknorris.io/img/avatar/chuck-norris.png',
        id: 'test-id',
        updated_at: '2020-01-05 13:42:18.823766',
        url: '',
        value: 'Chuck Norris test joke'
      }]
    };

    service.searchJoke(searchText).subscribe(result => {
      expect(result).toEqual(mockResult);
    });

    const req = httpMock.expectOne(`${BASE_URL}/search?query=${searchText}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResult);
  });
});
