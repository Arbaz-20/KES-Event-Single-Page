// All event details live here — edit this file to update the website content.

export const event = {
  name: "KES Samrat",
  fullName: "KES Samrat Championship Trophy",
  organiser: "Khar Education Society",
  organiserShort: "KES",
  established: "1934",

  // Countdown target (IST). Change the time once the opening time is confirmed.
  startsAt: "2027-01-05T09:00:00+05:30",
  endsAt: "2027-01-08T23:59:59+05:30",

  dateLabel: "5th, 6th, 7th & 8th January 2027",
  days: [
    { day: "05", weekday: "Tue" },
    { day: "06", weekday: "Wed" },
    { day: "07", weekday: "Thu" },
    { day: "08", weekday: "Fri" },
  ],
  month: "January 2027",

  venue: {
    short: "Khar West, Mumbai",
    name: "Khar Education Society Junior College",
    address:
      "Swami Vivekanand Rd, Khar, Ram Krishna Nagar, Khar West, Mumbai, Maharashtra 400052",
    // Google Maps searches the address and centres the map on these coordinates.
    lat: 19.0717,
    lng: 72.8341,
    mapsQuery:
      "Khar Education Society, Swami Vivekanand Rd, Khar West, Mumbai, Maharashtra 400052",
    get mapsUrl() {
      return `https://www.google.com/maps/search/${encodeURIComponent(this.mapsQuery)}/@${this.lat},${this.lng},17z`;
    },
  },

  links: {
    register: "https://forms.gle/txz3pYtCcvcYaK9w7",
    instagram:
      "https://www.instagram.com/kesjrcollege.commerce?utm_source=qr&dmpr=cGxiNHQ3b2ZkOTk3",
    instagramHandle: "@kesjrcollege.commerce",
    facebook: "https://www.facebook.com/share/1ANbGVU39s/",
    website: "https://share.google/QF0v8nsFejRXTaQmZ",
    websiteLabel: "khareducationsociety.com",
  },

  contacts: [
    { name: "Mr. Vijay D'cunha", phone: "+91 9561379719" },
    { name: "Mr. Shashikant Kadam", phone: "+91 8828285817" },
  ],
};
