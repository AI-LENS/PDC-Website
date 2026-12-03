# Webinar registration page

Add `/webinar-registration` for the Beyond Models webinar from the poster shared in the project's “Create a Zoom webinar” chat. The session is on 10 December 2026, 9:30–11:00 AM IST, with Dr. Ramasuri Narayanam, Senior Research Scientist-2, Adobe Research India.

Use the existing Angular static site, Poppins typography, navy #00246c, green #147502, teal #058c8f, white #ffffff and pale blue #f4f7fc. A left-aligned introduction and speaker/session details sit beside the registration panel on desktop and stack on mobile. Include the supplied poster and its live demonstration topics.

Keep a single event record shared by the homepage, upcoming events, calendar and detail page. Link the dedicated page from the homepage and Events navigation. Prerender both the webinar landing page and its event detail route.

Continue the site's external registration pattern. A hosted form preserves the static deployment and collects registrations durably. A new local form would need a separately configured backend and is outside this change. The other chat has no registration URL: show “Registration opens soon” unless one is supplied. Never reuse the old conference form or claim a registration succeeded. Once the session ends, close registration. Use the confirmed end time with IST offset rather than midnight on the event date.

Validation: test pending, configured and ended registration states, event discovery and same-day timing; run the existing suite, production build and mobile/desktop browser checks. The existing conference registration test assumes October 2026 is still in the future; give that test an explicit clock.

## Registration activated — 3 December 2026

At the user’s request, created a normal Zoom meeting for the same session and schedule with required registration and automatic approval. Zoom saves first name, last name and email; the host can manage them under Registration → View registrants. Registration closes after the meeting date. The public form was verified in the browser. The website now links to the Zoom registration form at https://us06web.zoom.us/meeting/register/Um33E5CTTkmy649sa5kEgw and identifies the format as a Zoom meeting.

## Rescheduled — 3 December 2026

The user moved the session to 17 December 2026, keeping 9:30–11:00 AM IST. Updated the existing Zoom meeting and verified the public registration form; its registration URL is unchanged. Updated the shared website event date and end timestamp and bound the semantic date to shared event data. The original poster is retained as a source asset but no longer displayed because it advertises the superseded 10 December date.
