import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Team } from './team';

describe('Team', () => {
  let fixture: ComponentFixture<Team>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Team] }).compileComponents();
    fixture = TestBed.createComponent(Team);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('lists every executive committee member with their office', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

    const expected: [string, string][] = [
      ['Suhas Kirani Ravindra', 'President'],
      ['Archana Subramanya', 'Vice President'],
      ['Ajay Daparthi', 'Secretary'],
      ['Abhijit Roy', 'Treasurer'],
      ['Ashwini Mathur', 'Advisor'],
      ['Chaitanya Repaka', 'Admin Committee Head'],
      ['Roshan Stephen', 'Communication Head'],
      ['Sneha Uttuwar', 'Events Committee Head'],
    ];

    expected.forEach(([name, role]) => {
      expect(text).toContain(name);
      expect(text).toContain(role);
    });
  });

  it('gives every member a photo', () => {
    const images = (fixture.nativeElement as HTMLElement).querySelectorAll('img');

    expect(images.length).toBe(8);
    images.forEach((img) => expect(img.getAttribute('alt')).toBeTruthy());
  });
});
