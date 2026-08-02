/**
 * data.js — Local JSON seed data for Event Registration System
 * Initializes localStorage with events, users, registrations, and categories
 * on the very first page load.
 */

// ──────────────────────────────────────────────
// Categories
// ──────────────────────────────────────────────
const CATEGORIES = [
  { id: 1, name: 'Technology', icon: '💻', color: '#6366f1' },
  { id: 2, name: 'Business',   icon: '💼', color: '#8b5cf6' },
  { id: 3, name: 'Arts & Culture', icon: '🎨', color: '#ec4899' },
  { id: 4, name: 'Sports & Fitness', icon: '⚽', color: '#10b981' },
  { id: 5, name: 'Music',      icon: '🎵', color: '#f59e0b' },
  { id: 6, name: 'Education',  icon: '📚', color: '#3b82f6' },
  { id: 7, name: 'Networking', icon: '🤝', color: '#14b8a6' },
  { id: 8, name: 'Health & Wellness', icon: '🧘', color: '#06b6d4' }
];

// ──────────────────────────────────────────────
// Events
// ──────────────────────────────────────────────
const EVENTS_DATA = [
  {
    id: 1,
    title: 'Tech Innovation Summit 2026',
    description: 'Join industry leaders for a day of cutting-edge technology presentations, hands-on workshops, and networking opportunities. Explore the latest in AI, blockchain, cloud computing, and quantum technologies that are shaping the future of software development.',
    category: 'Technology',
    categoryId: 1,
    date: '2026-08-15',
    time: '09:00',
    endTime: '17:00',
    venue: 'Moscone Convention Center, San Francisco',
    organizer: 'TechVentures Inc.',
    totalSeats: 500,
    registeredSeats: 342,
    price: 0,
    image: 'event-tech.webp',
    featured: true,
    speakers: [
      { name: 'Dr. Sarah Chen', role: 'AI Research Lead, DeepMind' },
      { name: 'Michael Torres', role: 'CTO, CloudScale' },
      { name: 'Priya Sharma', role: 'VP Engineering, DataFlow' }
    ],
    agenda: [
      { time: '09:00 – 09:30', title: 'Registration & Networking', description: 'Check-in and morning coffee' },
      { time: '09:30 – 10:30', title: 'Keynote: The Future of AI', description: 'Dr. Sarah Chen presents the latest breakthroughs in artificial intelligence' },
      { time: '10:45 – 12:00', title: 'Workshop: Cloud Architecture', description: 'Hands-on session with Michael Torres on scalable cloud solutions' },
      { time: '12:00 – 13:00', title: 'Lunch Break', description: 'Networking lunch with speakers and attendees' },
      { time: '13:00 – 14:30', title: 'Panel: Data Engineering', description: 'Industry leaders discuss modern data pipelines and analytics' },
      { time: '14:45 – 16:00', title: 'Breakout Sessions', description: 'Choose from 4 specialized tracks' },
      { time: '16:00 – 17:00', title: 'Closing & Awards', description: 'Wrap-up, hackathon results, and networking' }
    ],
    status: 'upcoming'
  },
  {
    id: 2,
    title: 'Startup Pitch Night',
    description: 'Watch 10 promising startups pitch their ideas to a panel of top venture capitalists. Network with founders, investors, and fellow entrepreneurs in an electrifying evening of innovation and ambition.',
    category: 'Business',
    categoryId: 2,
    date: '2026-08-22',
    time: '18:00',
    endTime: '21:00',
    venue: 'Innovation Hub, New York',
    organizer: "Founder's Circle",
    totalSeats: 200,
    registeredSeats: 187,
    price: 0,
    image: 'event-business.webp',
    featured: true,
    speakers: [
      { name: 'James Wright', role: 'Managing Partner, Velocity VC' },
      { name: 'Linda Park', role: 'Angel Investor & Startup Advisor' }
    ],
    agenda: [
      { time: '18:00 – 18:30', title: 'Welcome Reception', description: 'Drinks and networking' },
      { time: '18:30 – 20:00', title: 'Startup Pitches', description: '10 startups, 5 minutes each plus Q&A' },
      { time: '20:00 – 20:30', title: 'Judges Deliberation', description: 'Networking break while judges score' },
      { time: '20:30 – 21:00', title: 'Awards & Closing', description: 'Winner announcement and closing remarks' }
    ],
    status: 'upcoming'
  },
  {
    id: 3,
    title: 'Digital Art Exhibition',
    description: 'Experience the intersection of technology and creativity. This exhibition showcases interactive digital installations, NFT galleries, and live digital art performances from artists around the globe.',
    category: 'Arts & Culture',
    categoryId: 3,
    date: '2026-09-05',
    time: '10:00',
    endTime: '20:00',
    venue: 'Modern Art Gallery, Los Angeles',
    organizer: 'ArtTech Collective',
    totalSeats: 300,
    registeredSeats: 156,
    price: 0,
    image: 'event-art.webp',
    featured: false,
    speakers: [
      { name: 'Yuki Tanaka', role: 'Digital Artist & Technologist' },
      { name: 'Carlos Rivera', role: 'Interactive Installation Designer' }
    ],
    agenda: [
      { time: '10:00 – 12:00', title: 'Gallery Open', description: 'Self-guided tour of digital installations' },
      { time: '12:00 – 13:00', title: 'Artist Talk: Yuki Tanaka', description: 'The evolution of digital art' },
      { time: '14:00 – 16:00', title: 'Workshop: Create Your NFT', description: 'Hands-on digital art creation session' },
      { time: '17:00 – 20:00', title: 'Live Performance', description: 'Interactive light and sound experience' }
    ],
    status: 'upcoming'
  },
  {
    id: 4,
    title: 'Marathon Training Bootcamp',
    description: 'Prepare for your next marathon with expert coaches. This intensive bootcamp covers running techniques, nutrition planning, injury prevention, and mental preparation strategies.',
    category: 'Sports & Fitness',
    categoryId: 4,
    date: '2026-09-12',
    time: '06:00',
    endTime: '12:00',
    venue: 'City Sports Complex, Chicago',
    organizer: 'RunStrong Athletics',
    totalSeats: 100,
    registeredSeats: 78,
    price: 0,
    image: 'event-sports.webp',
    featured: false,
    speakers: [
      { name: 'Coach David Kim', role: 'Olympic Running Coach' },
      { name: 'Dr. Emma Watson', role: 'Sports Nutritionist' }
    ],
    agenda: [
      { time: '06:00 – 07:00', title: 'Warm-up & Assessment', description: 'Fitness assessment and dynamic warm-up' },
      { time: '07:00 – 09:00', title: 'Training Session', description: 'Interval training and technique drills' },
      { time: '09:00 – 09:30', title: 'Nutrition Workshop', description: 'Race-day nutrition planning with Dr. Watson' },
      { time: '09:30 – 11:00', title: 'Recovery & Prevention', description: 'Injury prevention and recovery techniques' },
      { time: '11:00 – 12:00', title: 'Q&A & Wrap-up', description: 'Open session with coaches' }
    ],
    status: 'upcoming'
  },
  {
    id: 5,
    title: 'Jazz & Blues Festival',
    description: 'A weekend celebration of jazz and blues featuring world-renowned musicians, emerging artists, and jam sessions. Enjoy food trucks, craft beverages, and the best live music under the stars.',
    category: 'Music',
    categoryId: 5,
    date: '2026-09-19',
    time: '15:00',
    endTime: '23:00',
    venue: 'Riverside Park Amphitheatre, Austin',
    organizer: 'Harmony Events',
    totalSeats: 1000,
    registeredSeats: 623,
    price: 0,
    image: 'event-tech.webp',
    featured: true,
    speakers: [
      { name: 'Marcus Johnson', role: 'Jazz Pianist & Composer' },
      { name: 'Elena Vasquez', role: 'Blues Vocalist' },
      { name: 'The River City Band', role: 'Live Jazz Ensemble' }
    ],
    agenda: [
      { time: '15:00 – 16:00', title: 'Gates Open', description: 'Explore food and craft vendors' },
      { time: '16:00 – 17:30', title: 'Emerging Artists Showcase', description: 'Up-and-coming jazz musicians perform' },
      { time: '18:00 – 19:30', title: 'Marcus Johnson Trio', description: 'Contemporary jazz performance' },
      { time: '20:00 – 21:30', title: 'Elena Vasquez', description: 'Blues headliner performance' },
      { time: '22:00 – 23:00', title: 'Open Jam Session', description: 'All musicians welcome on stage' }
    ],
    status: 'upcoming'
  },
  {
    id: 6,
    title: 'Machine Learning Workshop',
    description: 'Hands-on workshop covering fundamentals and advanced topics in machine learning. Bring your laptop and learn to build, train, and deploy real ML models from scratch using Python.',
    category: 'Education',
    categoryId: 6,
    date: '2026-10-03',
    time: '09:00',
    endTime: '16:00',
    venue: 'University Tech Center, Boston',
    organizer: 'DataScience Academy',
    totalSeats: 60,
    registeredSeats: 54,
    price: 0,
    image: 'event-business.webp',
    featured: false,
    speakers: [
      { name: 'Prof. Alan Kumar', role: 'ML Researcher, MIT' },
      { name: 'Rachel Green', role: 'Senior Data Scientist, TechCorp' }
    ],
    agenda: [
      { time: '09:00 – 10:30', title: 'ML Fundamentals', description: 'Core concepts and mathematical foundations' },
      { time: '10:45 – 12:00', title: 'Hands-on: Supervised Learning', description: 'Building classification and regression models' },
      { time: '12:00 – 13:00', title: 'Lunch Break', description: 'Networking with fellow data enthusiasts' },
      { time: '13:00 – 14:30', title: 'Deep Learning & Neural Networks', description: 'Introduction to neural network architectures' },
      { time: '14:45 – 16:00', title: 'Project & Wrap-up', description: 'Build and deploy your own ML model' }
    ],
    status: 'upcoming'
  },
  {
    id: 7,
    title: 'Entrepreneurs Networking Mixer',
    description: 'Connect with fellow entrepreneurs, mentors, and investors in a relaxed rooftop setting. Share ideas, find co-founders, and build lasting professional relationships over craft cocktails.',
    category: 'Networking',
    categoryId: 7,
    date: '2026-10-10',
    time: '17:00',
    endTime: '20:00',
    venue: 'Skyline Rooftop Bar, Miami',
    organizer: 'StartupConnect',
    totalSeats: 150,
    registeredSeats: 89,
    price: 0,
    image: 'event-art.webp',
    featured: false,
    speakers: [],
    agenda: [
      { time: '17:00 – 17:30', title: 'Welcome & Ice Breakers', description: 'Fun networking activities to get started' },
      { time: '17:30 – 18:30', title: 'Speed Networking', description: '3-minute rounds with fellow entrepreneurs' },
      { time: '18:30 – 19:00', title: 'Lightning Talks', description: '5 entrepreneurs share their journey in 3 minutes' },
      { time: '19:00 – 20:00', title: 'Open Networking', description: 'Free-form networking with drinks and appetizers' }
    ],
    status: 'upcoming'
  },
  {
    id: 8,
    title: 'Mindfulness & Meditation Retreat',
    description: 'A full-day retreat focused on mindfulness practices, guided meditation, yoga, and stress management techniques designed for busy professionals seeking balance.',
    category: 'Health & Wellness',
    categoryId: 8,
    date: '2026-10-17',
    time: '08:00',
    endTime: '17:00',
    venue: 'Serenity Gardens, Portland',
    organizer: 'WellBeing Institute',
    totalSeats: 80,
    registeredSeats: 45,
    price: 0,
    image: 'event-sports.webp',
    featured: false,
    speakers: [
      { name: 'Zen Master Aiko', role: 'Meditation Teacher, 20+ Years' },
      { name: 'Dr. Natalie Stone', role: 'Psychologist & Mindfulness Expert' }
    ],
    agenda: [
      { time: '08:00 – 09:00', title: 'Morning Yoga', description: 'Gentle yoga flow to start the day' },
      { time: '09:00 – 10:30', title: 'Guided Meditation', description: 'Deep meditation practice with Zen Master Aiko' },
      { time: '10:45 – 12:00', title: 'Workshop: Stress Management', description: 'Practical tools for everyday stress relief' },
      { time: '12:00 – 13:00', title: 'Mindful Lunch', description: 'Silent, mindful eating experience' },
      { time: '13:00 – 14:30', title: 'Nature Walk', description: 'Guided walking meditation in the gardens' },
      { time: '14:45 – 16:00', title: 'Journaling & Reflection', description: 'Guided self-reflection exercises' },
      { time: '16:00 – 17:00', title: 'Closing Circle', description: 'Group sharing and closing ceremony' }
    ],
    status: 'upcoming'
  },
  {
    id: 9,
    title: 'Cybersecurity Conference 2026',
    description: 'Stay ahead of emerging cyber threats with insights from top security experts. Topics include zero-trust architecture, threat intelligence, incident response, and security automation.',
    category: 'Technology',
    categoryId: 1,
    date: '2026-10-24',
    time: '09:00',
    endTime: '17:00',
    venue: 'Tech Campus Auditorium, Seattle',
    organizer: 'SecureNet Global',
    totalSeats: 400,
    registeredSeats: 267,
    price: 0,
    image: 'event-tech.webp',
    featured: true,
    speakers: [
      { name: 'Alex Morgan', role: 'CISO, CyberShield Corp' },
      { name: 'Dr. Jennifer Liu', role: 'Cryptography Researcher, Stanford' }
    ],
    agenda: [
      { time: '09:00 – 10:00', title: 'Keynote: Threat Landscape 2026', description: 'Overview of current and emerging threats' },
      { time: '10:15 – 11:30', title: 'Zero-Trust Architecture', description: 'Implementing zero-trust in enterprise environments' },
      { time: '11:45 – 12:45', title: 'Hands-on Lab', description: 'Penetration testing workshop for beginners' },
      { time: '13:30 – 15:00', title: 'Panel Discussion', description: 'The future of security automation and AI-driven defense' },
      { time: '15:15 – 17:00', title: 'CTF Competition', description: 'Capture the flag challenge with prizes' }
    ],
    status: 'upcoming'
  },
  {
    id: 10,
    title: 'Creative Writing Masterclass',
    description: 'Unlock your creative potential in this interactive writing masterclass. Learn storytelling techniques, character development, world-building, and get personal feedback from published authors.',
    category: 'Education',
    categoryId: 6,
    date: '2026-11-01',
    time: '10:00',
    endTime: '15:00',
    venue: 'Central Public Library, Denver',
    organizer: "Writers' Guild",
    totalSeats: 40,
    registeredSeats: 28,
    price: 0,
    image: 'event-art.webp',
    featured: false,
    speakers: [
      { name: 'Author Jane Mitchell', role: 'Bestselling Author & Writing Coach' }
    ],
    agenda: [
      { time: '10:00 – 11:30', title: 'Storytelling Fundamentals', description: 'Structure, pacing, and narrative voice' },
      { time: '11:45 – 12:45', title: 'Character Development', description: 'Creating memorable, multi-dimensional characters' },
      { time: '12:45 – 13:30', title: 'Lunch Break', description: 'Informal discussion with Jane Mitchell' },
      { time: '13:30 – 14:30', title: 'Writing Exercise', description: 'Guided creative writing session' },
      { time: '14:30 – 15:00', title: 'Peer Review & Feedback', description: 'Share your work and receive constructive feedback' }
    ],
    status: 'upcoming'
  },
  {
    id: 11,
    title: 'Venture Capital Forum',
    description: 'A premier gathering of venture capitalists, angel investors, and fund managers discussing investment trends, emerging sectors, portfolio strategy, and deal-making in the current economic climate.',
    category: 'Business',
    categoryId: 2,
    date: '2026-11-08',
    time: '09:00',
    endTime: '17:00',
    venue: 'Grand Hyatt Conference Center, San Francisco',
    organizer: 'VC Alliance',
    totalSeats: 250,
    registeredSeats: 198,
    price: 0,
    image: 'event-business.webp',
    featured: false,
    speakers: [
      { name: 'Robert Chang', role: 'General Partner, Apex Ventures' },
      { name: 'Sarah Williams', role: 'Founder & CEO, Growth Capital' }
    ],
    agenda: [
      { time: '09:00 – 10:00', title: 'State of VC 2026', description: 'Market overview and investment trends' },
      { time: '10:15 – 11:30', title: 'Sector Focus: AI & Deep Tech', description: 'Investment opportunities in artificial intelligence' },
      { time: '11:45 – 12:45', title: 'Panel: Early vs Late Stage', description: 'Investment strategy discussion and debate' },
      { time: '13:30 – 15:00', title: 'Deal Room', description: 'Structured investor-startup one-on-one meetings' },
      { time: '15:15 – 17:00', title: 'LP Summit', description: 'Limited partner relations and fundraising strategies' }
    ],
    status: 'upcoming'
  },
  {
    id: 12,
    title: 'Electronic Music Festival',
    description: 'Two stages, 15 DJs, and an unforgettable night of electronic music. Featuring house, techno, trance, and ambient genres with world-class sound systems, lighting rigs, and visual art.',
    category: 'Music',
    categoryId: 5,
    date: '2026-11-15',
    time: '19:00',
    endTime: '02:00',
    venue: 'Warehouse District Venue, Detroit',
    organizer: 'BeatDrop Productions',
    totalSeats: 800,
    registeredSeats: 512,
    price: 0,
    image: 'event-sports.webp',
    featured: false,
    speakers: [
      { name: 'DJ Eclipse', role: 'International DJ & Producer' },
      { name: 'Synthwave Collective', role: 'Live Electronic Act' }
    ],
    agenda: [
      { time: '19:00 – 20:00', title: 'Doors Open', description: 'Early entry and warm-up DJs on Stage B' },
      { time: '20:00 – 22:00', title: 'Stage A: House & Techno', description: 'Opening DJ sets and visual installations' },
      { time: '22:00 – 00:00', title: 'Main Stage: DJ Eclipse', description: 'Headliner performance' },
      { time: '00:00 – 02:00', title: 'Late Night Sets', description: 'Ambient and downtempo sets to close the night' }
    ],
    status: 'upcoming'
  }
];

// ──────────────────────────────────────────────
// Users
// ──────────────────────────────────────────────
const USERS_DATA = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@eventify.com',
    password: 'admin123',
    role: 'admin',
    phone: '+1 (555) 000-0001',
    bio: 'Platform administrator and event management expert with 8 years of experience in organizing large-scale tech conferences.',
    avatar: '',
    joinedDate: '2025-01-15'
  },
  {
    id: 2,
    name: 'Eklavya Singh',
    email: 'eklavya@example.com',
    password: 'user123',
    role: 'user',
    phone: '+91 98765 43210',
    bio: 'Software engineering student passionate about technology, innovation, and building products that make a difference.',
    avatar: '',
    joinedDate: '2025-06-10'
  },
  {
    id: 3,
    name: 'Jane Cooper',
    email: 'jane@example.com',
    password: 'user123',
    role: 'user',
    phone: '+1 (555) 123-4567',
    bio: 'Marketing professional with a keen interest in tech events, startup ecosystems, and professional networking.',
    avatar: '',
    joinedDate: '2025-09-20'
  }
];

// ──────────────────────────────────────────────
// Registrations
// ──────────────────────────────────────────────
const REGISTRATIONS_DATA = [
  { id: 1, userId: 2, eventId: 1, registeredAt: '2026-07-10T14:30:00', status: 'confirmed' },
  { id: 2, userId: 2, eventId: 3, registeredAt: '2026-07-12T09:15:00', status: 'confirmed' },
  { id: 3, userId: 2, eventId: 5, registeredAt: '2026-07-14T11:00:00', status: 'confirmed' },
  { id: 4, userId: 2, eventId: 9, registeredAt: '2026-07-15T16:45:00', status: 'cancelled' },
  { id: 5, userId: 3, eventId: 1, registeredAt: '2026-07-11T10:00:00', status: 'confirmed' },
  { id: 6, userId: 3, eventId: 2, registeredAt: '2026-07-13T13:20:00', status: 'confirmed' },
  { id: 7, userId: 3, eventId: 6, registeredAt: '2026-07-16T08:30:00', status: 'confirmed' }
];

// ──────────────────────────────────────────────
// Initialize localStorage on first visit
// ──────────────────────────────────────────────
function initializeData() {
  if (!localStorage.getItem('eventify_initialized')) {
    localStorage.setItem('eventify_events', JSON.stringify(EVENTS_DATA));
    localStorage.setItem('eventify_users', JSON.stringify(USERS_DATA));
    localStorage.setItem('eventify_registrations', JSON.stringify(REGISTRATIONS_DATA));
    localStorage.setItem('eventify_categories', JSON.stringify(CATEGORIES));
    localStorage.setItem('eventify_next_event_id', String(EVENTS_DATA.length + 1));
    localStorage.setItem('eventify_next_user_id', String(USERS_DATA.length + 1));
    localStorage.setItem('eventify_next_reg_id', String(REGISTRATIONS_DATA.length + 1));
    localStorage.setItem('eventify_initialized', 'true');
    console.log('[Eventify] Data initialized in localStorage');
  }
}

// Run immediately
initializeData();
