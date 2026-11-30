// January 2027 special: 50% off the Küche and Waschküche event spaces.
//
// Shown on the homepage, the rooms listing (callout, card badges and price
// list) and both rooms' detail pages.
//
// To end the offer: set JANUARY_OFFER_ENABLED to false and push to main. It
// does NOT expire on its own — this is a static site, so nothing changes until
// the next deploy.
export const JANUARY_OFFER_ENABLED: boolean = true;

// Ids of the discounted rooms — filenames in src/content/rooms/.
const JANUARY_OFFER_ROOMS = ['kitchen', 'laundry-room'];

export const hasJanuaryOffer = (roomId: string) =>
  JANUARY_OFFER_ENABLED && JANUARY_OFFER_ROOMS.includes(roomId);
