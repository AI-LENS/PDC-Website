import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EVENTS, pastEvents, upcomingEvents as upcoming } from '../../data/events';

interface EventCard {
  id?: string;
  registrationPath?: string;
  name: string;
  date: string;
  venue: string;
  topic: string;
}

interface TimelineEntry {
  month: string;
  day: string;
  title: string;
  description: string;
  /** Set for real events; placeholders have no detail page to link to. */
  id?: string;
}

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  protected readonly upcomingEvents: EventCard[] = upcoming().map((event) => ({
    id: event.id,
    registrationPath: event.registrationPath,
    name: event.title,
    date: event.dateLabel,
    venue: event.venue,
    topic: event.theme ?? event.summary,
  }));

  /** Every session, newest first. */
  protected readonly timeline: TimelineEntry[] = [
    ...upcoming().map((event) => ({
      month: event.month,
      day: event.day,
      title: event.title,
      description: event.summary,
      id: event.id,
    })),
    ...pastEvents().map((event) => ({
      month: event.month,
      day: event.day,
      title: event.title,
      description: event.summary,
      id: event.id,
    })),
  ];

  /** Newest photos across all events, for the gallery strip. */
  protected readonly galleryTiles = EVENTS.flatMap((event) => event.photos).slice(0, 8);

  /** Placeholder sponsor slots. */
  protected readonly sponsors = Array.from({ length: 4 }, (_, i) => i);

  /* ---- Upcoming-events carousel ---------------------------------------- */

  private readonly perView = 3;
  protected readonly slide = signal(0);

  protected readonly maxSlide = computed(() =>
    Math.max(0, this.upcomingEvents.length - this.perView),
  );

  protected readonly offset = computed(() => `-${this.slide() * (100 / this.perView)}%`);

  protected prev(): void {
    this.slide.update((i) => (i <= 0 ? this.maxSlide() : i - 1));
  }

  protected next(): void {
    this.slide.update((i) => (i >= this.maxSlide() ? 0 : i + 1));
  }
}
