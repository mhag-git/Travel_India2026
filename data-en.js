"use strict";

// English display content only. Dates, flight numbers, links and map targets stay in data.js.
window.TRIP_EN = {
  sources: {
    excel: { title: "Itinerary spreadsheet", kind: "Reviewed locally", note: "Daily route and accommodation names. The original file is not published." },
    confirmation: { title: "Flight confirmations", kind: "Reviewed locally", note: "Booking details from the supplied documents; not live flight information." },
    "return-confirmation": { title: "Replacement Kochi–Frankfurt itinerary", kind: "Reviewed locally on 3 Dec 2026", note: "The new Air India booking via New Delhi replaces the cancelled return via Kuwait. The original, containing personal data, is not published." },
    "return-train": { title: "DB ticket Frankfurt Airport–Stuttgart", kind: "Reviewed locally on 5 Dec 2026", note: "Booked train and reservation from the ticket; not a live timetable. The original, containing personal data, is not published." },
    "flightstats-ai2638": { title: "FlightStats · Air India AI 2638", note: "On 14 Dec, FlightStats showed the 11–16 Dec schedule as Kochi 06:05 → Delhi 09:10. FlightStats provides status data only within three days before/after today; 1 Jan 2027 is unavailable. This confirms neither the individual booking nor the 1 January flight." },
    "flightstats-ai2029": { title: "FlightStats · Air India AI 2029", note: "On 14 Dec, FlightStats showed the 11–16 Dec schedule as Delhi 12:40 → Frankfurt 18:55. This differs from the replacement itinerary for 1 Jan (12:55 → 18:45). FlightStats limits status data to three days before/after today and cannot confirm 1 January. Official Air India pages were unavailable; check the individual booking directly." },
    "airindia-schedule": { title: "Air India · official flight schedule", note: "Date-specific searches: AI 2028 FRA–BOM on 3 December 2026, 20:20–09:25 on 4 December, Terminal 1 → 2; AI 2841 BOM–GOI on 4 December 2026, 11:30–12:40, departing Terminal 2. All times local. Public schedule, not confirmation of your individual booking or live flight status." },
    "lufthansa-status": { title: "Lufthansa · timetable & flight status", note: "Flight status is available five days in advance; only through 2 December 2026 on the research date. LH 115 on 3 December has not been reconfirmed." },
    "indigo-schedule": { title: "IndiGo · official flight schedule", note: "GOI–BLR and BLR–COK searches returned no usable schedule results. This is not evidence of cancellation. Conflicting third-party times have not been adopted; neither travel-date flight has been reconfirmed." },
    owner: { title: "Confirmed by the travellers", kind: "18 Oct 2026", note: "Stay dates confirmed; all accommodation, the boat night and ground transfers arranged. Some details remain outstanding." },
    kochi: { note: "Local information on history, sights and ferries." },
    munnar: { note: "Tea growing, the Tea Museum, Eravikulam and Mattupetty." },
    periyar: { title: "Periyar Tiger Reserve · official portal", note: "Official booking portal for boat trips and nature programmes. Specific dates and age limits are not confirmed." },
    alappuzha: { note: "Backwaters, houseboats, village visits and canals." },
    goa: { note: "Official tourism portal. Excursions in this guide are our own suggestions, not confirmed tour operator offers." },
    bengaluru: { note: "Official state tourism portal. Opening hours for the suggested city sights have not been verified." },
    abad: { note: "Official accommodation website: heritage hotel in Fort Kochi with Food Mill restaurant; does not confirm what your booking includes." },
    reen: { note: "Official accommodation website: property in a plantation setting. Booked room category unknown." },
    kyna: { note: "Official accommodation website: Kainakary on Vembanad Lake." },
    flora: { note: "Official website describes the location opposite Kochi airport and airport transfers; explicitly confirm your own transfer." },
    "chef-pillai": { note: "The official hotel website confirms Restaurant Chef Pillai at Le Méridien Kochi in Maradu and its South Indian cuisine." },
    meen: { note: "Restaurant directory: third floor, Forum Mall, Nettoor / Marad, Kochi. Not operator confirmation of current availability." },
    "united-coconut": { note: "Restaurant directory: fourth floor, Centre Square Mall, Rajaji Junction, MG Road, Kochi; Kerala and South Indian food." },
    "paragon-menu": { title: "Paragon · food & menu", note: "Official website: Malabar cuisine, biriyani, fish dishes and vegetarian dishes. Menus may differ by branch." },
    "paragon-locations": { title: "Paragon · Kochi branches", note: "Official contact page lists Fort Paragon at the Cochin Club, St. Francis Church Road, Fort Kochi, and Paragon Lulu Mall Cochin in Edappally." },
    salkara: { title: "Salkara · Malabar cuisine", note: "Official website of Paragon Group brand Salkara (recommended as “Salkaara”). The Athani branch is not separately confirmed there." },
    "salkara-athani": { note: "Restaurant directory lists National Highway 544 / Airport Road, Athani, and links to Salkara as the operator website. Confirm the branch before travelling." },
    arippa: { note: "Restaurant directory for the Mahatma Gandhi Road branch in Ernakulam South; mentions Kerala porotta, curries and biriyani. Not an official menu." },
    palaaram: { title: "Palaaram · food & branches", note: "Official website: Malabar cuisine, traditional snacks and sweets; branches in Kadavanthra (Jawahar Nagar), Kakkanad and North Paravur." },
    nuvrah: { title: "Nuvrah · official store", note: "Operator website lists 12, Kasturba Cross Road, Shanthala Nagar, Ashok Nagar, Bengaluru 560001. Multi-designer fashion, occasion wear, jewellery and accessories; ask about stock and consultations before visiting." },
    saundh: { note: "Official branch page confirms Shop No. 171, Commercial Street, Bengaluru, Karnataka 560001. Do not confuse it with the other Bengaluru branches." },
    "commercial-street": { title: "Commercial Street · shopping area", note: "Private shopping directory, not a tourism authority: Commercial Street, Tasker Town, Shivajinagar, Bengaluru 560001. “Commercial Road” is interpreted here as probably meaning Commercial Street. Travel times, prices and opening hours from this directory are not used." },
    "fitness-dna": { title: "DNA Health & Fitness · HYROX", note: "In a post dated 30 April 2025, the gym calls itself an official HYROX training club. Confirm its current affiliation, classes and guest access beforehand." },
    "fitness-dna-map": { title: "DNA Health & Fitness · map search", note: "Google Maps lists DNA Building, Rawanfond Circle, Margao, and +91 79729 16974. Check opening hours and contact details before visiting." },
    "fitness-dragon": { title: "Dragon Fitness · Canacona", note: "The operator lists weights, cardio and day/week passes. Round-the-clock access is for members; CrossFit or HYROX is not confirmed." },
    "fitness-ojasvin": { title: "CrossFit · Ojasvin CrossFit", note: "Listed in the official CrossFit directory with an address in Judicial Layout, Yelahanka, and contact details. Ask the gym about class times and guest access." },
    "fitness-boxinn": { title: "BOX INN · training", note: "The operator advertises CrossFit and HYROX training plus open gym. Official affiliation has not been confirmed; ask about guest prices and conditions." },
    "fitness-boxinn-map": { title: "BOX INN · map search", note: "Map listing: Royalmart Building, Susheelamma Layout, Puttenahalli, Yelahanka. Confirm the location with the gym before travelling." },
    "fitness-cfc": { title: "Combat Fitness Cult · HYROX", note: "In a post dated 8 July 2025, the gym advertises HYROX at Padivattom and Kadavanthra. Confirm current classes and guest access at the chosen branch." },
    "fitness-cfc-contact": { title: "Combat Fitness Cult · locations", note: "The official contact page lists the Kadavanthra and Padivattom addresses and +91 94001 99350. Confirm opening and the specific HYROX offer beforehand." },
    "fitness-munnar": { title: "Muscle Factory · map search", note: "Map listing for a gym on Munnar Colony Road, Silent Valley; CrossFit or HYROX is not confirmed." },
    "fitness-fitfam": { title: "FITFAM · Kumily", note: "The gym's profile lists YMCA Hall, first floor, near Gramapanchayat, Kumily, and +91 73567 04029. CrossFit or HYROX is not confirmed." },
    "fitness-r1": { title: "R1 Fitness Co · Mararikulam", note: "The gym's profile lists its location above Bank of Baroda in Mararikulam and +91 95266 74861. CrossFit or HYROX is not confirmed." },
    "mall-cherthala": { note: "5.0/5 from 21 reviews for the small shopping centre on AC Road, CMC 13, Cherthala 688524. The review sample is small. Mapped driving distance from Mararikulam: about 11 km." },
    "mall-lulu-kochi-map": { note: "4.6/5 from around 199,000 reviews for the mall as a whole in Edappally, Kochi, not individual shops. Mapped route from Mararikulam: about 49 km, a little over an hour before allowing extra time." },
    "mall-lulu-kochi": { title: "LuLu Mall Kochi · official website", note: "Directories for shops, dining and entertainment, including a cinema and Funtura. Check holiday opening hours separately." },
    "atv-vagamon-map": { note: "4.5/5 from 305 reviews for the adventure park as a whole, not the quad ride alone. Pullikkanam–Elappara Road, Vagamon 685503, phone +91 94477 66345. Mapped route from Kumily: about 47 km or 1 hr 35 min; check the journey from your accommodation separately." },
    "atv-vagamon-offer": { title: "Perfect Tense Adventures · ATV post", note: "The operator shows an ATV ride in Vagamon. The post does not confirm current availability, a guided safari or the length of the route." },
    "atv-kerala": { title: "Kerala Tourism · ATV tour directory", note: "No ATV operator in Thekkady or Kumily was listed in the directory reviewed. This does not rule out unlisted operators." }
  },
  stays: {
    goa: { area: "Agonda, South Goa", note: "Take time to settle in after the long journey. For the next flight, go to Dabolim (GOI), not Mopa (GOX)." },
    bengaluru: { area: "North of Bengaluru, airport area", note: "Map destination taken from the spreadsheet link. Do not assume a fixed airport journey time. Keep 8, 9 and 10 December free for the wedding." },
    kochi: { note: "Historic building in Fort Kochi. Food Mill is the property's restaurant; meals are not documented as included in your booking." },
    munnar: { area: "Munnar region, Kerala; confirm the exact location", note: "Check the location with your hosts before excursions: mountain road distances are not the same as distances on a map." },
    periyar: { note: "Cardamom and pepper plantation setting according to the operator. Check the distance to the specific park meeting point with your driver beforehand." },
    kyna: { address: "East Kainakary P.O., Alappuzha, Kerala 688501, India", note: "Address from the spreadsheet; the accommodation website supports the Kainakary location on Vembanad Lake. Confirm the arrival route and any boat access." },
    boat: { name: "Overnight boat stay", area: "Backwaters near Alappuzha; jetty to be confirmed", note: "Booked according to the travellers. Operator, boat name, jetty, boarding time, route, meals and safety equipment are not documented." },
    marari: { note: "Hotel name confirmed. The different Booking search link is not used as evidence of the booked accommodation." },
    flora: { area: "Opposite Cochin International Airport, Kochi", note: "Hotel stay before the early return flight. Explicitly confirm the transfer to COK Terminal 1, early check-out and wake-up call. Do not infer your transfer entitlement from the website alone." }
  },
  atlas: {
    munnar: { open: "Exact homestay location not confirmed; the marker shows the Munnar region." },
    boat: { label: "Houseboat", open: "Jetty and route unconfirmed; the marker only shows the backwater area near Alappuzha." },
    flora: { label: "Airport hotel" }
  },
  journeys: {
    outbound: { title: "Outbound · Munich → Goa", note: "Stuttgart → Munich is arranged according to the travellers; pick-up time and transport type are missing. Frankfurt connection per documents: 1 hr 20 min. Mumbai per Air India's public schedule checked on 27 November: 2 hr 5 min, Terminal 2. Confirm immigration, baggage handling and connection acceptance with the airline; this is not a guaranteed connection buffer." },
    "goa-blr": { note: "Dabolim airport (GOI), not Mopa (GOX). Goa terminal not specified. Documented check-in deadline: 60 minutes before departure, at 18:15. This is not a recommended airport arrival time." },
    "blr-cok": { note: "Both airports are listed as Terminal 1 in the document. Documented check-in deadline: 11:40; arrive much earlier and agree a buffer with your driver." },
    return: { title: "Return · Kochi → Frankfurt", note: "New booking via New Delhi instead of Kuwait. The itinerary recommends arriving at Kochi airport at least 3 hours before departure: by 03:05 on 1 January at the latest, Terminal 1. FlightStats shows the booked AI 2638 schedule (06:05–09:10) for 11–16 Dec, but AI 2029 is listed as 12:40–18:55 instead of the booked 12:55–18:45. 1 January is outside the available status window, so this discrepancy is not confirmed for your travel day; official Air India pages were unavailable. Please check AI 2029 with Air India/Trip.com promptly. New Delhi connection: 3 hr 45 min in Terminal 3; baggage checked through according to the itinerary. ICE 1015 departs Frankfurt Airport long-distance station at 20:22. The ticketed 18:45 arrival leaves 1 hr 37 min; if the currently listed 18:55 arrival applies on 1 January, only 1 hr 27 min remain. No guaranteed train connection; check conditions with DB and the airline in case of flight delay." }
  },
  flights: {
    lh115: { fromName: "Munich", baggage: "Not specified in the supplied schedule-change document.", note: "Schedule change dated 5 October 2026. Checked 27 November: travel date still outside Lufthansa's status window; times not reconfirmed. Check terminal and baggage allowance with the airline." },
    ai2028: { baggage: "Not specified in the supplied schedule-change document.", note: "Arrival the next day at 09:25 according to Air India's date-specific schedule, checked on 27 November 2026. The conflicting arrivals in the old change document are no longer used as planned times. Still reconcile your individual booking with Air India." },
    ai2841: { baggage: "Not specified in the supplied schedule-change document.", note: "Air India's date-specific schedule checked on 27 November 2026 shows arrival at 12:40 instead of 12:45. Reconcile your individual booking and coordinate the arranged Dabolim pick-up accordingly; transfer details outstanding." },
    "6e6163": { baggage: "Per person: 1 cabin bag up to 7 kg and 1 checked bag up to 20 kg according to the ticket.", note: "IndiGo Upfront, Economy. Checked 27 November: no reliable confirmation for 7 December; conflicting third-party data has not been adopted. Ticket times retained; check your current booking and check-in deadline with IndiGo. Seats and meals visible after private data import." },
    "6e703": { baggage: "Per person: 1 cabin bag up to 7 kg and 1 checked bag up to 20 kg according to the ticket.", note: "IndiGo Upfront, Economy. Checked 27 November: no reliable confirmation for 11 December; conflicting third-party data has not been adopted. Ticket times retained; check your current booking and check-in deadline with IndiGo. Seats not assigned in the document." },
    ai2638: { toName: "New Delhi", baggage: "Per person according to the itinerary: 1 personal item up to 3 kg (40 × 30 × 20 cm), 1 cabin bag up to 7 kg (55 × 40 × 20 cm) and 1 checked bag up to 23 kg (total dimensions up to 158 cm).", note: "Economy. Times are from the replacement itinerary. FlightStats lists the same 06:05–09:10 schedule for 11–16 Dec, but cannot yet check 1 January. Baggage is checked through to Frankfurt according to the document. Arrive in Kochi by 03:05 at the latest." },
    ai2029: { fromName: "New Delhi", baggage: "Per person according to the itinerary: 1 personal item up to 3 kg (40 × 30 × 20 cm), 1 cabin bag up to 7 kg (55 × 40 × 20 cm) and 1 checked bag up to 23 kg (total dimensions up to 158 cm).", note: "Booked time from the replacement itinerary: 12:55 → 18:45. FlightStats lists 12:40 → 18:55 for 11–16 Dec; this is not confirmed for 1 January. Check the individual booking with Air India/Trip.com. The ticketed buffer before ICE 1015 is 1 hr 37 min; if the listed arrival applies, it would be 1 hr 27 min." }
  },
  transfers: {
    "2026-12-03": { title: "Stuttgart → Munich Airport", note: "Arranged; transport type, departure and meeting point not documented." },
    "2026-12-04": { title: "Dabolim Airport → Agonda", note: "Arranged; driver, pick-up point and journey time outstanding." },
    "2026-12-07": { title: "Agonda → Dabolim / Bengaluru Airport → hotel", note: "Arranged; both pick-up times and driver contacts missing." },
    "2026-12-11": { title: "Hotel → Bengaluru Airport / Kochi Airport → Fort Kochi", note: "Arranged; departure time and meeting points missing." },
    "2026-12-14": { duration: "About 4 hours according to the itinerary", note: "Unverified planning estimate, not a guaranteed transfer time. Allow for breaks and mountain roads." },
    "2026-12-17": { duration: "About 3 hours according to the itinerary", note: "Unverified planning estimate; allow for actual hotel locations and traffic." },
    "2026-12-21": { note: "Arranged. The spreadsheet entry “4 h” is on 20 December without a clear assignment and is not treated as a confirmed journey time." },
    "2026-12-25": { title: "Kyna → houseboat jetty", duration: "About 30 minutes according to the itinerary", note: "Planning estimate can only be checked once the jetty is known. Operator and boarding time missing." },
    "2026-12-26": { title: "Houseboat jetty → Marari", note: "Arranged; disembarkation point and pick-up time missing." },
    "2026-12-31": { title: "Marari → Flora Airport Hotel → COK Terminal 1", duration: "Marari → airport area about 2.5 hours according to the itinerary", note: "Unverified planning estimate without traffic buffer. Confirm the separate hotel-to-airport transfer for early 1 January: arrive at the airport by 03:05 at the latest, according to the itinerary." },
    "2027-01-01": { title: "ICE 1015 · Frankfurt Airport long-distance station → Stuttgart Hbf", duration: "20:22–21:33 · 1 hr 11 min", note: "Ticket lists departure track Fern 4 and arrival platform 16; check platforms before departure. Second class, reserved seats; ticket is train-specific. The booked flight arrival at 18:45 leaves 1 hr 37 min; if the currently listed AI 2029 arrival at 18:55 applies on 1 January, only 1 hr 27 min remain. No guaranteed connection. Check flight delays and conditions with DB and the airline." }
  },
  days: {
    "2026-12-03": ["Setting off for India", "Flight day", "The journey starts in Munich. Fly via Frankfurt and Mumbai to Goa; arrival in India is tomorrow.", "No extra appointments. Keep documents and overnight-flight essentials handy.", "Confirm Stuttgart–Munich transport and sufficient airport buffer."],
    "2026-12-04": ["Arriving in Agonda", "Arrival", "Per Air India's schedule checked on 27 November: arrival in Mumbai 09:25, Mumbai–Dabolim flight 11:30–12:40. Then the arranged transfer to your accommodation.", "After check-in and a rest, take a short beach walk if you have the energy.", "Mumbai: scheduled connection time 2 hr 5 min. Confirm your individual booking, immigration, connection and baggage handling with the airline; coordinate Goa pick-up."],
    "2026-12-05": ["A day by the sea", "Relaxation", "Get to know Agonda at an easy pace without long journeys.", "Beach in the morning, shade and a rest at midday, an early dinner.", "Check swimming conditions locally; stay on shore if currents are unclear."],
    "2026-12-06": ["Exploring South Goa", "Free day", "Time for a small excursion or another beach day.", "Optionally visit Palolem; arrange the journey and return with your driver.", "Pack for tomorrow's flight and confirm pick-up for Dabolim."],
    "2026-12-07": ["From Goa to Bengaluru", "Flight day", "IndiGo 6E 6163: Dabolim 19:15 → Bengaluru 20:25. Then continue to Clarks Inn.", "Keep the morning relaxed. Arrange check-out and luggage storage with the hotel.", "GOI is Dabolim, not Mopa. Ticketed check-in deadline 18:15; arrive earlier."],
    "2026-12-08": ["Time for the wedding", "Wedding", "Keep the day free for wedding events.", "Only if there is a free window: a nearby walk or café.", "Venue, start time, dress code and return transfer are missing from the plan."],
    "2026-12-09": ["Celebrating together", "Wedding", "No fixed sightseeing plans.", "Consider a city visit only with a genuinely free half-day; otherwise stay near the accommodation.", "City traffic can take a long time. Avoid tight schedules between excursions and celebrations."],
    "2026-12-10": ["Celebrating & looking ahead", "Wedding", "Last wedding day before the flight to Kerala.", "Rest and prepare luggage between events.", "Confirm tomorrow morning's driver and Terminal 1."],
    "2026-12-11": ["Hello, Fort Kochi", "Flight day", "IndiGo 6E 703: Bengaluru 12:40 → Kochi 13:45. Transfer to Abad Dutch Bungalow.", "After arrival, just a short walk near the hotel and dinner.", "Bengaluru check-in deadline according to the ticket: 11:40; allow an extra buffer."],
    "2026-12-12": ["Stories of Fort Kochi", "Culture", "A compact day in the historic district.", "Combine St. Francis Church, the lanes and Chinese fishing nets; sit out the midday heat in a café.", "Only visit interiors after checking current opening hours."],
    "2026-12-13": ["Mattancherry & Kerala food", "Culture & food", "Time for Mattancherry and deliberately slow exploring.", "Palace and synagogue quarter subject to opening; optional Kathakali performance in the evening.", "Check performance times, opening and age-appropriate duration beforehand; nothing is booked for this."],
    "2026-12-14": ["From the sea to the hills", "Transfer", "Arranged Kochi–Munnar drive; estimated four hours without a guaranteed buffer.", "Only make a viewpoint stop en route if there is time and a safe place to stop.", "Allow for winding roads, breaks and an extra layer of clothing."],
    "2026-12-15": ["Tea & mountain air", "Nature", "Discover Munnar with a short, flexible outing.", "Tea Museum if open, then a permitted walk with views of the tea-growing areas.", "Do not enter plantations without permission; confirm tours and opening locally."],
    "2026-12-16": ["A green day", "Nature", "One main destination is enough: Eravikulam or Mattupetty.", "Choose just one route and leave time for a rest at the accommodation.", "Check tickets, access, weather and walking distances beforehand; no hike is booked."],
    "2026-12-17": ["On to Thekkady", "Transfer", "Arranged Munnar–Periyar drive; estimated three hours.", "Relax in the plantation setting after arrival at Reen Resorts.", "Check official meeting points and age rules for nature programmes."],
    "2026-12-18": ["Periyar from the water", "Nature", "Optional official boat trip in the reserve.", "Book only with suitable tickets and conditions; keep the afternoon relaxed.", "Wildlife sightings are not guaranteed. Check suitable life jackets and age eligibility."],
    "2026-12-19": ["Spices & green paths", "Nature & food", "Time for a short spice tour or a free day.", "Choose a reputable short plantation tour without sales pressure.", "Do not plan long treks or bamboo rafting without checking age, safety and fitness requirements."],
    "2026-12-20": ["A day without rushing", "Relaxation", "A buffer for weather, a cancelled excursion or simply relaxing.", "A short walk agreed with your hosts, or a pool or reading break.", "Confirm pick-up for Kainakary. The spreadsheet note “4 h” is not clearly assigned."],
    "2026-12-21": ["To the backwaters", "Transfer", "Arranged drive from Periyar to Kyna Backwaters in Kainakary.", "Settle in, enjoy the lakeside and leave tomorrow open.", "The first night at Kyna is confirmed for 21 December. Agree the arrival route with your driver."],
    "2026-12-22": ["Life by the water", "Relaxation", "A quiet day on Vembanad Lake.", "A short accompanied canal trip only with suitable safety equipment; otherwise stay on shore.", "Check the boat type, life jackets and boarding arrangements before booking."],
    "2026-12-23": ["Discovering Kainakary", "Culture & nature", "Short outings rather than a big excursion.", "A guided village walk, local food and a long midday break.", "Respect private property and ask permission before photographing people."],
    "2026-12-24": ["Christmas on the backwaters", "Relaxation", "Deliberately keep the day free.", "Agree meals with Kyna beforehand; join local celebrations only where appropriate and welcome.", "Confirm the operator, jetty, boarding and meals for tomorrow's boat night."],
    "2026-12-25": ["A night on the water", "Overnight boat stay", "Move onto the booked boat. The operator and specific arrangements are still missing.", "The cruise itself is the programme; do not make fixed plans for extra excursions.", "Confirm life jackets, secure railings, supervision near water, route and emergency contact."],
    "2026-12-26": ["From boat to beach", "Transfer", "After leaving the boat, take the arranged transfer to Marari Dreamz.", "Settle in at leisure, then take a short walk near the beach.", "Jetty, disembarkation time and pick-up are still missing."],
    "2026-12-27": ["Marari without a clock", "Relaxation", "Beach, shade and plenty of free time.", "Walk in the morning or late afternoon; rest at midday.", "Watch currents and surf; this guide does not establish a safe swimming spot."],
    "2026-12-28": ["Coast & Kerala food", "Food & relaxation", "A relaxed day without a long drive.", "Optionally arrange a cooking class or shared meal through your hosts.", "Agree availability and food beforehand; no activity is booked."],
    "2026-12-29": ["One more discovery", "Free day", "Room for an outing or simply the sea.", "Try City Centre Cherthala for a short shopping stop or LuLu Mall in Kochi for a bigger outing. Alappuzha and the beach are still options.", "Check journey time with your driver and leave enough breaks."],
    "2026-12-30": ["Letting the holiday wind down", "Relaxation", "Last full day in Marari.", "Swim only in safe conditions, enjoy a favourite meal and leave time to pack.", "Check return-flight status, baggage and all transfers for tomorrow."],
    "2026-12-31": ["Preparing for the early return flight", "Transfer & departure", "Arranged drive to Flora Airport Hotel; planning estimate from Marari about 2.5 hours. The flight leaves from COK Terminal 1 the next morning.", "Use the hotel to rest and pack; arrange an early check-out and wake-up call.", "Plan the hotel transfer for 1 January to arrive at the airport by 03:05 at the latest."],
    "2027-01-01": ["Home via New Delhi", "Return flight", "Booked: AI 2638 Kochi 06:05 → New Delhi 09:10; AI 2029 New Delhi 12:55 → Frankfurt 18:45. Currently listed for AI 2029: 12:40 → 18:55 (not confirmed for 1 January). ICE 1015: Frankfurt Airport long-distance station 20:22 → Stuttgart Hbf 21:33. All times local.", "Collect baggage after landing and walk to the long-distance station; keep your reservation and ticket handy.", "Confirm AI 2029 directly with Air India/Trip.com. Arrive at Kochi Terminal 1 by 03:05 at the latest according to the itinerary. In Frankfurt, the ticketed buffer is 1 hr 37 min; if the listed AI 2029 arrival at 18:55 applies, it is 1 hr 27 min. No guaranteed connection."]
  },
  guides: {
    goa: {
      title: "Agonda & South Goa", subtitle: "Time to settle in.", intro: "Three nights between the journey and the wedding. Agonda is your base; short trips and flexible beach days fit better than touring all of Goa.", tip: "One outing a day is enough. Palolem is an option, not a must.",
      items: [
        ["Early morning in Agonda", "Beach · flexible", "A walk along the beach, then breakfast and a rest. Enter the water only in safe conditions."],
        ["A visit to Palolem", "Optional · arrange transport", "Discover another bay and have lunch there. Arrange the return in good time; do not assume a fixed journey time."],
        ["DNA Health & Fitness · Margao", "HYROX · outing from Agonda", "DNA Building, Rawanfond Circle, Margao. In April 2025 the gym described itself as an official HYROX training club; ask about its current affiliation, class times and guest access before travelling. Phone: +91 79729 16974. Plan the outward and return journey from Agonda."],
        ["Dragon Fitness · Canacona", "Gym alternative · CrossFit/HYROX not confirmed", "Weights and cardio in Canacona near Chaudi; the operator lists day and week passes. WhatsApp: +91 70389 46963. Reception for passes: Mon–Sat 09:00–13:00 and 15:00–20:00, Sun 09:00–19:00; 24-hour access is for members. Confirm before visiting."],
        ["Dinner in Agonda", "Food · no fixed time", "Try Goan fish curry or a vegetarian version; ask for mild spice and check for fish bones."]
      ],
      food: "Goan rice and curry, freshly cooked fish or vegetables. Say “less spicy” before ordering; when unsure, choose freshly cooked food that is thoroughly heated.", practical: "The flight to Bengaluru leaves from GOI/Dabolim. GOX/Mopa is a different airport. Check tours and opening hours locally."
    },
    bengaluru: {
      subtitle: "The wedding sets the pace.", intro: "Three days are reserved for the celebrations. Your accommodation is in the airport area; city sights are not spontaneous walks from the hotel.", tip: "Only go into the city with a genuinely free time window. Plan the outward and return journeys together.",
      items: [
        ["A break near the accommodation", "First choice · close by", "Ask about a nearby café or suitable walking route. Save your energy for the wedding."],
        ["Lalbagh Botanical Garden", "Optional · allow plenty of time", "A city destination for a sufficiently large free window. Check transport, current opening and a suitable walking distance first."],
        ["Cubbon Park", "Optional · not in addition to Lalbagh", "Consider a green stop during an already-planned city visit. Do not squeeze both parks into a busy wedding day."],
        ["Ojasvin CrossFit · Yelahanka", "CrossFit · in the official directory", "1996/1997, first floor, 7th Cross, 1st A Main, Judicial Layout, near GKVK, Yelahanka. Listed in the official CrossFit directory. Phone: +91 91081 24187. Ask about guest access and class times; plan both journeys from the airport hotel with a traffic buffer."],
        ["BOX INN · Yelahanka", "CrossFit & HYROX · according to the gym", "Royalmart Building, Susheelamma Layout, Puttenahalli, Yelahanka. The operator advertises CrossFit and HYROX training; official affiliation has not been confirmed. Ask about class times, guest access, prices and the location beforehand; the wedding takes priority."],
        ["Nuvrah · Kasturba Cross Road", "Shopping tip · designer & occasion wear", "Operator's address: 12, Kasturba Cross Road, Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka 560001, India. Multi-designer store with festive and contemporary fashion, jewellery and accessories. For wedding clothing, ask about sizes, ready-to-buy pieces and alterations beforehand; do not assume quick completion."],
        ["Saundh · Commercial Street", "Shopping tip · Indian everyday & occasion wear", "Address on the official branch page: Shop No. 171, Commercial Street, Bengaluru, Karnataka 560001, India. Contemporary Indian clothing such as kurta sets, sarees and co-ords. Ask the branch about its women's or men's selection; website listings do not guarantee stock."],
        ["Commercial Street · shopping stroll", "Shopping tip · Tasker Town / Shivajinagar", "“Commercial Road” probably means the shopping street Commercial Street: Commercial Street, Tasker Town, Shivajinagar, Bengaluru, Karnataka 560001, India. A street with many shops, not one store address; Saundh is already here. Browse clothing, fabrics, shoes and jewellery as you wish. Agree a return pick-up point and leave enough time before the wedding."]
      ],
      food: "Dosa, idli or a South Indian thali make a good introduction. Chutneys and sambar can be spicy; agree portions and spice levels.", practical: "Wedding venues, start times and dress codes are missing. No city activity takes priority over the wedding programme. All three shopping tips are in the city, not by the airport hotel. Visit only with enough free time; allow traffic buffers both ways. Saundh and Commercial Street can be treated as one shopping area; Nuvrah is a separate location. Addresses researched on 27 November 2026; check opening, consultations and stock before travelling. Plan for Terminal 1 on 11 December."
    },
    kochi: {
      subtitle: "History within easy reach.", intro: "Your base is Abad Dutch Bungalow in Fort Kochi. Two full days leave time for lanes, historic places, local food and a longer midday rest.", tip: "Split Fort Kochi and Mattancherry across two days; not every sight needs an interior visit.",
      items: [
        ["Fort Kochi on foot", "Culture · split as you wish", "Combine the lanes, St. Francis Church and Chinese fishing nets. Visit interiors only when opening is confirmed."],
        ["Mattancherry", "Culture · a separate half-day", "Explore the palace and synagogue quarter subject to opening. Respect religious rules and photography restrictions."],
        ["Discovering Kathakali", "Optional · check reservations", "Arrange a performance through a reputable provider. Ask about duration and any make-up demonstration beforehand."],
        ["A ferry for a different perspective", "Optional · timetable unconfirmed", "Only with a suitable service, weather and manageable crowds. No specific route or departure is planned."],
        ["Combat Fitness Cult · Kadavanthra", "HYROX · according to the gym", "Third floor, Al-Hissan, Kaloor–Kadavanthara Road, opposite Skyline Topaz Road, Gandhi Nagar, Elamkulam, Kochi. In 2025 the gym advertised HYROX at Kadavanthra and Padivattom; ask about current classes and guest access at the branch on +91 94001 99350. Allow travel both ways from Fort Kochi."],
        ["Fort Paragon · Cochin Club", "Restaurant tip · in Fort Kochi itself", "St. Francis Church Road, inside the Cochin Club. Paragon's official contact page lists this branch in the historic district. An option for a Fort Kochi day; ask about Malabar dishes, biriyani or fish. Confirm access for non-members and a table beforehand."],
        ["Restaurant Chef Pillai · Le Méridien", "Restaurant tip · Maradu, mainland", "South Indian cuisine at Le Méridien Kochi in Maradu, confirmed by Marriott. Suits a deliberately planned lunch or dinner with its own transport, not a short walk from Dutch Bungalow. Ask the restaurant about a table and current menu."],
        ["Meen by Chef Pillai · Forum Mall", "Restaurant tip · Nettoor / Maradu, mainland", "Third floor of Forum Mall in Nettoor / Marad according to the restaurant directory. Focus on Kerala cuisine and seafood. A separate restaurant, not Chef Pillai at Le Méridien. Check the specific branch and fish selection before visiting."],
        ["United Coconut by Chef Pillai · Centre Square", "Restaurant tip · MG Road, Ernakulam", "Fourth floor of Centre Square Mall at Rajaji Junction, MG Road. Kerala and South Indian cuisine according to the restaurant directory. Combine with an already-planned mainland visit; allow travel both ways from Fort Kochi."],
        ["Paragon · LuLu Mall", "Restaurant tip · Edappally, mainland", "Another officially listed Paragon branch at LuLu Mall, Edappally. Choose biriyani, fish or vegetarian dishes from the current menu. Useful if going to Edappally anyway; Fort Paragon is the closer alternative for a short Fort Kochi day."],
        ["Salkara (Salkaara) · Athani", "Restaurant tip · Airport Road / NH 544", "The recommendation “Salkaara” is listed as Salkara, a Paragon Group brand serving Malabar cuisine. The restaurant directory places this branch on Airport Road / NH 544 in Athani. Better suited to a suitable airport transfer than an outing from Fort Kochi. Confirm the branch and stop with your driver; do not sacrifice airport buffer on the return day."],
        ["Arippa · MG Road", "Restaurant tip · Ernakulam South, mainland", "Branch on Mahatma Gandhi Road in Ernakulam South according to the restaurant directory. Kerala porotta with curry or biriyani are possible choices; ask about spice levels and vegetarian options. Select this branch in Maps, not another Arippa location."],
        ["Palaaram · Kadavanthra", "Restaurant tip · Jawahar Nagar, mainland", "The official website lists the Jawahar Nagar, Kadavanthra branch and others in Kakkanad and North Paravur. Malabar food, traditional snacks and sweets. For your Kochi stay, search specifically for Kadavanthra; branches are not interchangeable destinations."]
      ],
      food: "Try appam with stew, Kerala meals or freshly cooked fish. The restaurant tips beside or above this section come from your recommendations; locations and cuisines were researched on 27 November 2026 (sources below). Except for Fort Paragon, the listed branches are outside Fort Kochi: allow travel both ways and do not fit them all into two days. Check opening hours, menus, prices and reservations before visiting. Food Mill at Dutch Bungalow remains a convenient option, but is not confirmed as included in your booking.", practical: "The airport and Fort Kochi are not close together. Allow a transfer buffer. Church and other religious visiting hours may differ from tourist expectations."
    },
    munnar: {
      subtitle: "Tea hills, not a to-do list.", intro: "This mountain region means tea, cooler air and winding roads. With two full days, choose one manageable main destination a day rather than many distant viewpoints.", tip: "Check your accommodation's location first. A short distance on the map can take a long time in the hills.",
      items: [
        ["Tea Museum", "Culture · check opening", "An introduction to tea-growing history. Ask about tours and duration beforehand; the visit is not booked."],
        ["Eravikulam National Park", "Nature · check access and tickets", "An option for a nature day. Check opening, walking distances and current rules with official sources; wildlife sightings are not guaranteed."],
        ["Mattupetty", "Alternative to Eravikulam", "An outing to the reservoir with a few safe stops. A boat trip is neither necessary nor booked."],
        ["Muscle Factory · Munnar", "Gym alternative · CrossFit/HYROX not confirmed", "Gym on Munnar Colony Road, Silent Valley; phone according to the map listing: +91 94964 61212. Confirm your accommodation's location, transport, equipment and guest access beforehand."]
      ],
      food: "Warm tea, freshly cooked South Indian food and light snacks for the drive. Remember water and short breaks on longer journeys.", practical: "Pack a light jacket and rain protection. Plantations are workplaces, not freely accessible parks. Avoid risky roadside photo stops. No highly rated multi-store mall was found in Munnar or Adimali."
    },
    periyar: {
      subtitle: "Enjoy nature without forcing it.", intro: "Four nights in a plantation setting leave room for an official nature activity, spices and real rest. A reserve is not a zoo: sightings cannot be promised.", tip: "Choose official activities and confirm age rules, meeting point and life jackets before booking.",
      items: [
        ["Official boat trip", "Nature · book separately", "Check availability and conditions on the official park portal. A peaceful trip can be worthwhile without a major wildlife sighting."],
        ["Perfect Tense Adventures · Vagamon", "Quad outing · park rated 4.5/5 from 305 Google reviews", "Outside Thekkady and not in the Periyar Tiger Reserve. The operator has shown an ATV ride, but a guided safari and current availability are not confirmed. Around 47 km and 1 hr 35 min each way from Kumily. Before travelling, call +91 94477 66345 to check self-drive quads, the route, minimum age, helmets, briefing and price."],
        ["Spice tour", "Optional · choose a short visit", "Learn about cardamom, pepper and other crops with a reputable guide. Do not assume health claims are valid or that purchases are required."],
        ["Time at Reen Resort", "Relaxation · no extra programme", "A break in green surroundings instead of another drive. Ask your hosts for suitable, permitted walking routes."],
        ["FITFAM · Kumily", "Gym alternative · CrossFit/HYROX not confirmed", "YMCA Hall, first floor, near Gramapanchayat, Kumily; phone: +91 73567 04029. Ask the gym about opening, equipment and guest access; check the journey from Reen Resorts beforehand."]
      ],
      food: "Discover Kerala dishes with cardamom, pepper and coconut. Ask about spice levels and ingredients beforehand; spice sales are not medical advice.", practical: "Bamboo rafting and longer treks may have age and fitness requirements. Do not book them as family activities without checking; respect park rules and wildlife. No highly rated quad safari was confirmed in Thekkady or Kumily itself; jeep safaris are not ATV rides. No highly rated mall was found in Kumily or Kattappana either."
    },
    alappuzha: {
      subtitle: "Finding the rhythm of the water.", intro: "Four nights at Kyna, then one booked boat night. Alappuzha and Alleppey are the same place; your accommodation is in Kainakary in the backwater area.", tip: "Not a boat trip every day: a village walk and time by the lake complement the houseboat night.",
      items: [
        ["Exploring Kainakary slowly", "Nature & daily life · guides possible", "Explore the canal landscape on permitted routes. Respect private property and residents' daily lives."],
        ["Short canal trip", "Optional · safety check", "Only with a suitable boat, safe boarding and an appropriate life jacket. Agree duration and price beforehand."],
        ["Houseboat night on 25 December", "Booked · details missing", "The cruise itself is the programme. Operator, jetty, route, meals, air conditioning and emergency contact still need to be added."],
        ["Alappuzha Beach", "Optional · a separate outing", "A coastal visit for a change from the canals. Arrange the drive from Kainakary with your driver; do not assume swimming is possible."]
      ],
      food: "Kerala meals, appam and freshly cooked vegetable or fish dishes. Agree Christmas meals and food on board in advance; nothing is documented as included.", practical: "Actively supervise children near water. Check suitable life jackets, railings and the overnight mooring on the houseboat. Never replace an unknown jetty with an arbitrary map result. No CrossFit or HYROX offer was reliably confirmed for Kainakary or the boat night. No highly rated mall was found in Alappuzha itself. The small City Centre in Cherthala is roughly an hour from Kainakary and much closer to Marari."
    },
    marari: {
      subtitle: "Plan less at the end.", intro: "Five nights for the beach, good food and free time. Excursions are deliberately optional so the last holiday days do not turn into another tour.", tip: "Go out in the morning and late afternoon, with shade in between. Leave enough packing time on 30 December.",
      items: [
        ["City Centre Cherthala", "Small shopping centre · Google 5.0/5 (21 reviews)", "AC Road, CMC 13, Cherthala 688524. About 11 km from Mararikulam, useful for a quick stop at a handful of shops. The top score is based on a small number of reviews; this is not a large mall."],
        ["LuLu International Shopping Mall · Kochi", "Large mall · Google 4.6/5 (around 199,000 reviews)", "34/1000, Old NH 47, Edappally. The better choice for a wide range of shops, a food court, a cinema and indoor entertainment. Roughly 49 km or a little over an hour each way from Mararikulam by the mapped route; allow extra time for traffic."],
        ["Beach walks", "Relaxation · flexible", "Short walks rather than a full-day programme. Weather, surf and local advice determine whether swimming is suitable."],
        ["Getting to know Kerala food", "Optional · ask your hosts", "Ask about a cooking class or shared meal. No class booking or fixed time is confirmed."],
        ["Alappuzha once more", "Optional · only if you feel like it", "A short city or coastal visit if you want a change. Another quiet beach day is equally worthwhile."],
        ["R1 Fitness Co · Mararikulam", "Gym alternative · CrossFit/HYROX not confirmed", "According to the gym's profile, above Bank of Baroda in Mararikulam; phone: +91 95266 74861. Ask about opening, equipment and guest access beforehand; check the journey from Marari Dreamz."]
      ],
      food: "Repeat favourite dishes from the trip or try a mild vegetable dish with rice. Check availability and suitable ingredients for cooking classes and restaurant recommendations locally.", practical: "These beach recommendations are our own planning suggestions, not verified operator offers. Mall ratings and mapped routes were checked on 14 December 2026. Check holiday opening hours before leaving. On 31 December, take the arranged transfer to the airport hotel; confirm the airport transfer for early 1 January."
    },
    airport: {
      title: "Kochi before the return flight", subtitle: "New Year is a travel day.", intro: "Flora Airport Hotel is a stop to rest, not a base for more sightseeing. Your flight leaves at 06:05 on 1 January.", tip: "Arrange a wake-up call and hotel transfer for early 1 January; arrive at the airport by 03:05 at the latest.",
      items: [
        ["Rest at the airport hotel", "Arranged · confirm the details", "Organise luggage and rest. Agree a wake-up call and early check-out with reception."],
        ["COK Terminal 1", "Early return flight · very important", "The itinerary recommends arriving at the airport at least three hours before departure, by 03:05 on 1 January at the latest. Agree an extra safety buffer with your driver."],
        ["LuLu International Shopping Mall · Kochi", "Optional transfer-day stop · Google 4.6/5", "Large mall in Edappally, not at the airport. On 31 December, include it only as a planned stop from Marari if your driver agrees and you still have enough time to get to the airport hotel. Check New Year's Eve opening hours first."]
      ],
      food: "Do not assume food and drinks will be available early in the morning.", practical: "Airport transfers advertised on the hotel website do not confirm your individual booking entitlement. Firmly agree the terminal, transfer time and baggage beforehand."
    }
  },
  tasks: {
    mumbai: ["Confirm the Mumbai connection with the airline", "Public schedule checked on 27 November: arrival 09:25, onward flight 11:30 on 4 December, scheduled connection 2 hr 5 min in Terminal 2. Clarify your individual booking, connection acceptance, immigration and baggage."],
    airline: ["Recheck flight times and terminals", "Check with the airlines before departure; this website has no live flight status."],
    baggage: ["Confirm international baggage allowances", "Specific allowances for the outbound flights are missing. New return itinerary: per person, 3 kg personal item, 7 kg cabin and 23 kg checked baggage. IndiGo: 7 kg cabin and 20 kg checked baggage per person."],
    "hotel-details": ["Add hotel booking details", "Rooms, meals, addresses, contacts, check-in/check-out and cancellation terms are missing from the supplied sources."],
    boat: ["Add houseboat details", "Operator, contact, jetty, boarding, route, meals and suitable life jackets."],
    transfers: ["Confirm arranged transfer details", "Pick-up times, meeting points and driver contacts, including Stuttgart–Munich."],
    "return-airport-transfer": ["Confirm the early transfer on 1 January", "Flora → COK Terminal 1; arrive by 03:05 at the latest according to the itinerary. Agree a wake-up call and early check-out."],
    "return-airindia-check": ["Confirm AI 2029 with Air India", "FlightStats currently lists 12:40 → 18:55 for 11–16 Dec, different from the replacement itinerary for 1 Jan (12:55 → 18:45). The tracker cannot yet check 1 January. Check your individual booking promptly and reassess the ICE connection if changed."],
    "return-train-check": ["Check the Frankfurt train connection", "ICE 1015 is booked for 20:22 from Frankfurt Airport long-distance station and is train-specific. The ticketed buffer after the 18:45 arrival is 1 hr 37 min; if AI 2029 lands at 18:55, only 1 hr 27 min remain. Allow for baggage, the walk to the station and possible flight delays; no guaranteed connection."],
    wedding: ["Add the wedding programme", "Venues, times, clothing and transfers for 8–10 December; these days remain reserved."],
    entry: ["Check entry and transit requirements", "Check passport validity, visas and any transit requirements with official sources for your nationality."],
    health: ["Check travel health and insurance", "Arrange individual medical advice, necessary medication, overseas cover and emergency contacts in good time."],
    park: ["Check optional nature activities", "Official providers, current access rules, age limits and safety; do not treat these as already booked."],
    offline: ["Check offline use on every device", "Load the website over HTTPS, wait for “Ready offline”, import the private file separately and test in flight mode."]
  },
  packing: {
    documents: ["Travel documents", "Passports, required visas, booking confirmations, proof of insurance; secure offline copies stored separately."],
    medication: ["Personal medication kit", "Required medication with documentation and an individually appropriate travel health kit."],
    sun: ["Sun and mosquito protection", "Sunscreen, hat, suitable insect repellent and light long clothing."],
    clothes: ["Clothes for different places", "Light clothing for the coast, an extra layer for Munnar; suitable clothes for the wedding and religious sites."],
    shoes: ["Comfortable shoes", "Secure footwear for walks, lighter footwear for accommodation and the beach."],
    power: ["Devices and power", "Chargers, suitable travel adapter and a compliant power bank in cabin baggage; check airline rules."],
    water: ["For outings", "Water bottle, small snacks, sunscreen and tissues; check drinking-water quality."],
    nightflight: ["Overnight-flight cabin bag", "Keep documents, medication, a light jacket and a change of clothes handy."],
    swim: ["Beach and boat", "Swimwear and sun protection. Confirm suitable life jackets with the operator; do not assume they are available."]
  },
  practical: [
    ["Local times", "In December/January, India is 4 hours 30 minutes ahead of Germany. Flight times are always shown in the time zone of the relevant airport."],
    ["Water & food", "Use safe drinking water and avoid ice if its quality is unclear. Choose freshly cooked, thoroughly heated food; ask about ingredients and spice levels."],
    ["Sea & backwaters", "Do not infer safe swimming from photos or maps. Follow local advice, flags, weather and currents. Actively supervise children near water and check suitable life jackets."],
    ["Health & entry requirements", "Not individual medical or legal advice. Check travel health, vaccinations, visas and transit conditions with the relevant official authorities."],
    ["Respectful travel", "Ask before photographing people, respect religious rules and do not feed wildlife. Do not assume elephant rides or animal contact are suitable family activities."],
    ["Maps & connectivity", "Map links open an external search and generally need internet. Confirm hotel destinations and jetties with your driver or hosts. The website does not track your location."],
    ["Emergency preparation", "Verify local emergency numbers, insurance and embassy contacts before departure and carry secure offline copies. This website is not an emergency service."]
  ]
};
