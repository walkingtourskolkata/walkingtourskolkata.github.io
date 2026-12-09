/* Kolkata transit data used by the map, metro map and route planner pages.
   Checked 9 December 2026 against Metro Railway Kolkata and Wikipedia line pages.
   Station coordinates are approximate (for the overview map only). */
window.KT = {
  updated: '9 December 2026',
  lines: {
    blue: { name: 'Blue Line', color: '#1f6fd1', note: 'Runs Dakshineswar to Shahid Khudiram. Kavi Subhash (New Garia) Blue Line platforms have been closed for rebuilding since July 2025.',
      stations: ['Dakshineswar', 'Baranagar', 'Noapara', 'Dum Dum', 'Belgachia', 'Shyambazar', 'Shobhabazar Sutanuti', 'Girish Park', 'Mahatma Gandhi Road', 'Central', 'Chandni Chowk', 'Esplanade', 'Park Street', 'Maidan', 'Rabindra Sadan', 'Netaji Bhavan', 'Jatin Das Park', 'Kalighat', 'Rabindra Sarobar', 'Mahanayak Uttam Kumar', 'Netaji', 'Masterda Surya Sen', 'Gitanjali', 'Kavi Nazrul', 'Shahid Khudiram'] },
    green: { name: 'Green Line', color: '#1f9d55', note: 'East–West Metro, Howrah Maidan to Salt Lake Sector V, including India\'s first under-river metro tunnel between Howrah and Mahakaran.',
      stations: ['Howrah Maidan', 'Howrah', 'Mahakaran', 'Esplanade', 'Sealdah', 'Phoolbagan', 'Salt Lake Stadium', 'Bengal Chemical', 'City Centre', 'Central Park', 'Karunamoyee', 'Salt Lake Sector V'] },
    yellow: { name: 'Yellow Line', color: '#e0a800', note: 'Noapara to Jai Hind (Kolkata Airport). Fewer trains than the Blue and Green Lines, and later starts on Sundays.',
      stations: ['Noapara', 'Dum Dum Cantonment', 'Jessore Road', 'Jai Hind (Airport)'] },
    orange: { name: 'Orange Line', color: '#ef7d1a', note: 'Kavi Subhash (New Garia) to Beleghata along the EM Bypass. Weekdays only, about every 25 minutes, roughly 8 am to 8 pm. Extension to IT Centre (Salt Lake Sector V) targeted for December 2026 but not yet open when checked.',
      stations: ['Kavi Subhash', 'Satyajit Ray', 'Jyotirindra Nandi', 'Kavi Sukanta', 'Hemanta Mukhopadhyay', 'VIP Bazar', 'Ritwik Ghatak', 'Barun Sengupta', 'Beleghata'] },
    purple: { name: 'Purple Line', color: '#7b3fa0', note: 'Joka to Majerhat in south-west Kolkata. Not yet connected to the other lines.',
      stations: ['Joka', 'Thakurpukur', 'Sakher Bazar', 'Behala Chowrasta', 'Behala Bazar', 'Taratala', 'Majerhat'] }
  },
  interchanges: { 'Esplanade': ['blue', 'green'], 'Noapara': ['blue', 'yellow'] },
  stationCoords: {
    'Esplanade': [22.5647, 88.3520], 'Park Street': [22.5551, 88.3502], 'Maidan': [22.5488, 88.3472], 'Rabindra Sadan': [22.5405, 88.3466],
    'Kalighat': [22.5186, 88.3466], 'Rabindra Sarobar': [22.5112, 88.3479], 'Dakshineswar': [22.6546, 88.3604], 'Noapara': [22.6398, 88.3889],
    'Dum Dum': [22.6216, 88.3930], 'Shobhabazar Sutanuti': [22.5961, 88.3637], 'Girish Park': [22.5853, 88.3620], 'Mahatma Gandhi Road': [22.5800, 88.3617],
    'Central': [22.5723, 88.3569], 'Chandni Chowk': [22.5683, 88.3532], 'Howrah': [22.5835, 88.3414], 'Howrah Maidan': [22.5873, 88.3303],
    'Mahakaran': [22.5727, 88.3497], 'Sealdah': [22.5670, 88.3702], 'City Centre': [22.5883, 88.4080], 'Salt Lake Sector V': [22.5808, 88.4317],
    'Jai Hind (Airport)': [22.6447, 88.4384], 'Kavi Subhash': [22.4728, 88.3955], 'Beleghata': [22.5560, 88.4010], 'Majerhat': [22.5165, 88.3215]
  },
  /* Places: nearest stations with walking minutes, plus other ways to get there. tour = visited on a Walking Tours Kolkata walk */
  places: [
    { id: 'esplanade', name: 'Esplanade (Dharmatala)', ll: [22.5646, 88.3514], cat: 'hub', near: [['Esplanade', 1]], tip: 'Saif\'s walks meet near Esplanade metro gate 5, where the Blue and Green Lines meet.', tour: 'heritage-walk-kolkata' },
    { id: 'parkstreet', name: 'Park Street', ll: [22.5527, 88.3520], cat: 'area', near: [['Park Street', 3]] },
    { id: 'sudder', name: 'Sudder Street & New Market', ll: [22.5597, 88.3518], cat: 'area', near: [['Esplanade', 8], ['Park Street', 8]], tip: 'The backpacker hotel area. Walkable to Esplanade, the Indian Museum and New Market.' },
    { id: 'victoria', name: 'Victoria Memorial', ll: [22.5448, 88.3426], cat: 'sight', near: [['Maidan', 12], ['Rabindra Sadan', 12]], tour: 'heritage-walk-kolkata' },
    { id: 'stpauls', name: "St Paul's Cathedral", ll: [22.5441, 88.3466], cat: 'sight', near: [['Rabindra Sadan', 7], ['Maidan', 8]], tour: 'heritage-walk-kolkata' },
    { id: 'museum', name: 'Indian Museum', ll: [22.5579, 88.3511], cat: 'sight', near: [['Park Street', 5], ['Esplanade', 9]], tour: 'heritage-walk-kolkata' },
    { id: 'planetarium', name: 'Birla Planetarium', ll: [22.5446, 88.3486], cat: 'sight', near: [['Rabindra Sadan', 6], ['Maidan', 7]] },
    { id: 'howrahbridge', name: 'Howrah Bridge', ll: [22.5851, 88.3468], cat: 'sight', near: [['Howrah', 10], ['Mahakaran', 18]], tour: 'sunrise-walk-kolkata' },
    { id: 'flowermarket', name: 'Mullick Ghat Flower Market', ll: [22.5822, 88.3496], cat: 'sight', near: [['Mahakaran', 15], ['Howrah', 15]], tip: 'Busiest at dawn. Walk across Howrah Bridge from Howrah station.', tour: 'sunrise-walk-kolkata' },
    { id: 'howrahstn', name: 'Howrah Railway Station', ll: [22.5839, 88.3427], cat: 'hub', near: [['Howrah', 3]], other: ['Ferry: Howrah to Babughat or other Kolkata-side ghats, a few minutes across the river, cheap and frequent in the daytime.', 'Bus: VS2 and AC-39 run between Howrah Station and the airport.'] },
    { id: 'sealdah', name: 'Sealdah Railway Station', ll: [22.5677, 88.3709], cat: 'hub', near: [['Sealdah', 3]] },
    { id: 'prinsep', name: 'Prinsep Ghat', ll: [22.5553, 88.3315], cat: 'sight', near: [['Esplanade', 35]], other: ['App cab or yellow taxi from Esplanade or Park Street: about 10–20 minutes.', 'Ferry: on the Sunrise River Walk you cross from Howrah to Prinsep Ghat by local ferry.'], tour: 'sunrise-walk-kolkata' },
    { id: 'kalighat', name: 'Kalighat Kali Temple', ll: [22.5203, 88.3426], cat: 'sight', near: [['Kalighat', 12], ['Jatin Das Park', 12]] },
    { id: 'dakshineswar', name: 'Dakshineswar Kali Temple', ll: [22.6551, 88.3575], cat: 'sight', near: [['Dakshineswar', 6]], tip: 'A covered skywalk links the metro and railway station to the temple.', other: ['Ferry: across the river to Belur Math.'] },
    { id: 'belur', name: 'Belur Math', ll: [22.6324, 88.3561], cat: 'sight', near: [], other: ['Ferry from Dakshineswar ghat across the Hooghly (combine both temples in one trip).', 'App cab from central Kolkata: about 45–75 minutes depending on traffic.'] },
    { id: 'kumartuli', name: 'Kumartuli (idol makers)', ll: [22.6005, 88.3615], cat: 'sight', near: [['Shobhabazar Sutanuti', 12]] },
    { id: 'college', name: 'College Street & Indian Coffee House', ll: [22.5754, 88.3634], cat: 'sight', near: [['Mahatma Gandhi Road', 12], ['Central', 15]] },
    { id: 'marble', name: 'Marble Palace', ll: [22.5813, 88.3604], cat: 'sight', near: [['Girish Park', 8], ['Mahatma Gandhi Road', 8]] },
    { id: 'jorasanko', name: 'Jorasanko Thakur Bari (Tagore House)', ll: [22.5853, 88.3591], cat: 'sight', near: [['Girish Park', 10]] },
    { id: 'nakhoda', name: 'Nakhoda Masjid', ll: [22.5785, 88.3540], cat: 'sight', near: [['Mahatma Gandhi Road', 10], ['Central', 10]] },
    { id: 'eden', name: 'Eden Gardens', ll: [22.5646, 88.3433], cat: 'sight', near: [['Esplanade', 15]] },
    { id: 'motherhouse', name: 'Mother House (Mother Teresa)', ll: [22.5528, 88.3645], cat: 'sight', near: [['Park Street', 20]], other: ['App cab or yellow taxi from Park Street: about 10 minutes.'] },
    { id: 'sarobar', name: 'Rabindra Sarobar lake', ll: [22.5121, 88.3603], cat: 'sight', near: [['Rabindra Sarobar', 10]] },
    { id: 'sciencecity', name: 'Science City', ll: [22.5394, 88.3958], cat: 'sight', near: [], other: ['App cab from Park Street or Esplanade: about 20–40 minutes.', 'Bus: VS3 (airport to Taratala) passes Sector V and Science City.'] },
    { id: 'sectorv', name: 'Salt Lake Sector V', ll: [22.5760, 88.4330], cat: 'area', near: [['Salt Lake Sector V', 5]] },
    { id: 'ecopark', name: 'Eco Park (New Town)', ll: [22.6025, 88.4677], cat: 'sight', near: [], other: ['App cab from Salt Lake Sector V or City Centre metro: about 15–25 minutes.', 'Bus: S12 and AC12 run between Howrah and New Town.', 'Saif\'s Eco Park & Biswa Bangla tour covers transfers between stops.'], tour: 'eco-park-kolkata-tour' },
    { id: 'biswabangla', name: 'Biswa Bangla Gate (New Town)', ll: [22.5857, 88.4752], cat: 'sight', near: [], other: ['App cab from Salt Lake Sector V metro: about 15 minutes.'], tour: 'eco-park-kolkata-tour' },
    { id: 'airport', name: 'Kolkata Airport (CCU)', ll: [22.6520, 88.4467], cat: 'hub', near: [['Jai Hind (Airport)', 8]], other: ['Prepaid taxi counter or app cab: about 45–90 minutes to central Kolkata.', 'Buses: VS1 to Esplanade, VS2 to Howrah Station, VS3 to Taratala via Sector V and Science City.', 'Saif can meet you at arrivals on a private tour.'] }
  ]
};
