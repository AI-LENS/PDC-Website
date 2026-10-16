import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PageHero } from '../../shared/page-hero/page-hero';
import { findEvent, hasHappened } from '../../data/events';

@Component({
  imports: [RouterLink, PageHero],
  selector: 'app-event-detail',
  templateUrl: './event-detail.html',
})
export class EventDetail {
  private readonly route = inject(ActivatedRoute);

  /** Undefined when the id in the URL matches no published event. */
  protected readonly event = findEvent(this.route.snapshot.paramMap.get('id'));

  /** A session that has already run shows a recap instead of a booking panel. */
  protected readonly isPast = this.event ? hasHappened(this.event) : false;
}
