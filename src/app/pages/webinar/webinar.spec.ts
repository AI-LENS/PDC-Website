import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { WEBINAR, hasHappened, upcomingEvents } from '../../data/events';
import { Webinar } from './webinar';

async function render() {
  await TestBed.configureTestingModule({
    imports: [Webinar],
    providers: [provideRouter([])],
  }).compileComponents();
  const fixture = TestBed.createComponent(Webinar);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('Webinar registration', () => {
  const originalRegistrationUrl = WEBINAR.registrationUrl;
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-12-02T08:00:00Z'));
  });

  afterEach(() => {
    if (originalRegistrationUrl) WEBINAR.registrationUrl = originalRegistrationUrl;
    else delete WEBINAR.registrationUrl;
    vi.useRealTimers();
  });

  it('shows the confirmed schedule and speaker while registration is pending', async () => {
    delete WEBINAR.registrationUrl;
    const root = await render();
    expect(root.textContent).toContain('17 December 2026');
    expect(root.querySelector('time')?.getAttribute('datetime')).toBe('2026-12-17');
    expect(root.textContent).toContain('9:30 AM – 11:00 AM IST');
    expect(root.textContent).toContain('Dr. Ramasuri Narayanam');
    expect(root.textContent).toContain('Registration opens soon');
    expect(root.querySelector('a[data-registration]')).toBeNull();
    expect(root.querySelector('form')).toBeNull();
  });

  it('opens the configured registration form rather than collecting data locally', async () => {
    const root = await render();
    const link = root.querySelector<HTMLAnchorElement>('a[data-registration]');
    expect(link?.href).toBe('https://us06web.zoom.us/meeting/register/Um33E5CTTkmy649sa5kEgw');
    expect(link?.target).toBe('_blank');
    expect(link?.rel).toContain('noopener');
    expect(root.textContent).not.toContain('Registration opens soon');
  });

  it('closes registration after the session even when a form URL exists', async () => {
    WEBINAR.registrationUrl = 'https://example.org/webinar-registration';
    vi.setSystemTime(new Date('2026-12-17T05:30:00Z'));
    const root = await render();
    expect(root.textContent).toContain('Registration closed');
    expect(root.querySelector('a[data-registration]')).toBeNull();
  });

  it('keeps the webinar discoverable until its scheduled end in IST', () => {
    const during = new Date('2026-12-17T05:00:00Z');
    expect(hasHappened(WEBINAR, during)).toBe(false);
    expect(upcomingEvents(during)).toContain(WEBINAR);
    expect(hasHappened(WEBINAR, new Date('2026-12-17T05:30:00Z'))).toBe(true);
  });
});
