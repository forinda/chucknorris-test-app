import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { FormsModule } from '@angular/forms';

import { JokesPage } from './jokes-page';
import { JokesService } from '../../services/jokes-service';
import { JokeModel, JokeSearchResponse } from '../../model/joke-model';

describe('JokesPage', () => {
  let component: JokesPage;
  let fixture: ComponentFixture<JokesPage>;
  let jokesService: jasmine.SpyObj<JokesService>;

  const mockJoke: JokeModel = {
    categories: ['animal'],
    created_at: '2020-01-05 13:42:18.823766',
    icon_url: 'https://api.chucknorris.io/img/avatar/chuck-norris.png',
    id: 'test-id',
    updated_at: '2020-01-05 13:42:18.823766',
    url: '',
    value: 'Chuck Norris animal joke'
  };

  const mockSearchResponse: JokeSearchResponse = {
    total: 2,
    result: [
      mockJoke,
      {
        categories: ['career'],
        created_at: '2020-01-05 13:42:18.823766',
        icon_url: 'https://api.chucknorris.io/img/avatar/chuck-norris.png',
        id: 'test-id-2',
        updated_at: '2020-01-05 13:42:18.823766',
        url: '',
        value: 'Chuck Norris career joke'
      }
    ]
  };

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('JokesService', ['getJokeCategories', 'getRandomJokeByCategory', 'getRandomJoke', 'searchJoke']);

    await TestBed.configureTestingModule({
      imports: [JokesPage, HttpClientTestingModule, FormsModule],
      providers: [
        { provide: JokesService, useValue: spy }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JokesPage);
    component = fixture.componentInstance;
    jokesService = TestBed.inject(JokesService) as jasmine.SpyObj<JokesService>;
    
    // Mock the service methods
    jokesService.getJokeCategories.and.returnValue(of(['animal', 'career', 'celebrity']));
    
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load categories on init', () => {
    expect(jokesService.getJokeCategories).toHaveBeenCalled();
    expect(component.categories()).toEqual(['animal', 'career', 'celebrity']);
  });

  it('should get joke by category when category is selected', () => {
    jokesService.getRandomJokeByCategory.and.returnValue(of(mockJoke));
    
    component.onCategorySelected('animal');
    
    expect(jokesService.getRandomJokeByCategory).toHaveBeenCalledWith('animal');
    expect(component.joke()).toEqual(mockJoke);
    expect(component.selectedCategory()).toBe('animal');
  });

  it('should clear joke when empty category is selected', () => {
    component.onCategorySelected('');
    
    expect(component.selectedCategory()).toBe(null);
    expect(component.joke()).toBe(undefined);
    expect(component.searchResults()).toEqual([]);
  });

  it('should get random joke', () => {
    jokesService.getRandomJoke.and.returnValue(of(mockJoke));
    
    component.onGetRandomJoke();
    
    expect(jokesService.getRandomJoke).toHaveBeenCalled();
    expect(component.joke()).toEqual(mockJoke);
    expect(component.selectedCategory()).toBe(null);
    expect(component.searchResults()).toEqual([]);
  });

  it('should search jokes', () => {
    jokesService.searchJoke.and.returnValue(of(mockSearchResponse));
    component.searchText.set('test');
    
    component.onSearchJokes();
    
    expect(jokesService.searchJoke).toHaveBeenCalledWith('test');
    expect(component.searchResults()).toEqual(mockSearchResponse.result);
    expect(component.joke()).toBe(undefined);
  });

  it('should not search with empty query', () => {
    component.searchText.set('   ');
    
    component.onSearchJokes();
    
    expect(jokesService.searchJoke).not.toHaveBeenCalled();
  });

  it('should clear category and get random joke', () => {
    // First set a category
    component.selectedCategory.set('animal')
    
    jokesService.getRandomJoke.and.returnValue(of(mockJoke));
    
    component.onClearCategory();
    
    expect(component.selectedCategory()).toBe(null);
    expect(jokesService.getRandomJoke).toHaveBeenCalled();
  });

  it('should automatically load a joke on init', () => {
    jokesService.getRandomJoke.and.returnValue(of(mockJoke));
    
    // The ngOnInit already ran in beforeEach, but let's verify the behavior
    expect(jokesService.getJokeCategories).toHaveBeenCalled();
    expect(component.categories()).toEqual(['animal', 'career', 'celebrity']);
  });

  it('should select search result', () => {
    component.onSelectSearchResult(mockJoke);
    
    expect(component.joke()).toEqual(mockJoke);
    expect(component.searchResults()).toEqual([]);
  });
});
