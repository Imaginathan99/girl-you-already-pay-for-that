/*
 * Catalog of things people commonly pay for, and the benefits hiding inside them.
 *
 * IMPORTANT: Benefits change often. Every entry here is a starting point, not
 * a guarantee. Each item has `reviewed` (when the entry was last checked) and
 * the UI always links the user to verify with the provider.
 *
 * Benefit fields:
 *   title    short name of the perk
 *   detail   what it is
 *   how      how to actually use it
 *   cat      benefit category (see BENEFIT_CATEGORIES)
 *   kind     credit | protection | access | discount | perk
 *   value    estimated $ per year IF you use it fully (credits only), optional
 *   enroll   true if you must activate/enroll/claim before it works
 *   hidden   true if it's one most people don't know about
 */

window.BENEFIT_CATEGORIES = {
  money:         { label: "Credits & cash back",     emoji: "💸" },
  travel:        { label: "Travel",                  emoji: "✈️" },
  protection:    { label: "Insurance & protection",  emoji: "🛡️" },
  entertainment: { label: "Streaming & entertainment", emoji: "🎬" },
  food:          { label: "Food & dining",           emoji: "🍜" },
  shopping:      { label: "Shopping",                emoji: "🛍️" },
  health:        { label: "Health & wellness",       emoji: "💗" },
  learning:      { label: "Learning & reading",      emoji: "📚" },
  tech:          { label: "Tech & privacy",          emoji: "🔒" },
};

window.ITEM_CATEGORIES = {
  card:       "Credit & debit cards",
  membership: "Memberships",
  sub:        "Subscriptions",
  phone:      "Phone plans",
  life:       "Work, school & insurance",
};

window.CATALOG = [
  // ───────────────────────── CREDIT & DEBIT CARDS ─────────────────────────
  {
    id: "amex-platinum", name: "Amex Platinum", type: "card", reviewed: "2026-12",
    benefits: [
      { title: "Hotel credit", detail: "Up to $600/yr ($300 each half-year) on prepaid Fine Hotels + Resorts or The Hotel Collection bookings through Amex Travel.", how: "Book through Amex Travel and choose an FHR or Hotel Collection property.", cat: "travel", kind: "credit", value: 600 },
      { title: "Resy dining credit", detail: "Up to $100 per quarter at U.S. Resy restaurants.", how: "Enroll in the benefit, then pay with the card at any Resy-listed restaurant (you don't have to book on Resy).", cat: "food", kind: "credit", value: 400, enroll: true, hidden: true },
      { title: "Digital entertainment credit", detail: "Up to $25/month on eligible streaming and news subscriptions (e.g. Disney+, Hulu, ESPN, Peacock, Paramount+, YouTube Premium, NYT, WSJ).", how: "Enroll, then put an eligible subscription on the card.", cat: "entertainment", kind: "credit", value: 300, enroll: true },
      { title: "lululemon credit", detail: "Up to $75 per quarter at U.S. lululemon stores and online.", how: "Enroll, then shop lululemon with the card.", cat: "shopping", kind: "credit", value: 300, enroll: true },
      { title: "Uber Cash", detail: "$15/month in Uber Cash, plus a $20 bonus in December, for U.S. rides or Uber Eats.", how: "Add the card to your Uber account; Uber Cash appears automatically each month. It expires at month-end.", cat: "food", kind: "credit", value: 200 },
      { title: "Airline fee credit", detail: "Up to $200/yr on incidental fees (checked bags, seat fees) with one airline you pick.", how: "Pick your airline in your Amex account, then pay incidentals with the card.", cat: "travel", kind: "credit", value: 200, enroll: true },
      { title: "CLEAR Plus credit", detail: "Covers a CLEAR Plus membership (faster airport security).", how: "Pay for CLEAR Plus with the card.", cat: "travel", kind: "credit", value: 209 },
      { title: "Global Entry / TSA PreCheck credit", detail: "Statement credit for the application fee, once every few years.", how: "Pay the application fee with the card.", cat: "travel", kind: "credit" },
      { title: "Airport lounges", detail: "Centurion Lounges, Delta Sky Clubs (when flying Delta), Priority Pass, and more.", how: "Enroll in Priority Pass from your Amex account; show your card + boarding pass at Centurion.", cat: "travel", kind: "access", enroll: true },
      { title: "Hotel elite status", detail: "Complimentary Hilton Honors Gold and Marriott Bonvoy Gold Elite status.", how: "Enroll from the benefits page in your Amex account.", cat: "travel", kind: "access", enroll: true, hidden: true },
      { title: "Cell phone protection", detail: "Coverage for theft or damage to your phone when you pay your monthly phone bill with the card.", how: "Pay your phone bill with this card. File a claim with Amex if something happens.", cat: "protection", kind: "protection", hidden: true },
    ],
  },
  {
    id: "amex-gold", name: "Amex Gold", type: "card", reviewed: "2026-12",
    benefits: [
      { title: "Dining credit", detail: "Up to $10/month at Grubhub, The Cheesecake Factory, Goldbelly, Wine.com, and Five Guys.", how: "Enroll, then pay at one of those merchants with the card. Use it each month or lose it.", cat: "food", kind: "credit", value: 120, enroll: true },
      { title: "Uber Cash", detail: "$10/month in Uber Cash for U.S. rides or Uber Eats.", how: "Add the card to your Uber account. Expires at month-end.", cat: "food", kind: "credit", value: 120 },
      { title: "Dunkin' credit", detail: "Up to $7/month at U.S. Dunkin' locations.", how: "Enroll, then pay at Dunkin' with the card.", cat: "food", kind: "credit", value: 84, enroll: true, hidden: true },
      { title: "Resy credit", detail: "Up to $50 twice a year at U.S. Resy restaurants.", how: "Enroll, then pay with the card at a Resy-listed restaurant.", cat: "food", kind: "credit", value: 100, enroll: true },
      { title: "Baggage insurance", detail: "Coverage for lost or damaged bags when you pay for the fare with the card.", how: "Book the trip on the card.", cat: "protection", kind: "protection" },
      { title: "Purchase protection", detail: "Covers eligible items stolen or damaged shortly after purchase.", how: "File a claim with Amex.", cat: "protection", kind: "protection", hidden: true },
    ],
  },
  {
    id: "chase-sapphire-preferred", name: "Chase Sapphire Preferred", type: "card", reviewed: "2026-12",
    benefits: [
      { title: "Hotel credit", detail: "$50/yr statement credit on hotels booked through Chase Travel.", how: "Book a hotel in Chase Travel (the portal in your Chase app).", cat: "travel", kind: "credit", value: 50 },
      { title: "Free DashPass", detail: "Complimentary DoorDash DashPass membership ($0 delivery fees on eligible orders).", how: "Activate in the DoorDash app by adding the card. You must activate it yourself.", cat: "food", kind: "access", value: 120, enroll: true, hidden: true },
      { title: "Primary rental car insurance", detail: "Covers theft and collision damage on rental cars, so you can decline the rental counter's coverage.", how: "Pay for the rental with the card and decline the rental company's CDW/LDW.", cat: "protection", kind: "protection", hidden: true },
      { title: "Trip cancellation / interruption", detail: "Reimburses prepaid, non-refundable travel if your trip is cancelled or cut short for a covered reason (like illness).", how: "Pay for the trip with the card. Keep receipts.", cat: "protection", kind: "protection", hidden: true },
      { title: "Trip delay reimbursement", detail: "Pays for meals and a hotel if your flight is delayed 12+ hours or overnight.", how: "Pay for the fare with the card. Save receipts during the delay.", cat: "protection", kind: "protection", hidden: true },
      { title: "Baggage delay", detail: "Reimburses essentials (toiletries, clothes) if your bag is delayed 6+ hours.", how: "Keep receipts and the airline's delay report.", cat: "protection", kind: "protection", hidden: true },
      { title: "Extended warranty", detail: "Adds 1 extra year to eligible U.S. manufacturer warranties of 3 years or less.", how: "Buy the item with the card. Keep the receipt.", cat: "protection", kind: "protection", hidden: true },
      { title: "10% anniversary points boost", detail: "Earn bonus points equal to 10% of your total purchases each account anniversary.", how: "Automatic.", cat: "money", kind: "perk" },
      { title: "No foreign transaction fees", detail: "No extra 3% fee when you buy things abroad or from foreign websites.", how: "Use this card when traveling.", cat: "travel", kind: "perk" },
    ],
  },
  {
    id: "chase-sapphire-reserve", name: "Chase Sapphire Reserve", type: "card", reviewed: "2026-12",
    benefits: [
      { title: "Annual travel credit", detail: "$300/yr automatically applied to almost any travel purchase (flights, hotels, Uber, parking, transit).", how: "Just use the card for travel; the credit applies automatically.", cat: "travel", kind: "credit", value: 300 },
      { title: "The Edit hotel credit", detail: "Up to $500/yr ($250 each half-year) on prepaid stays of 2+ nights booked through Chase's The Edit collection.", how: "Book in Chase Travel under 'The Edit'.", cat: "travel", kind: "credit", value: 500 },
      { title: "Exclusive Tables dining credit", detail: "Up to $300/yr ($150 each half-year) at Sapphire Reserve Exclusive Tables restaurants (booked via OpenTable).", how: "Find eligible restaurants in the Chase app and pay with the card.", cat: "food", kind: "credit", value: 300, hidden: true },
      { title: "StubHub credit", detail: "Up to $300/yr ($150 each half-year) on StubHub and viagogo tickets.", how: "Activate, then buy tickets with the card.", cat: "entertainment", kind: "credit", value: 300, enroll: true, hidden: true },
      { title: "Apple TV+ and Apple Music", detail: "Complimentary subscriptions to both.", how: "Activate through your Chase account.", cat: "entertainment", kind: "access", value: 250, enroll: true, hidden: true },
      { title: "DoorDash DashPass + promos", detail: "Free DashPass plus monthly DoorDash promos.", how: "Add the card in the DoorDash app to activate.", cat: "food", kind: "access", enroll: true },
      { title: "Lyft credit", detail: "Monthly in-app Lyft credit.", how: "Add the card to Lyft.", cat: "travel", kind: "credit", enroll: true },
      { title: "Airport lounges", detail: "Priority Pass Select plus Chase Sapphire Lounges.", how: "Activate Priority Pass from your Chase account.", cat: "travel", kind: "access", enroll: true },
      { title: "Global Entry / TSA PreCheck credit", detail: "Statement credit for the application fee every few years.", how: "Pay the fee with the card.", cat: "travel", kind: "credit" },
      { title: "Primary rental car insurance", detail: "Covers theft and collision damage on rentals.", how: "Pay with the card and decline the counter's CDW/LDW.", cat: "protection", kind: "protection", hidden: true },
      { title: "Trip delay reimbursement", detail: "Pays for meals and hotel if your flight is delayed 6+ hours or overnight.", how: "Pay for the fare with the card. Keep receipts.", cat: "protection", kind: "protection", hidden: true },
    ],
  },
  {
    id: "venture-x", name: "Capital One Venture X", type: "card", reviewed: "2026-12",
    benefits: [
      { title: "Travel portal credit", detail: "$300/yr back on bookings made through Capital One Travel.", how: "Book flights, hotels, or rental cars in Capital One Travel.", cat: "travel", kind: "credit", value: 300 },
      { title: "Anniversary bonus miles", detail: "10,000 bonus miles every account anniversary (worth about $100 in travel).", how: "Automatic.", cat: "money", kind: "credit", value: 100 },
      { title: "Airport lounges", detail: "Capital One Lounges and Priority Pass.", how: "Enroll in Priority Pass from your Capital One account.", cat: "travel", kind: "access", enroll: true },
      { title: "Global Entry / TSA PreCheck credit", detail: "Statement credit for the application fee.", how: "Pay the fee with the card.", cat: "travel", kind: "credit" },
      { title: "Hertz President's Circle status", detail: "Top-tier Hertz status: upgrades and skip-the-counter.", how: "Enroll through your Capital One account.", cat: "travel", kind: "access", enroll: true, hidden: true },
      { title: "Cell phone protection", detail: "Coverage for phone theft or damage when you pay your phone bill with the card.", how: "Pay your monthly phone bill with this card.", cat: "protection", kind: "protection", hidden: true },
      { title: "Primary rental car insurance", detail: "Covers theft and collision damage on rentals.", how: "Pay with the card and decline the counter's coverage.", cat: "protection", kind: "protection", hidden: true },
    ],
  },
  {
    id: "wells-fargo", name: "Wells Fargo Active Cash / Autograph", type: "card", reviewed: "2026-12",
    benefits: [
      { title: "Cell phone protection", detail: "Up to $600 per claim (with a $25 deductible) for theft or damage, a couple of claims per year.", how: "Pay your monthly cell phone bill with this card. That's it.", cat: "protection", kind: "protection", hidden: true },
      { title: "Visa Signature Luxury Hotel Collection", detail: "Perks like room upgrades, free breakfast, and late checkout at participating luxury hotels (Autograph).", how: "Book through the Visa Signature Luxury Hotel Collection site with the card.", cat: "travel", kind: "perk", hidden: true },
      { title: "Roadside dispatch", detail: "24/7 roadside help line (you pay a set price per service call).", how: "Call the number on the back of your card.", cat: "travel", kind: "access" },
    ],
  },
  {
    id: "bofa", name: "Bank of America (any debit or credit card)", type: "card", reviewed: "2026-12",
    benefits: [
      { title: "Museums on Us", detail: "Free general admission at 200+ participating museums the first full weekend of every month (one per cardholder).", how: "Show your Bank of America card and a photo ID at the door.", cat: "entertainment", kind: "access", hidden: true },
    ],
  },
  {
    id: "visa-signature", name: "Any Visa Signature card", type: "card", reviewed: "2026-12",
    benefits: [
      { title: "Luxury Hotel Collection", detail: "Upgrades, breakfast, and late checkout at participating hotels when you book through Visa.", how: "Book on the Visa Signature Luxury Hotel Collection site.", cat: "travel", kind: "perk", hidden: true },
      { title: "Visa concierge", detail: "Free 24/7 concierge for reservations, gift ideas, and travel help.", how: "Call the number on the back of your card and ask for the concierge.", cat: "travel", kind: "access", hidden: true },
    ],
  },
  {
    id: "mc-world-elite", name: "Any Mastercard World Elite card", type: "card", reviewed: "2026-12",
    benefits: [
      { title: "ID Theft Protection", detail: "Identity monitoring and resolution help if your identity is stolen.", how: "Enroll on Mastercard's ID Theft Protection site.", cat: "tech", kind: "protection", enroll: true, hidden: true },
      { title: "Priceless experiences", detail: "Access to special events and experiences for Mastercard holders.", how: "Browse the Priceless site and book with the card.", cat: "entertainment", kind: "access" },
      { title: "Concierge", detail: "Free 24/7 concierge service.", how: "Call the number on the back of your card.", cat: "travel", kind: "access", hidden: true },
    ],
  },

  // ───────────────────────── MEMBERSHIPS ─────────────────────────
  {
    id: "amazon-prime", name: "Amazon Prime", type: "membership", reviewed: "2026-12",
    benefits: [
      { title: "Unlimited photo storage", detail: "Amazon Photos: unlimited full-resolution photo storage plus 5 GB of video.", how: "Download the Amazon Photos app and turn on auto-backup. Could replace a paid photo storage plan.", cat: "tech", kind: "access", hidden: true },
      { title: "Prime Video", detail: "Streaming movies and shows (with ads unless you pay extra).", how: "Open the Prime Video app.", cat: "entertainment", kind: "access" },
      { title: "Amazon Music Prime", detail: "Ad-free music and podcasts (shuffle-focused catalog).", how: "Open the Amazon Music app.", cat: "entertainment", kind: "access" },
      { title: "Prime Reading", detail: "A rotating library of free ebooks, magazines, and comics.", how: "Find 'Prime Reading' in the Kindle app or store.", cat: "learning", kind: "access", hidden: true },
      { title: "Prime Gaming", detail: "Free games and in-game content every month.", how: "Link your account on the Prime Gaming site.", cat: "entertainment", kind: "access", hidden: true },
      { title: "Share with another adult", detail: "Amazon Household lets you share many Prime benefits with one other adult for free.", how: "Set up Amazon Household in your account settings.", cat: "money", kind: "perk", hidden: true },
      { title: "Whole Foods deals", detail: "Prime-member prices and extra discounts at Whole Foods.", how: "Scan the code in the Amazon or Whole Foods app at checkout.", cat: "food", kind: "discount" },
      { title: "Grubhub+ membership", detail: "Prime members can get Grubhub+ ($0 delivery fees on eligible orders) at no extra cost.", how: "Claim it from Amazon's Grubhub page.", cat: "food", kind: "access", enroll: true, hidden: true },
      { title: "Prescription savings", detail: "Prime Rx discounts on medications, plus the RxPass add-on for common generics.", how: "Check prices on Amazon Pharmacy.", cat: "health", kind: "discount", hidden: true },
    ],
  },
  {
    id: "costco", name: "Costco", type: "membership", reviewed: "2026-12",
    benefits: [
      { title: "Free tire services", detail: "Free rotation, balancing, flat repair, and nitrogen fills for the life of tires bought at Costco.", how: "Drive in to the Costco Tire Center.", cat: "shopping", kind: "perk", hidden: true },
      { title: "Extra warranty on electronics", detail: "Costco Concierge: free tech support and an extended warranty (2 years) on TVs, computers, and major appliances.", how: "Call Costco Concierge Services with your membership number.", cat: "protection", kind: "protection", hidden: true },
      { title: "Generous returns", detail: "Return most items anytime if you're unsatisfied (electronics: 90 days).", how: "Bring the item to the membership counter.", cat: "shopping", kind: "perk" },
      { title: "Free hearing tests", detail: "Free hearing evaluations at Costco Hearing Aid Centers.", how: "Book an appointment at your warehouse.", cat: "health", kind: "access", hidden: true },
      { title: "Costco Travel", detail: "Vacation packages, rental cars, and cruises, often with extra perks (and Executive rewards).", how: "Search on Costco Travel.", cat: "travel", kind: "discount", hidden: true },
      { title: "Executive 2% reward", detail: "Executive members get 2% back on most purchases (up to an annual cap).", how: "Automatic; you get a reward certificate each year.", cat: "money", kind: "credit" },
    ],
  },
  {
    id: "walmart-plus", name: "Walmart+", type: "membership", reviewed: "2026-12",
    benefits: [
      { title: "Free streaming", detail: "Choose Paramount+ Essential or Peacock Premium, included. You can switch every 90 days.", how: "Link it in the Walmart+ section of your account.", cat: "entertainment", kind: "access", enroll: true, hidden: true },
      { title: "Gas discount", detail: "Save on fuel at Exxon, Mobil, Walmart, and Murphy stations.", how: "Use the Walmart app at the pump.", cat: "money", kind: "discount", hidden: true },
      { title: "Free delivery & shipping", detail: "Free delivery on qualifying orders and free shipping with no minimum.", how: "Order through the Walmart app.", cat: "shopping", kind: "perk" },
    ],
  },
  {
    id: "aaa", name: "AAA", type: "membership", reviewed: "2026-12",
    benefits: [
      { title: "Roadside assistance", detail: "Towing, jump starts, lockout help, and fuel delivery. Covers you in any car, even as a passenger.", how: "Call AAA or use the AAA app.", cat: "travel", kind: "access" },
      { title: "Passport photos", detail: "Free or discounted passport photos at many AAA branches.", how: "Check your local club's branch services.", cat: "travel", kind: "discount", hidden: true },
      { title: "Hertz young-driver fee waived", detail: "Hertz waives the under-25 fee for AAA members aged 20-24, plus discounts for everyone.", how: "Book with your AAA discount code.", cat: "travel", kind: "discount", hidden: true },
      { title: "Hotel & retail discounts", detail: "Discounts at hotels, restaurants, and retailers.", how: "Ask for the AAA rate or check the AAA discounts site.", cat: "shopping", kind: "discount" },
      { title: "Notary & DMV services", detail: "Some clubs offer free notary service and DMV tasks at their branches.", how: "Check your local club's site. Varies by club.", cat: "money", kind: "perk", hidden: true },
    ],
  },
  {
    id: "rei", name: "REI Co-op", type: "membership", reviewed: "2026-12",
    benefits: [
      { title: "Annual member reward", detail: "A yearly reward based on eligible full-price purchases.", how: "Automatic; spend it in store or online.", cat: "money", kind: "credit" },
      { title: "Rental & class discounts", detail: "Member pricing on gear rentals, classes, and trips.", how: "Log in when booking.", cat: "shopping", kind: "discount", hidden: true },
      { title: "Used gear trade-in", detail: "Trade in used gear for REI credit.", how: "Bring gear to a store.", cat: "shopping", kind: "perk", hidden: true },
    ],
  },
  {
    id: "planet-fitness", name: "Planet Fitness Black Card", type: "membership", reviewed: "2026-12",
    benefits: [
      { title: "Free guest every visit", detail: "Bring one guest free each time you go.", how: "Check in your guest at the front desk.", cat: "health", kind: "perk", hidden: true },
      { title: "Any location", detail: "Use any Planet Fitness, anywhere.", how: "Check in with the app.", cat: "health", kind: "access" },
      { title: "Massage chairs & tanning", detail: "HydroMassage, massage chairs, and tanning included.", how: "Ask the front desk.", cat: "health", kind: "access" },
      { title: "PF Perks", detail: "Member discounts at partner brands.", how: "Open Perks in the PF app.", cat: "shopping", kind: "discount", hidden: true },
    ],
  },
  {
    id: "library", name: "Public library card", type: "membership", reviewed: "2026-12",
    benefits: [
      { title: "Free ebooks & audiobooks", detail: "Libby (and often Hoopla) for free ebooks and audiobooks.", how: "Download Libby and add your card. Could replace Audible.", cat: "learning", kind: "access", hidden: true },
      { title: "Free movies & shows", detail: "Kanopy and/or Hoopla stream films, docs, and TV for free.", how: "Sign up on Kanopy with your library card.", cat: "entertainment", kind: "access", hidden: true },
      { title: "Free museum passes", detail: "Many libraries lend free passes to museums, zoos, and state parks.", how: "Search your library's site for 'museum passes'.", cat: "entertainment", kind: "access", hidden: true },
      { title: "Online courses", detail: "Many libraries offer free LinkedIn Learning, language apps, or Creativebug.", how: "Check your library's 'digital resources' page.", cat: "learning", kind: "access", hidden: true },
      { title: "News subscriptions", detail: "Some libraries give free digital access to the NYT, WSJ, or Consumer Reports.", how: "Check your library's 'digital resources' page.", cat: "learning", kind: "access", hidden: true },
      { title: "Library of Things", detail: "Some libraries lend tools, instruments, cake pans, and more.", how: "Search your library's catalog. Varies by library.", cat: "shopping", kind: "perk", hidden: true },
    ],
  },

  // ───────────────────────── SUBSCRIPTIONS ─────────────────────────
  {
    id: "spotify", name: "Spotify Premium", type: "sub", reviewed: "2026-12",
    benefits: [
      { title: "Audiobook hours", detail: "15 hours of audiobook listening per month (Individual, and the plan manager on Duo/Family).", how: "Search for any audiobook in Spotify and press play.", cat: "learning", kind: "access", hidden: true },
      { title: "Hulu with Student plan", detail: "Spotify Premium Student includes Hulu (with ads).", how: "Activate Hulu from your Spotify account page.", cat: "entertainment", kind: "access", enroll: true, hidden: true },
    ],
  },
  {
    id: "youtube-premium", name: "YouTube Premium", type: "sub", reviewed: "2026-12",
    benefits: [
      { title: "YouTube Music Premium", detail: "Full ad-free music streaming is included. You may not need Spotify too.", how: "Download the YouTube Music app.", cat: "entertainment", kind: "access", hidden: true },
      { title: "Background play & downloads", detail: "Keep videos playing with the screen off, and download for offline.", how: "Automatic in the YouTube app.", cat: "entertainment", kind: "perk" },
    ],
  },
  {
    id: "netflix", name: "Netflix", type: "sub", reviewed: "2026-12",
    benefits: [
      { title: "Netflix Games", detail: "Mobile and TV games with no ads or in-app purchases, included with every plan.", how: "Find the Games tab in the Netflix app.", cat: "entertainment", kind: "access", hidden: true },
    ],
  },
  {
    id: "icloud-plus", name: "iCloud+", type: "sub", reviewed: "2026-12",
    benefits: [
      { title: "Hide My Email", detail: "Create unlimited random email addresses that forward to you, to fight spam.", how: "Settings → your name → iCloud → Hide My Email.", cat: "tech", kind: "access", hidden: true },
      { title: "Private Relay", detail: "Hides your IP address when browsing in Safari (VPN-like).", how: "Settings → your name → iCloud → Private Relay.", cat: "tech", kind: "access", hidden: true },
      { title: "Custom email domain", detail: "Use your own domain (you@yourname.com) with iCloud Mail.", how: "Set it up at icloud.com under Custom Email Domain.", cat: "tech", kind: "access", hidden: true },
      { title: "Share storage with family", detail: "Share your storage plan with up to 5 family members.", how: "Turn on Family Sharing.", cat: "money", kind: "perk", hidden: true },
    ],
  },
  {
    id: "uber-one", name: "Uber One", type: "sub", reviewed: "2026-12",
    benefits: [
      { title: "Uber Cash back on rides", detail: "Earn Uber Cash back on eligible rides.", how: "Automatic.", cat: "money", kind: "credit" },
      { title: "$0 delivery fee", detail: "$0 delivery fee on eligible Uber Eats orders over the minimum.", how: "Look for the Uber One badge in Uber Eats.", cat: "food", kind: "perk" },
    ],
  },
  {
    id: "dashpass", name: "DoorDash DashPass", type: "sub", reviewed: "2026-12",
    benefits: [
      { title: "$0 delivery fees", detail: "$0 delivery and lower service fees on eligible orders.", how: "Automatic. Check first: you might get DashPass free from a Chase card.", cat: "food", kind: "perk", hidden: true },
    ],
  },

  {
    id: "instacart-plus", name: "Instacart+", type: "sub", reviewed: "2026-12",
    benefits: [
      { title: "Free Peacock Premium", detail: "Peacock Premium (with ads) is included with Instacart+ at no extra cost.", how: "Activate it from the Instacart+ section of your Instacart account, then sign in to Peacock.", cat: "entertainment", kind: "access", enroll: true, hidden: true },
      { title: "Share with your household", detail: "Add another person in your household to your membership so they get the benefits too.", how: "Instacart app → Account → Instacart+ → invite a household member.", cat: "money", kind: "perk", enroll: true, hidden: true },
      { title: "Credit back on pickup orders", detail: "Earn Instacart credits back on eligible pickup orders.", how: "Choose Pickup instead of Delivery at checkout. Credits apply to future orders.", cat: "money", kind: "credit", hidden: true },
      { title: "$0 delivery fees", detail: "$0 delivery fee and lower service fees on orders over the minimum (usually $35).", how: "Automatic at checkout. Combine small orders to clear the minimum.", cat: "food", kind: "perk" },
      { title: "Member-only deals", detail: "Extra discounts and promos only for Instacart+ members.", how: "Look for the Instacart+ deal tags while you shop.", cat: "shopping", kind: "discount" },
    ],
  },

  // ───────────────────────── PHONE PLANS ─────────────────────────
  {
    id: "t-mobile", name: "T-Mobile", type: "phone", reviewed: "2026-12",
    benefits: [
      { title: "Streaming included", detail: "Netflix, Apple TV+, and/or Hulu are included on many plans.", how: "Check the 'Benefits' section of the T-Life app. Depends on your plan.", cat: "entertainment", kind: "access", enroll: true, hidden: true },
      { title: "Free MLB.TV", detail: "A free MLB.TV season, offered most years.", how: "Claim it in the T-Life app before Opening Day.", cat: "entertainment", kind: "access", enroll: true, hidden: true },
      { title: "T-Mobile Tuesdays", detail: "Weekly freebies and deals.", how: "Open the T-Life app on Tuesdays.", cat: "shopping", kind: "discount" },
      { title: "International data", detail: "Data and texting in 215+ countries at no extra cost on many plans.", how: "Automatic when you travel. Check your plan.", cat: "travel", kind: "perk", hidden: true },
      { title: "In-flight Wi-Fi", detail: "Free in-flight Wi-Fi or texting on many U.S. flights.", how: "Connect to the airline's Wi-Fi and pick T-Mobile.", cat: "travel", kind: "perk", hidden: true },
    ],
  },

  // ───────────────────────── WORK, SCHOOL & INSURANCE ─────────────────────────
  {
    id: "employer", name: "Employer benefits", type: "life", reviewed: "2026-12",
    benefits: [
      { title: "Free therapy sessions (EAP)", detail: "Most employers' Employee Assistance Programs include several free, confidential counseling sessions.", how: "Search your HR portal for 'EAP'. Your boss is not told.", cat: "health", kind: "access", hidden: true },
      { title: "401(k) match", detail: "Free money if you contribute enough to get the full match.", how: "Check your plan's match % and contribute at least that much.", cat: "money", kind: "credit", hidden: true },
      { title: "Employee discount portal", detail: "Discounts on tickets, travel, electronics, and more.", how: "Search your HR portal for 'perks' or 'discounts'.", cat: "shopping", kind: "discount", hidden: true },
      { title: "Phone plan discount", detail: "Many carriers give discounts to employees of large companies.", how: "Check your carrier's 'work perks' page with your work email.", cat: "money", kind: "discount", hidden: true },
      { title: "Learning & tuition", detail: "Tuition reimbursement, LinkedIn Learning, or Udemy access.", how: "Check your HR portal.", cat: "learning", kind: "access", hidden: true },
      { title: "Pre-tax accounts", detail: "FSA/HSA and commuter benefits let you pay with pre-tax money.", how: "Enroll during open enrollment (or after a life event).", cat: "money", kind: "perk", enroll: true },
    ],
  },
  {
    id: "health-insurance", name: "Health insurance", type: "life", reviewed: "2026-12",
    benefits: [
      { title: "$0 preventive care", detail: "Most plans cover preventive care (annual physical, many screenings, vaccines) at no cost in-network.", how: "Book your annual physical and say it's preventive.", cat: "health", kind: "access", hidden: true },
      { title: "24/7 nurse line", detail: "Free phone line to talk to a nurse anytime.", how: "Find the number on your insurance card or app.", cat: "health", kind: "access", hidden: true },
      { title: "Gym & wellness discounts", detail: "Many plans offer gym membership discounts or fitness programs.", how: "Search your insurer's member site for 'fitness' or 'discounts'.", cat: "health", kind: "discount", hidden: true },
    ],
  },
  {
    id: "renters-insurance", name: "Renters / homeowners insurance", type: "life", reviewed: "2026-12",
    benefits: [
      { title: "Covers your stuff away from home", detail: "Personal property coverage usually applies worldwide, like a laptop stolen from your car or hotel.", how: "File a claim with a police report. Check your deductible first.", cat: "protection", kind: "protection", hidden: true },
      { title: "Hotel costs if your home is unlivable", detail: "Additional living expenses coverage pays for a place to stay after a covered event (like a fire).", how: "Call your insurer right away.", cat: "protection", kind: "protection", hidden: true },
    ],
  },
  {
    id: "student", name: "Student (.edu email)", type: "life", reviewed: "2026-12",
    benefits: [
      { title: "GitHub Student Developer Pack", detail: "Free access to lots of developer tools and services.", how: "Apply on GitHub Education with your school email.", cat: "tech", kind: "access", enroll: true, hidden: true },
      { title: "Microsoft 365", detail: "Many schools give students Microsoft 365 for free.", how: "Sign in at Microsoft's education page with your school email.", cat: "tech", kind: "access", hidden: true },
      { title: "Apple education pricing", detail: "Discounts on Macs and iPads.", how: "Shop Apple's Education Store.", cat: "shopping", kind: "discount" },
      { title: "Prime Student & Spotify Student", detail: "Discounted Prime and Spotify Premium Student (which includes Hulu).", how: "Sign up with your school email.", cat: "entertainment", kind: "discount", hidden: true },
    ],
  },
];
