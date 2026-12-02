import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { EventDetail } from './event-detail';
import { afterEach, beforeEach, vi } from 'vitest';

/** Builds the component with :id resolved to the given value. */
async function renderWithId(id: string): Promise<ComponentFixture<EventDetail>> {
  TestBed.resetTestingModule();
  await TestBed.configureTestingModule({
    imports: [EventDetail],
    providers: [
      provideRouter([]),
      {
        provide: ActivatedRoute,
        useValue: { snapshot: { paramMap: convertToParamMap({ id }) } },
      },
    ],
  }).compileComponents();

  const fixture = TestBed.createComponent(EventDetail);
  await fixture.whenStable();
  return fixture;
}

describe('EventDetail', () => {
  it('should create', async () => {
    const fixture = await renderWithId('1');
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the real session for a known id', async () => {
    const fixture = await renderWithId('1');
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(text).toContain('Inaugural Session');
    expect(text).toContain('Bangalore, India');
    expect(text).toContain('25 July 2026');
  });

  it('lists the speakers and founding members', async () => {
    const fixture = await renderWithId('1');
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(text).toContain('Ramasuri Narayanam');
    expect(text).toContain('Ajay Daparthi');
  });

  it('shows the session photos with alt text', async () => {
    const fixture = await renderWithId('1');
    const images = (fixture.nativeElement as HTMLElement).querySelectorAll('img');

    expect(images.length).toBe(8);
    images.forEach((img) => expect(img.getAttribute('alt')).toBeTruthy());
  });

  it('hides the registration form for an event that has already happened', async () => {
    const fixture = await renderWithId('1');
    const root = fixture.nativeElement as HTMLElement;

    expect(root.querySelector('form')).toBeNull();
  });

  it('falls back to a not-found message for an unknown id', async () => {
    const fixture = await renderWithId('999');
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(text).toContain('not found');
  });

  describe('an upcoming event', () => {
    beforeEach(() => {
      vi.useFakeTimers({ toFake: ['Date'] });
      vi.setSystemTime(new Date('2026-10-01T00:00:00Z'));
    });

    afterEach(() => vi.useRealTimers());

    it('renders the session details', async () => {
      const fixture = await renderWithId('2');
      const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

      expect(text).toContain('Second Conference 2026');
      expect(text).toContain('31 October 2026');
      expect(text).toContain('2:00 PM - 6:00 PM');
      expect(text).toContain('Beyond the Code');
      expect(text).toContain('Hyderabad');
    });

    it('renders every agenda slot', async () => {
      const fixture = await renderWithId('2');
      const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

      expect(text).toContain('TED-Style Lightning Talks');
      expect(text).toContain('Keynote Speaker');
      expect(text).toContain('Networking Session');
      expect(text).toContain('5:15 - 6:00 PM');
    });

    it('links registration to the external form in a new tab', async () => {
      const fixture = await renderWithId('2');
      const root = fixture.nativeElement as HTMLElement;
      const link = root.querySelector<HTMLAnchorElement>('a[href*="forms.zohopublic.in"]');

      expect(link).not.toBeNull();
      expect(link!.getAttribute('target')).toBe('_blank');
      // rel must carry noopener, or the external page gets a handle on ours
      expect(link!.getAttribute('rel')).toContain('noopener');
    });

    it('does not render the local registration form', async () => {
      const fixture = await renderWithId('2');

      expect((fixture.nativeElement as HTMLElement).querySelector('form')).toBeNull();
    });
  });
});
