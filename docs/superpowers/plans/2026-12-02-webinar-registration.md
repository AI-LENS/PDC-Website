# Webinar registration implementation

1. Add the confirmed webinar to shared event data, including its local registration page and explicit end timestamp. Test that it remains upcoming during the session and becomes past at its end.
2. Create the responsive webinar page with speaker details, demonstration topics, poster and pending/external/closed registration states. Test each registration state with a fixed clock.
3. Connect the route, prerendered event ID, homepage, upcoming events and desktop/mobile Events navigation to the page.
4. Fix the existing time-dependent conference test clock, run all tests and the production build, then check the built page at desktop and mobile sizes.

Registration URL remains dependent on the user's form link or completion of Zoom setup in the other chat. Do not publish or activate a fabricated form.
