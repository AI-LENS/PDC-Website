import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHero } from '../../shared/page-hero/page-hero';
import { upcomingEvents } from '../../data/events';

@Component({
  imports: [RouterLink, PageHero],
  selector: 'app-events',
  templateUrl: './events.html',
})
export class Events {
  protected readonly year = new Date().getFullYear();
  protected readonly events = upcomingEvents();
}
