export const featuredEvents = [
  {
    id: '1',
    title: 'Summer Music Festival 2024',
    description: 'Join us for the biggest summer music festival featuring top artists from around the world. Three days of non-stop music, food, and fun!',
    category: 'festival',
    date: '2024-07-15',
    time: '14:00',
    venue: {
      name: 'Central Park Amphitheater',
      address: '123 Park Avenue',
      city: 'New York',
      state: 'NY',
      zipCode: '10001'
    },
    images: [
      {
        public_id: 'festival1',
        url: '/images/events/festival1.jpg'
      }
    ],
    ticketTypes: [
      {
        name: 'general',
        price: 99,
        quantity: 1000,
        sold: 450,
        description: 'General Admission - Standing Area'
      },
      {
        name: 'vip',
        price: 199,
        quantity: 200,
        sold: 120,
        description: 'VIP Access with Premium Viewing'
      }
    ],
    isFeatured: true,
    totalTickets: 1200,
    ticketsSold: 570,
    organizer: {
      name: 'Music Events Inc',
      email: 'events@music.com'
    }
  },
  {
    id: '2',
    title: 'Tech Conference 2024',
    description: 'Annual technology conference featuring industry leaders, workshops, and networking opportunities for tech enthusiasts.',
    category: 'conference',
    date: '2024-08-20',
    time: '09:00',
    venue: {
      name: 'Convention Center',
      address: '456 Tech Boulevard',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94102'
    },
    images: [
      {
        public_id: 'conference1',
        url: '/images/events/conference1.jpg'
      }
    ],
    ticketTypes: [
      {
        name: 'early-bird',
        price: 299,
        quantity: 100,
        sold: 100,
        description: 'Early Bird Special'
      },
      {
        name: 'regular',
        price: 399,
        quantity: 400,
        sold: 250,
        description: 'Regular Admission'
      },
      {
        name: 'vip',
        price: 599,
        quantity: 50,
        sold: 30,
        description: 'VIP with Backstage Access'
      }
    ],
    isFeatured: true,
    totalTickets: 550,
    ticketsSold: 380,
    organizer: {
      name: 'Tech Summit Org',
      email: 'info@techsummit.com'
    }
  },
  {
    id: '3',
    title: 'Basketball Championship Finals',
    description: 'Watch the top teams battle for the championship title in an exciting basketball showdown.',
    category: 'sports',
    date: '2024-06-10',
    time: '19:30',
    venue: {
      name: 'City Arena',
      address: '789 Sports Street',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60601'
    },
    images: [
      {
        public_id: 'sports1',
        url: '/images/events/sports1.jpg'
      }
    ],
    ticketTypes: [
      {
        name: 'general',
        price: 75,
        quantity: 5000,
        sold: 4200,
        description: 'General Seating'
      },
      {
        name: 'vip',
        price: 150,
        quantity: 200,
        sold: 180,
        description: 'VIP Courtside Seats'
      }
    ],
    isFeatured: true,
    totalTickets: 5200,
    ticketsSold: 4380,
    organizer: {
      name: 'Sports Events LLC',
      email: 'tickets@sportsevents.com'
    }
  },
  {
    id: '4',
    title: 'Broadway Musical: The Phantom',
    description: 'Experience the magic of Broadway with this spectacular musical production featuring amazing performances.',
    category: 'theater',
    date: '2024-09-05',
    time: '20:00',
    venue: {
      name: 'Grand Theater',
      address: '321 Broadway',
      city: 'New York',
      state: 'NY',
      zipCode: '10002'
    },
    images: [
      {
        public_id: 'theater1',
        url: '/images/events/theater1.jpg'
      }
    ],
    ticketTypes: [
      {
        name: 'regular',
        price: 89,
        quantity: 300,
        sold: 150,
        description: 'Standard Seating'
      },
      {
        name: 'premium',
        price: 149,
        quantity: 100,
        sold: 60,
        description: 'Premium Orchestra Seats'
      }
    ],
    isFeatured: true,
    totalTickets: 400,
    ticketsSold: 210,
    organizer: {
      name: 'Broadway Productions',
      email: 'boxoffice@broadway.com'
    }
  }
];

export const categories = [
  { id: 'concert', name: 'Concerts', icon: '🎵', color: 'bg-purple-500' },
  { id: 'sports', name: 'Sports', icon: '⚽', color: 'bg-green-500' },
  { id: 'theater', name: 'Theater', icon: '🎭', color: 'bg-red-500' },
  { id: 'conference', name: 'Conferences', icon: '💼', color: 'bg-blue-500' },
  { id: 'workshop', name: 'Workshops', icon: '🔧', color: 'bg-yellow-500' },
  { id: 'festival', name: 'Festivals', icon: '🎪', color: 'bg-pink-500' },
  { id: 'other', name: 'Other', icon: '🎉', color: 'bg-gray-500' }
];