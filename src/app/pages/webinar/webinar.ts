import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WEBINAR, hasHappened } from '../../data/events';

@Component({
  selector: 'app-webinar',
  imports: [RouterLink],
  templateUrl: './webinar.html',
})
export class Webinar {
  protected readonly webinar = WEBINAR;
  // Evaluate on rendering too, so a prerendered page updates after hydration.
  protected get isPast(): boolean {
    return hasHappened(this.webinar);
  }
}
