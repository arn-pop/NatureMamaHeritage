// ── Product Lines ──
export const products = [
  {
    id: 1,
    name: 'Vitalité Boost',
    price: 32.00,
    category: 'vitality',
    goal: 'energy',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80',
    description: 'A synergistic blend of ginseng, guarana, and royal jelly. Cold-extracted to preserve active ingredients. One month of natural energy.',
    tags: ['energy', 'focus'],
    badge: 'Best Seller',
  },
  {
    id: 2,
    name: 'Vitalité Endurance',
    price: 35.00,
    category: 'vitality',
    goal: 'energy',
    image: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=600&q=80',
    description: 'Maca, spirulina, and iron-rich nettle for sustained vitality. Ideal for active lifestyles and demanding schedules.',
    tags: ['energy', 'endurance'],
  },
  {
    id: 3,
    name: 'Sérénité Zen',
    price: 29.00,
    category: 'serenity',
    goal: 'stress',
    image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&q=80',
    description: 'Valerian, passionflower, and magnesium from Alpine springs. A natural path to calm and restful sleep.',
    tags: ['relaxation', 'sleep'],
    badge: 'New',
  },
  {
    id: 4,
    name: 'Sérénité Équilibre',
    price: 34.00,
    category: 'serenity',
    goal: 'stress',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&q=80',
    description: 'Ashwagandha, saffron, and B-vitamins for emotional balance. Formulated to support daily resilience.',
    tags: ['balance', 'mood'],
  },
  {
    id: 5,
    name: 'Immunité Bouclier',
    price: 38.00,
    category: 'immunity',
    goal: 'immunity',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&q=80',
    description: 'Echinacea, propolis, and vitamin C from acerola. A powerful shield for your natural defenses, all year round.',
    tags: ['immunity', 'defense'],
    badge: 'Popular',
  },
  {
    id: 6,
    name: 'Immunité Hiver',
    price: 42.00,
    category: 'immunity',
    goal: 'immunity',
    image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=600&q=80',
    description: 'Elderberry, thyme, and zinc for reinforced winter protection. Our most concentrated immunity formula.',
    tags: ['immunity', 'winter'],
  },
  {
    id: 7,
    name: 'Junior Croissance',
    price: 25.00,
    category: 'children',
    goal: 'children',
    image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=600&q=80',
    description: 'Gentle, child-friendly gummies with calcium, vitamin D, and omega-3. Supports healthy growth from age 4.',
    tags: ['growth', 'children'],
  },
  {
    id: 8,
    name: 'Junior Défenses',
    price: 27.00,
    category: 'children',
    goal: 'children',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80',
    description: 'Propolis, acerola, and probiotics in a delicious syrup. Gentle immune support designed for children.',
    tags: ['immunity', 'children'],
  },
]

export const categories = [
  { key: 'all', label: 'All Products' },
  { key: 'vitality', label: 'Vitality Line', icon: '⚡', color: '#E8A838' },
  { key: 'serenity', label: 'Serenity Line', icon: '🧘', color: '#7A9E7E' },
  { key: 'immunity', label: 'Immunity Line', icon: '🛡️', color: '#5B8DB8' },
  { key: 'children', label: "Children's Line", icon: '🌱', color: '#D4845A' },
]

// ── Testimonials ──
export const testimonials = [
  {
    name: 'Claire D.',
    location: 'Lyon, France',
    text: "Vitalité Boost has transformed my mornings. I feel energized naturally, without the crash I used to get from coffee. The quality is truly exceptional.",
    rating: 5,
    product: 'Vitalité Boost',
  },
  {
    name: 'Thomas M.',
    location: 'Paris, France',
    text: "As a father of two, Sérénité Zen has been a game-changer for my sleep. I finally rest deeply and wake up refreshed. Merci NatureMama!",
    rating: 5,
    product: 'Sérénité Zen',
  },
  {
    name: 'Sophie L.',
    location: 'Bordeaux, France',
    text: "I love that I can trace every ingredient back to its source. The transparency and quality of Immunité Bouclier gave me confidence through the entire winter.",
    rating: 5,
    product: 'Immunité Bouclier',
  },
  {
    name: 'Marc B.',
    location: 'Annecy, France',
    text: "My daughter loves the Junior Croissance gummies. Knowing they're 100% natural and organic gives me peace of mind as a parent.",
    rating: 5,
    product: 'Junior Croissance',
  },
  {
    name: 'Isabelle R.',
    location: 'Marseille, France',
    text: "Finally a brand that combines real science with ancestral wisdom. The Sérénité Équilibre has helped me manage stress in a way nothing else could.",
    rating: 4,
    product: 'Sérénité Équilibre',
  },
]

// ── Company Timeline ──
export const timeline = [
  { year: '2023', title: 'The Vision is Born', description: 'Inspired by the richness of French Alpine biodiversity, NatureMama Heritage is founded with a mission to make ancestral plant wisdom accessible to all.' },
  { year: '2023', title: 'R&D & Formulation', description: 'Development of our patented cold-extraction process. Exclusive partnerships established with local Alpine producers and organic farms.' },
  { year: '2024', title: 'European Organic Certification', description: 'All products achieve European organic certification and the "Mission-Driven Company" label. First product lines launched.' },
  { year: '2024', title: 'E-Commerce Launch', description: 'NatureMamaHeritage.com goes live. Distribution begins in pharmacies and organic stores across major French cities.' },
  { year: '2025', title: 'Growing the Community', description: 'Personalized online consultations launch. Active reforestation program begins. Community grows to thousands of loyal customers.' },
  { year: '2026', title: 'European Expansion', description: 'Geographic expansion beyond France. Premium service development and new product lines for underserved segments.' },
]

// ── Stats ──
export const stats = [
  { value: 100, suffix: '%', label: 'Natural Ingredients' },
  { value: 4, suffix: '', label: 'Product Lines' },
  { value: 1, suffix: '%', label: 'Revenue for Biodiversity' },
  { value: 100, suffix: '%', label: 'Recyclable Packaging' },
]

// ── Gallery ──
export const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', alt: 'French Alps landscape' },
  { src: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80', alt: 'Natural ingredients preparation' },
  { src: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80', alt: 'Organic herb garden' },
  { src: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80', alt: 'Product formulation' },
  { src: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800&q=80', alt: 'Herbal infusions' },
  { src: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=80', alt: 'Essential plant extracts' },
  { src: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&q=80', alt: 'Natural honey and propolis' },
  { src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80', alt: 'Alpine botanical garden' },
]

// ── Product Quiz ──
export const quizQuestions = [
  {
    question: 'What is your primary wellness goal?',
    options: [
      { text: 'More energy and focus throughout the day', value: 'energy' },
      { text: 'Better stress management and sleep', value: 'stress' },
      { text: 'Stronger immune defenses', value: 'immunity' },
      { text: 'Natural supplements for my children', value: 'children' },
    ],
  },
  {
    question: 'How would you describe your current lifestyle?',
    options: [
      { text: 'Very active — I need sustained energy', value: 'active' },
      { text: 'Demanding — I struggle with stress and fatigue', value: 'stressed' },
      { text: 'Health-conscious — prevention is my priority', value: 'preventive' },
      { text: 'Family-focused — I care for my children\'s health', value: 'family' },
    ],
  },
  {
    question: 'What matters most to you in a supplement?',
    options: [
      { text: '100% natural and organic certified', value: 'organic' },
      { text: 'Scientifically proven effectiveness', value: 'science' },
      { text: 'Eco-responsible and sustainable', value: 'eco' },
      { text: 'Gentle and suitable for the whole family', value: 'gentle' },
    ],
  },
]

// ── Commitments ──
export const commitments = [
  {
    icon: '🌿',
    title: 'Complete Traceability',
    description: 'Every ingredient is traceable from field to capsule. We partner exclusively with certified organic producers in the French Alps and surrounding regions.',
  },
  {
    icon: '🔬',
    title: 'Science Meets Tradition',
    description: 'Our patented cold-extraction process preserves the integrity of active ingredients. Every formula is validated by independent laboratories.',
  },
  {
    icon: '♻️',
    title: '100% Recyclable Packaging',
    description: 'All our packaging is made from recycled and recyclable materials. We are committed to eliminating single-use plastics from our supply chain.',
  },
  {
    icon: '🌍',
    title: '1% for Biodiversity',
    description: '1% of our revenue is donated to biodiversity preservation projects. We actively fund reforestation programs in the French Alps.',
  },
  {
    icon: '🤝',
    title: 'Fair & Local Sourcing',
    description: 'We pay fair prices to our partner producers and invest in their communities. Over 80% of our ingredients are sourced within 200km of our laboratory.',
  },
  {
    icon: '🏔️',
    title: 'Mission-Driven Company',
    description: 'We hold the "Entreprise à Mission" label, legally binding us to our social and environmental commitments beyond profit.',
  },
]

// ── Store Locations ──
export const locations = [
  { name: 'NatureMama Lab & Flagship', address: '24 Rue des Alpes, Annecy', lat: 45.8992, lng: 6.1294 },
  { name: 'NatureMama Paris', address: '15 Rue du Faubourg Saint-Honoré, Paris', lat: 48.8698, lng: 2.3148 },
  { name: 'NatureMama Lyon', address: '42 Rue de la République, Lyon', lat: 45.7640, lng: 4.8357 },
  { name: 'NatureMama Bordeaux', address: '8 Cours de l\'Intendance, Bordeaux', lat: 44.8378, lng: -0.5792 },
]
