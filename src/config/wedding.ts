/**
 * Every couple-specific detail of the invitation lives here.
 * To reuse this template, edit this file (plus the <title>/meta tags in index.html).
 */
export const WEDDING = {
  groom: {
    firstName: 'Dinuka',
    fullName: 'Dinuka Ravindu Senanayake',
    parents: 'Mr. Ranjith Senanayake & Mrs. Kumari Senanayake',
  },
  bride: {
    firstName: 'Hiruni',
    fullName: 'Hiruni Tharushi Gunawardena',
    parents: 'Mr. Sunil Gunawardena & Mrs. Chandrika Gunawardena',
  },

  /** Local start time of the celebration (drives the countdown). */
  date: new Date('2027-12-04T18:00:00'),
  dateText: {
    weekday: 'Saturday',
    day: '04',
    month: 'December',
    year: '2027',
    long: 'December 4, 2027',
    dotted: '04 · 12 · 2027',
  },

  venue: {
    name: 'Hotel Green Court',
    hall: 'Dukes Lounge',
    city: 'Homagama',
    address: '610 Galawila Rd, Homagama',
    mapUrl: 'https://maps.app.goo.gl/7BFLMMTePfPgAyYL6',
  },

  schedule: [
    { title: 'Wedding Function', time: '6.00 PM onwards' },
    { title: 'Poruwa Ceremony', time: '6.30 PM onwards' },
  ],
  dressCode: 'Elegant / Formal Attire',
} as const;

export const COUPLE_NAMES = `${WEDDING.groom.firstName} & ${WEDDING.bride.firstName}`;
