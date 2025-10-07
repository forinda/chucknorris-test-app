import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';

import { AppDisplayJoke } from './app-display-joke';
import { JokeModel } from '../../model/joke-model';

@Component({
  template: `<app-app-display-joke [joke]="joke" [selectedCategory]="selectedCategory"></app-app-display-joke>`,
  imports: [AppDisplayJoke]
})
class TestHostComponent {
  joke: JokeModel = {
    categories: ['animal'],
    created_at: '2020-01-05 13:42:18.823766',
    icon_url: 'https://api.chucknorris.io/img/avatar/chuck-norris.png',
    id: 'test-id',
    updated_at: '2020-01-05 13:42:18.823766',
    url: 'https://api.chucknorris.io/jokes/test-id',
    value: 'Chuck Norris can divide by zero.'
  };
  selectedCategory = 'animal';
}

describe('AppDisplayJoke', () => {
  let component: AppDisplayJoke;
  let fixture: ComponentFixture<AppDisplayJoke>;
  let hostComponent: TestHostComponent;
  let hostFixture: ComponentFixture<TestHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppDisplayJoke, TestHostComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppDisplayJoke);
    component = fixture.componentInstance;
    
    hostFixture = TestBed.createComponent(TestHostComponent);
    hostComponent = hostFixture.componentInstance;
    hostFixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display joke content when joke is provided', () => {
    const compiled = hostFixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.joke-container')).toBeTruthy();
    expect(compiled.querySelector('p')?.textContent?.trim()).toBe('Chuck Norris can divide by zero.');
  });
});
