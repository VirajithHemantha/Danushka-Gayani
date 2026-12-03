/**
 * Every couple-specific detail of the invitation lives here.
 * To reuse this template, edit this file (plus the <title>/meta tags in index.html).
 */
export const WEDDING = {
  groom: {
    firstName: 'Danushka',
    fullName: 'Danushka Withana Arachchi',
    parents: 'Mr. Withana Arachchilage Amarasinghe & Mrs. Priyaseeli Kariyawasam',
  },
  bride: {
    firstName: 'Gayani',
    fullName: 'Gayani Jayawardana',
    parents: 'Mr. Gamini Jayawardana (Late) & Mrs. Chandrika Dissanayake (Late)',
  },

  /** Local start time of the celebration (drives the countdown). */
  date: new Date('2027-01-27T09:00:00'),
  dateText: {
    weekday: 'Wednesday',
    day: '27',
    month: 'January',
    year: '2027',
    long: 'January 27, 2027',
    dotted: '27 · 01 · 2027',
  },

  venue: {
    name: 'The Pharo',
    /** Optional: leave empty if there is no hall name. */
    hall: '',
    city: 'Nittambuwa',
    address: '137 Kandy - Colombo Rd, Nittambuwa North 11880',
    image: '/images/the-pharo.jpg',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Pharo+Hotel+Nittambuwa',
  },

  schedule: [
    { title: 'Wedding Function', time: '9.00 AM onwards' },
    { title: 'Poruwa Ceremony', time: '10.00 AM onwards' },
  ],
  dressCode: 'Elegant / Formal Attire',
} as const;

export const COUPLE_NAMES = `${WEDDING.groom.firstName} & ${WEDDING.bride.firstName}`;
