export const MOCK_ITEMS = [
  {
    id: "item-101",
    type: "lost", // "lost" | "found"
    title: "16-inch MacBook Pro (M3 Max, Space Black)",
    category: "Electronics",
    brand: "Apple",
    model: "MacBook Pro 16\"",
    color: "Space Black",
    description: "Left in a dark gray Tom Bihn sleeve at the terminal 2 departures lounge near gate 42. Has a subtle matte developer sticker on the bottom left corner.",
    location: "SFO Airport Terminal 2, Lounge B",
    coordinates: { x: 48, y: 35 }, // percentage on Find My radar grid
    distance: "180 m away",
    date: "2026-11-25T14:30:00Z",
    hasAirTag: true,
    hasSerial: true,
    serialMasked: "C02G••••••Q1",
    reward: "$250 Reward",
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1200&q=80"
    ],
    status: "active", // "active" | "matched" | "reunited"
    verificationQuestion: "What developer sticker is located on the bottom left palm rest?",
    contactName: "Marcus Sterling",
    contactEmail: "m.sterling@icloud.com",
    contactPhone: "+1 (415) 555-0192",
    createdAt: "2026-11-25T15:10:00Z",
    timeline: [
      { step: "Reported", time: "Nov 25, 3:10 PM", desc: "Report filed by owner with AirTag beacon tracking." },
      { step: "Signal Logged", time: "Nov 25, 4:45 PM", desc: "Find My network picked up encrypted bluetooth ping." },
      { step: "Under Search", time: "Nov 25, Current", desc: "Terminal security and community notified." }
    ]
  },
  {
    id: "item-102",
    type: "found",
    title: "AirPods Pro (2nd Gen) with MagSafe Case",
    category: "Electronics",
    brand: "Apple",
    model: "AirPods Pro 2 USB-C",
    color: "White",
    description: "Found on a wooden bench at the campus central quad near the library fountain. Has an engraved initials mark on the back of the case.",
    location: "Stanford Campus Quad, Bench 14",
    coordinates: { x: 62, y: 58 },
    distance: "420 m away",
    date: "2026-11-26T08:45:00Z",
    hasAirTag: true,
    hasSerial: true,
    serialMasked: "H7FG••••••8K",
    reward: null,
    images: [
      "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?auto=format&fit=crop&w=1200&q=80"
    ],
    status: "active",
    verificationQuestion: "What 2 capital letters are laser engraved on the back of the charging case?",
    contactName: "Campus Safety Station #3",
    contactEmail: "safety-desk@university.edu",
    contactPhone: "+1 (650) 723-2300",
    createdAt: "2026-11-26T09:15:00Z",
    timeline: [
      { step: "Item Handed In", time: "Nov 26, 8:45 AM", desc: "Discovered by campus runner and brought to front desk." },
      { step: "Verified & Cataloged", time: "Nov 26, 9:15 AM", desc: "Inspected and serial masked on Find Board." }
    ]
  },
  {
    id: "item-103",
    type: "lost",
    title: "Titanium Apple Watch Ultra 2 with Ocean Band",
    category: "Watches & Jewelry",
    brand: "Apple",
    model: "Apple Watch Ultra 2",
    color: "Natural Titanium / Orange Band",
    description: "Slipped off during a lap swim session in locker room locker #48 or poolside shower area. Custom watchface had dual timezone complications.",
    location: "Olympic Athletic Club, Locker Room B",
    coordinates: { x: 30, y: 72 },
    distance: "1.2 km away",
    date: "2026-11-24T18:15:00Z",
    hasAirTag: false,
    hasSerial: true,
    serialMasked: "DY6T••••••9M",
    reward: "$150 Reward",
    images: [
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=1200&q=80"
    ],
    status: "active",
    verificationQuestion: "What secondary timezone was set on the digital modular face?",
    contactName: "Elena Rostova",
    contactEmail: "elena.r@me.com",
    contactPhone: "+1 (206) 555-8910",
    createdAt: "2026-11-24T19:00:00Z",
    timeline: [
      { step: "Reported Lost", time: "Nov 24, 7:00 PM", desc: "Marked as lost on Find My and synchronized here." }
    ]
  },
  {
    id: "item-104",
    type: "found",
    title: "Rimowa Classic Cabin Aluminum Suitcase",
    category: "Bags & Luggage",
    brand: "Rimowa",
    model: "Classic Cabin 36L",
    color: "Silver Aluminum",
    description: "Left unattended near high-speed train platform 4 ticket kiosk. Contains neatly folded tailored clothing and a leather toiletry kit. Clean condition.",
    location: "Grand Central Transit Hub, Platform 4",
    coordinates: { x: 75, y: 25 },
    distance: "850 m away",
    date: "2026-11-26T07:10:00Z",
    hasAirTag: true,
    hasSerial: true,
    serialMasked: "9735••••••01",
    reward: null,
    images: [
      "https://images.unsplash.com/photo-1581553680321-4fffae59fccd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=1200&q=80"
    ],
    status: "active",
    verificationQuestion: "What is the 3-digit combination preset on the left TSA lock latch?",
    contactName: "Transit Lost Property Office",
    contactEmail: "property-custody@transitgov.org",
    contactPhone: "+1 (212) 555-0344",
    createdAt: "2026-11-26T08:00:00Z",
    timeline: [
      { step: "Secured by Transit Police", time: "Nov 26, 7:30 AM", desc: "Moved to secure custody vault." },
      { step: "Listed on Find Board", time: "Nov 26, 8:00 AM", desc: "Public claim window opened." }
    ]
  },
  {
    id: "item-105",
    type: "lost",
    title: "Goyard Saint Sulpice Card Wallet",
    category: "Wallets & Cards",
    brand: "Goyard",
    model: "Saint Sulpice",
    color: "Black & Tan Chevron",
    description: "Dropped between booth seating at Blue Bottle Coffee. Contains California driver's license and two metal cards under the name Julian Vance.",
    location: "Blue Bottle Coffee, Mint Plaza",
    coordinates: { x: 42, y: 52 },
    distance: "310 m away",
    date: "2026-11-25T11:20:00Z",
    hasAirTag: false,
    hasSerial: false,
    serialMasked: null,
    reward: "$100 Cash Reward",
    images: [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1200&q=80"
    ],
    status: "active",
    verificationQuestion: "What specific state ID and last name is inside the center pouch?",
    contactName: "Julian Vance",
    contactEmail: "jvance@proton.me",
    contactPhone: "+1 (415) 555-6677",
    createdAt: "2026-11-25T12:00:00Z",
    timeline: [
      { step: "Reported Lost", time: "Nov 25, 12:00 PM", desc: "Notification broadcast to local cafe staff." }
    ]
  },
  {
    id: "item-106",
    type: "found",
    title: "Leica Q3 Full-Frame Compact Camera",
    category: "Electronics",
    brand: "Leica",
    model: "Q3 28mm f/1.7 Summilux",
    color: "Matte Black",
    description: "Found resting on an outdoor table under the olive tree at Tartine Bakery patio. Attached with an olive green rope neck strap and brass ring.",
    location: "Tartine Bakery Patio, Valencia St",
    coordinates: { x: 55, y: 70 },
    distance: "650 m away",
    date: "2026-11-25T16:40:00Z",
    hasAirTag: true,
    hasSerial: true,
    serialMasked: "5829••••••41",
    reward: null,
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1200&q=80"
    ],
    status: "active",
    verificationQuestion: "What brand of SD card is inside the battery door compartment?",
    contactName: "Cafe Manager (Sarah K.)",
    contactEmail: "valencia@tartinebakery.com",
    contactPhone: "+1 (415) 555-8290",
    createdAt: "2026-11-25T17:15:00Z",
    timeline: [
      { step: "Safely Stored in Safe", time: "Nov 25, 5:00 PM", desc: "Manager placed camera in locked back-office safe." },
      { step: "Published on Find", time: "Nov 25, 5:15 PM", desc: "AirTag detected and broadcast to owner network." }
    ]
  },
  {
    id: "item-107",
    type: "found",
    title: "BMW M-Sport Digital Key Fob with Hermès AirTag Charm",
    category: "Keys & Fobs",
    brand: "BMW / Apple Hermès",
    model: "Digital Display Smart Key",
    color: "Indigo Leather Charm / Black Fob",
    description: "Discovered near the pedestrian charging stations at Santana Row North Garage level 2. Hermès swift leather loop attached with engraved keyring.",
    location: "Santana Row North Garage, EV Bay 12",
    coordinates: { x: 68, y: 40 },
    distance: "950 m away",
    date: "2026-11-26T10:15:00Z",
    hasAirTag: true,
    hasSerial: false,
    serialMasked: null,
    reward: null,
    images: [
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80"
    ],
    status: "active",
    verificationQuestion: "What letter is heat-stamped into the Hermès leather clover fob?",
    contactName: "Santana Row Security Desk",
    contactEmail: "security@santanarow.com",
    contactPhone: "+1 (408) 555-7788",
    createdAt: "2026-11-26T10:45:00Z",
    timeline: [
      { step: "Handed to Security Patrol", time: "Nov 26, 10:15 AM", desc: "Logged into digital dispatch log." }
    ]
  },
  {
    id: "item-108",
    type: "lost",
    title: "Oliver Peoples 'Gregory Peck' Tortoise Glasses",
    category: "Personal Accessories",
    brand: "Oliver Peoples",
    model: "Gregory Peck Optical (OV5186)",
    color: "Amber Tortoise Acetate",
    description: "Left on reading table 8 in the Arts & Architecture section of the central library. Inside a brown magnetic closure hard case with silk cloth.",
    location: "San Francisco Public Library, 4th Floor Reading Room",
    coordinates: { x: 38, y: 45 },
    distance: "510 m away",
    date: "2026-11-23T15:00:00Z",
    hasAirTag: false,
    hasSerial: false,
    serialMasked: null,
    reward: "$50 Reward",
    images: [
      "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1200&q=80"
    ],
    status: "reunited",
    verificationQuestion: "What color is the microfiber cleaning cloth inside the case?",
    contactName: "David Sterling",
    contactEmail: "d.sterling@alumni.stanford.edu",
    contactPhone: "+1 (415) 555-1982",
    createdAt: "2026-11-23T15:45:00Z",
    timeline: [
      { step: "Reported Lost", time: "Nov 23, 3:45 PM", desc: "Owner noticed missing reading glasses." },
      { step: "Located by Staff", time: "Nov 24, 10:00 AM", desc: "Librarian matched description with item in return bin." },
      { step: "Reunited", time: "Nov 24, 2:15 PM", desc: "Owner verified and retrieved at central desk." }
    ]
  }
];

export const CATEGORIES = [
  "All Items",
  "Electronics",
  "Bags & Luggage",
  "Wallets & Cards",
  "Keys & Fobs",
  "Watches & Jewelry",
  "Personal Accessories"
];
