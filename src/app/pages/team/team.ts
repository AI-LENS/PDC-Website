import { Component } from '@angular/core';
import { PageHero } from '../../shared/page-hero/page-hero';

interface Person {
  name: string;
  role: string;
  /** Path under public/, or null to show the placeholder tile. */
  photo: string | null;
  bio: string;
}

@Component({
  imports: [PageHero],
  selector: 'app-team',
  templateUrl: './team.html',
})
export class Team {
  /* Members, offices and photos are taken from the "Meet the Forum Members"
     poster, in the same numbered order. Bios are placeholders. */
  protected readonly groups: { title: string; people: Person[] }[] = [
    {
      title: 'Executive committee',
      people: [
        {
          name: 'Suhas Kirani Ravindra',
          role: 'President',
          photo: 'img/team/suhas-kirani.png',
          bio: 'Short bio placeholder.',
        },
        {
          name: 'Archana Subramanya',
          role: 'Vice President',
          photo: 'img/team/archana-subramanya.png',
          bio: 'Short bio placeholder.',
        },
        {
          name: 'Ajay Daparthi',
          role: 'Secretary',
          photo: 'img/team/ajay-daparthi.png',
          bio: 'Short bio placeholder.',
        },
        {
          name: 'Abhijit Roy',
          role: 'Treasurer',
          photo: 'img/team/abhijit-roy.png',
          bio: 'Short bio placeholder.',
        },
        {
          name: 'Ashwini Mathur',
          role: 'Advisor',
          photo: 'img/team/ashwini-mathur.png',
          bio: 'Short bio placeholder.',
        },
        {
          name: 'Chaitanya Repaka',
          role: 'Admin Committee Head',
          photo: 'img/team/chaitanya-repaka.png',
          bio: 'Short bio placeholder.',
        },
        {
          name: 'Roshan Stephen',
          role: 'Communication Head',
          photo: 'img/team/roshan-stephen.png',
          bio: 'Short bio placeholder.',
        },
        {
          name: 'Sneha Uttuwar',
          role: 'Events Committee Head',
          photo: 'img/team/sneha-uttuwar.png',
          bio: 'Short bio placeholder.',
        },
      ],
    },
    // {
    //   title: 'Volunteers',
    //   people: Array.from({ length: 8 }, () => ({
    //     name: 'Name placeholder',
    //     role: 'Volunteer',
    //     photo: null,
    //     bio: '',
    //   })),
    // },
  ];
}
