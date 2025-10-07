import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';

import { JokeCategories } from './joke-categories';

@Component({
  template: `<app-joke-categories [categories]="categories" (emitCategoryChange)="onCategoryChange($event)"></app-joke-categories>`,
  imports: [JokeCategories]
})
class TestHostComponent {
  categories = ['animal', 'career', 'celebrity'];
  selectedCategory = '';

  onCategoryChange(category: string) {
    this.selectedCategory = category;
  }
}

describe('JokeCategories', () => {
  let component: JokeCategories;
  let fixture: ComponentFixture<JokeCategories>;
  let hostComponent: TestHostComponent;
  let hostFixture: ComponentFixture<TestHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JokeCategories, TestHostComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JokeCategories);
    component = fixture.componentInstance;
    
    hostFixture = TestBed.createComponent(TestHostComponent);
    hostComponent = hostFixture.componentInstance;
    hostFixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display categories in select dropdown', () => {
    const compiled = hostFixture.nativeElement as HTMLElement;
    const options = compiled.querySelectorAll('option');
    
    expect(options.length).toBe(4); // 3 categories + 1 default option
    expect(options[1].textContent?.trim()).toBe('animal');
    expect(options[2].textContent?.trim()).toBe('career');
    expect(options[3].textContent?.trim()).toBe('celebrity');
  });

  it('should emit category change when selection changes', () => {
    const compiled = hostFixture.nativeElement as HTMLElement;
    const select = compiled.querySelector('select') as HTMLSelectElement;
    
    select.value = 'animal';
    select.dispatchEvent(new Event('change'));
    
    expect(hostComponent.selectedCategory).toBe('animal');
  });

  it('should display logo', () => {
    const compiled = hostFixture.nativeElement as HTMLElement;
    const img = compiled.querySelector('img');
    
    expect(img).toBeTruthy();
    expect(img?.getAttribute('alt')).toBe('Logo');
  });
});
