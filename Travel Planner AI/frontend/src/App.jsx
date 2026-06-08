import React, { useState, useEffect, useRef } from 'react';
import { 
  Compass, Calendar, Users, DollarSign, Activity, Heart, Eye, 
  MapPin, Clock, CreditCard, Star, Plus, Check, Shield, 
  Download, Send, Share2, PlusCircle, AlertCircle, RefreshCw,
  LogOut, StarHalf, FileText, ChevronRight, CheckCircle2, Navigation
} from 'lucide-react';

// Mock database of locations, hotels, and activities
const DESTINATIONS_DATABASE = {
  "Paris, France": {
    country: "France",
    coords: [
      { id: 'start', name: 'Charles de Gaulle Airport', x: 15, y: 15, type: 'transit' },
      { id: 'hotel', name: 'Curated Hotel', x: 45, y: 35, type: 'hotel' },
      { id: 'poi1', name: 'Eiffel Tower', x: 25, y: 70, type: 'sight' },
      { id: 'poi2', name: 'Louvre Museum', x: 55, y: 50, type: 'sight' },
      { id: 'poi3', name: 'Montmartre & Sacré-Cœur', x: 75, y: 20, type: 'sight' },
      { id: 'poi4', name: 'Palace of Versailles', x: 10, y: 85, type: 'sight' },
      { id: 'poi5', name: 'Seine River Cruise', x: 40, y: 65, type: 'sight' }
    ],
    hotels: [
      { id: 'p1', name: 'Generator Paris', rating: 4.1, price: 45, availableRooms: 12, tier: 'BUDGET', description: 'Trendy designer hostel in the 10th arrondissement with a vibrant rooftop bar overlooking Sacré-Cœur.' },
      { id: 'p2', name: 'Hotel Les Deux Gares', rating: 4.5, price: 175, availableRooms: 6, tier: 'MID_RANGE', description: 'Charming boutique hotel decorated with colorful, quirky design elements near Gare du Nord.' },
      { id: 'p3', name: 'Hotel Regina Louvre', rating: 4.8, price: 420, availableRooms: 3, tier: 'LUXURY', description: 'Palatial historic hotel offering views of the Louvre Museum and Eiffel Tower with classic French elegance.' }
    ],
    explore: [
      { name: 'Eiffel Tower', category: 'Sightseeing', hours: '09:00 - 23:00', duration: '2.5 hrs', fee: '$28.00', desc: 'The iconic iron lattice tower on the Champ de Mars, offering panoramic views of Paris.' },
      { name: 'Louvre Museum', category: 'Art & History', hours: '09:00 - 18:00', duration: '4.0 hrs', fee: '$22.00', desc: 'The world\'s largest art museum, home to the Mona Lisa and Venus de Milo.' },
      { name: 'Montmartre District', category: 'Culture', hours: '24/7', duration: '3.0 hrs', fee: 'Free', desc: 'Historic artist district featuring cobblestone streets, bistros, and the white-domed Sacré-Cœur Basilica.' },
      { name: 'Palace of Versailles', category: 'History', hours: '09:00 - 17:30', duration: '5.0 hrs', fee: '$30.00', desc: 'The lavish principal residence of French kings, famed for the Hall of Mirrors and grand gardens.' },
      { name: 'Seine River Cruise', category: 'Relaxation', hours: '10:00 - 22:00', duration: '1.0 hr', fee: '$18.00', desc: 'A scenic boat tour cruising past historical monuments like Notre-Dame and Musée d\'Orsay.' }
    ]
  },
  "Tokyo, Japan": {
    country: "Japan",
    coords: [
      { id: 'start', name: 'Haneda Airport', x: 80, y: 85, type: 'transit' },
      { id: 'hotel', name: 'Curated Hotel', x: 45, y: 45, type: 'hotel' },
      { id: 'poi1', name: 'Shibuya Crossing', x: 25, y: 65, type: 'sight' },
      { id: 'poi2', name: 'Senso-ji Temple', x: 75, y: 25, type: 'sight' },
      { id: 'poi3', name: 'Meiji Shrine', x: 20, y: 40, type: 'sight' },
      { id: 'poi4', name: 'Tokyo Skytree', x: 85, y: 35, type: 'sight' },
      { id: 'poi5', name: 'Shinjuku Gyoen', x: 40, y: 50, type: 'sight' }
    ],
    hotels: [
      { id: 't1', name: 'Nine Hours Suidobashi', rating: 4.2, price: 38, availableRooms: 20, tier: 'BUDGET', description: 'Sleek, ultra-modern capsule hotel offering futuristic amenities and minimalist pod design.' },
      { id: 't2', name: 'Shibuya Stream Excel Hotel Tokyu', rating: 4.6, price: 195, availableRooms: 8, tier: 'MID_RANGE', description: 'Trendy industrial-chic hotel directly connected to Shibuya Station, perfect for exploring.' },
      { id: 't3', name: 'The Park Hyatt Tokyo', rating: 4.9, price: 650, availableRooms: 2, tier: 'LUXURY', description: 'Luxurious hotel immortalized in film, perched high above Shinjuku with unparalleled views of Mt. Fuji.' }
    ],
    explore: [
      { name: 'Shibuya Crossing & Hachiko', category: 'Culture', hours: '24/7', duration: '1.5 hrs', fee: 'Free', desc: 'The world\'s busiest pedestrian intersection, a dazzling hub of neon lights and energy.' },
      { name: 'Senso-ji Temple', category: 'Religious', hours: '06:00 - 17:00', duration: '2.0 hrs', fee: 'Free', desc: 'Tokyo\'s oldest and most significant Buddhist temple, located in historic Asakusa.' },
      { name: 'Meiji Jingu Shrine', category: 'Nature & Spiritual', hours: '05:00 - 18:00', duration: '2.0 hrs', fee: 'Free', desc: 'A serene Shinto shrine dedicated to Emperor Meiji, nestled within a massive forest park.' },
      { name: 'Tokyo Skytree', category: 'Sightseeing', hours: '10:00 - 21:00', duration: '2.0 hrs', fee: '$25.00', desc: 'The tallest structure in Japan, offering jaw-dropping views of the entire Tokyo metropolitan area.' },
      { name: 'Shinjuku Gyoen National Garden', category: 'Nature', hours: '09:00 - 16:30', duration: '2.5 hrs', fee: '$4.00', desc: 'A magnificent imperial park blending traditional Japanese, English, and French landscape styles.' }
    ]
  },
  "Bali, Indonesia": {
    country: "Indonesia",
    coords: [
      { id: 'start', name: 'Ngurah Rai Airport', x: 25, y: 85, type: 'transit' },
      { id: 'hotel', name: 'Curated Hotel', x: 50, y: 55, type: 'hotel' },
      { id: 'poi1', name: 'Uluwatu Temple', x: 15, y: 95, type: 'sight' },
      { id: 'poi2', name: 'Sacred Monkey Forest', x: 55, y: 40, type: 'sight' },
      { id: 'poi3', name: 'Tegallalang Rice Terraces', x: 60, y: 25, type: 'sight' },
      { id: 'poi4', name: 'Tanah Lot Temple', x: 30, y: 50, type: 'sight' },
      { id: 'poi5', name: 'Mount Batur Sunrise Hike', x: 80, y: 15, type: 'sight' }
    ],
    hotels: [
      { id: 'b1', name: 'Lay Day Surf Hostel', rating: 4.3, price: 15, availableRooms: 15, tier: 'BUDGET', description: 'Lively hostel in Canggu featuring multiple pools, social hangouts, and surfing vibes.' },
      { id: 'b2', name: 'Ubud Hanging Gardens Resort', rating: 4.7, price: 160, availableRooms: 5, tier: 'MID_RANGE', description: 'Stunning resort suspended over the Ayung River valley, famous for its split-level infinity pools.' },
      { id: 'b3', name: 'Mandapa, a Ritz-Carlton Reserve', rating: 4.9, price: 850, availableRooms: 2, tier: 'LUXURY', description: 'A secluded sanctuary along Ubud\'s active river, featuring private pool villas and personal butlers.' }
    ],
    explore: [
      { name: 'Uluwatu Temple Cliff', category: 'Cultural', hours: '07:00 - 19:00', duration: '2.5 hrs', fee: '$3.50', desc: 'Sea temple perched on a cliff edge, featuring resident monkeys and evening Kecak fire dances.' },
      { name: 'Sacred Monkey Forest Sanctuary', category: 'Nature', hours: '09:00 - 18:00', duration: '2.0 hrs', fee: '$6.00', desc: 'Lush jungle sanctuary housing over 1,000 long-tailed Macaque monkeys and ancient temples.' },
      { name: 'Tegallalang Rice Terraces', category: 'Scenic', hours: '08:00 - 18:00', duration: '2.0 hrs', fee: '$1.50', desc: 'Beautiful valley of stepped rice paddies showing traditional Balinese cooperative irrigation.' },
      { name: 'Tanah Lot Temple', category: 'Cultural', hours: '07:00 - 19:00', duration: '1.5 hrs', fee: '$4.00', desc: 'A highly photographed pilgrimage temple built on an offshore rock formation, scenic at sunset.' },
      { name: 'Mount Batur Sunrise Trek', category: 'Adventure', hours: '02:00 - 10:00', duration: '7.0 hrs', fee: '$45.00', desc: 'Early morning guided volcano climb to witness an unforgettable sunrise above the clouds.' }
    ]
  },
  "Rome, Italy": {
    country: "Italy",
    coords: [
      { id: 'start', name: 'Fiumicino Airport', x: 10, y: 80, type: 'transit' },
      { id: 'hotel', name: 'Curated Hotel', x: 50, y: 40, type: 'hotel' },
      { id: 'poi1', name: 'Colosseum', x: 65, y: 60, type: 'sight' },
      { id: 'poi2', name: 'Vatican Museums', x: 25, y: 30, type: 'sight' },
      { id: 'poi3', name: 'Trevi Fountain', x: 50, y: 45, type: 'sight' },
      { id: 'poi4', name: 'Pantheon', x: 45, y: 48, type: 'sight' },
      { id: 'poi5', name: 'Roman Forum', x: 60, y: 58, type: 'sight' }
    ],
    hotels: [
      { id: 'r1', name: 'The Beehive Roma', rating: 4.3, price: 35, availableRooms: 8, tier: 'BUDGET', description: 'Cozy, clean guest house with an organic cafe and a serene garden courtyard close to Termini Station.' },
      { id: 'r2', name: 'Hotel Santa Maria', rating: 4.7, price: 185, availableRooms: 4, tier: 'MID_RANGE', description: 'Converted 16th-century convent in Trastevere, offering free breakfasts in an orange-tree courtyard.' },
      { id: 'r3', name: 'Hotel de Russie', rating: 4.9, price: 680, availableRooms: 2, tier: 'LUXURY', description: 'Celebrated luxury hotel near Piazza del Popolo with terraced gardens, spa, and VIP service.' }
    ],
    explore: [
      { name: 'Colosseum', category: 'History', hours: '08:30 - 19:00', duration: '3.0 hrs', fee: '$24.00', desc: 'The grandest amphitheater of the Roman Empire, symbolizing ancient Roman architectural genius.' },
      { name: 'Vatican Museums & Sistine Chapel', category: 'Art & Religion', hours: '09:00 - 18:00', duration: '4.5 hrs', fee: '$22.00', desc: 'Immense art collection accumulated by Popes, concluding with Michelangelo\'s ceiling.' },
      { name: 'Trevi Fountain', category: 'Sightseeing', hours: '24/7', duration: '0.5 hrs', fee: 'Free', desc: 'The largest Baroque fountain in the city, where throwing a coin guarantees your return to Rome.' },
      { name: 'Pantheon', category: 'Architecture', hours: '09:00 - 19:00', duration: '1.0 hr', fee: '$5.50', desc: 'A perfectly preserved ancient temple turned church, containing the world\'s largest unreinforced dome.' },
      { name: 'Roman Forum', category: 'History', hours: '08:30 - 19:00', duration: '2.0 hrs', fee: 'Included', desc: 'The ruins of the ancient plaza which served as the political, commercial, and judicial heart of Rome.' }
    ]
  },
  "New York, USA": {
    country: "USA",
    coords: [
      { id: 'start', name: 'JFK Airport', x: 85, y: 85, type: 'transit' },
      { id: 'hotel', name: 'Curated Hotel', x: 45, y: 45, type: 'hotel' },
      { id: 'poi1', name: 'Central Park', x: 45, y: 15, type: 'sight' },
      { id: 'poi2', name: 'Empire State Building', x: 45, y: 55, type: 'sight' },
      { id: 'poi3', name: 'Times Square', x: 40, y: 40, type: 'sight' },
      { id: 'poi4', name: 'Statue of Liberty', x: 20, y: 90, type: 'sight' },
      { id: 'poi5', name: 'MET Museum', x: 55, y: 20, type: 'sight' }
    ],
    hotels: [
      { id: 'n1', name: 'Freehand New York', rating: 4.2, price: 95, availableRooms: 10, tier: 'BUDGET', description: 'Artistic hotel in the Flatiron district with vibrant custom murals, bunk suites, and rooftop lounges.' },
      { id: 'n2', name: 'Arlo NoMad', rating: 4.5, price: 240, availableRooms: 6, tier: 'MID_RANGE', description: 'Micro-room hotel with floor-to-ceiling windows and a breathtaking rooftop bar near the Empire State.' },
      { id: 'n3', name: 'The Plaza Hotel', rating: 4.8, price: 890, availableRooms: 3, tier: 'LUXURY', description: 'World-renowned castle-like luxury hotel by Central Park South, defining high-end Manhattan living.' }
    ],
    explore: [
      { name: 'Central Park', category: 'Nature', hours: '06:00 - 01:00', duration: '3.0 hrs', fee: 'Free', desc: '843 acres of green meadows, lakes, woodlands, and architectural monuments in the heart of Manhattan.' },
      { name: 'Empire State Building', category: 'Sightseeing', hours: '09:00 - 00:00', duration: '2.0 hrs', fee: '$44.00', desc: 'World-famous 102-story Art Deco skyscraper in Midtown, offering 360-degree skyline views.' },
      { name: 'Times Square', category: 'Entertainment', hours: '24/7', duration: '1.0 hr', fee: 'Free', desc: 'The bustling hub of theater district Broadway, lit by flashing digital screens and billboards.' },
      { name: 'Statue of Liberty & Ellis Island', category: 'History', hours: '08:30 - 16:00', duration: '4.0 hrs', fee: '$25.00', desc: 'The iconic copper monument of freedom on Liberty Island, including historic immigration museums.' },
      { name: 'Metropolitan Museum of Art (The MET)', category: 'Art & History', hours: '10:00 - 17:00', duration: '3.5 hrs', fee: '$30.00', desc: 'One of the world\'s largest art museums, spanning 5,000 years of global culture and masterpieces.' }
    ]
  }
};

const INTEREST_ICONS = {
  "Historical Sites": "🏛️",
  "Adventure & Sports": "🪂",
  "Food & Dining": "🍕",
  "Nature & Wildlife": "🌳",
  "Relaxation & Spa": "💆",
  "Shopping": "🛍️"
};

function App() {
  // Navigation / Views: 'landing', 'loading', 'dashboard'
  const [currentView, setCurrentView] = useState('landing');
  
  // App state
  const [savedTrips, setSavedTrips] = useState([]);
  const [activeTrip, setActiveTrip] = useState(null);
  const [activeTab, setActiveTab] = useState('itinerary'); // 'itinerary', 'hotels', 'explore', 'budget', 'reviews'
  
  // Form input values
  const [formDestination, setFormDestination] = useState('Paris, France');
  const [formStartDate, setFormStartDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().split('T')[0];
  });
  const [formEndDate, setFormEndDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 20);
    return d.toISOString().split('T')[0];
  });
  const [formTravelers, setFormTravelers] = useState(2);
  const [formBudget, setFormBudget] = useState('MID_RANGE');
  const [formPace, setFormPace] = useState('MODERATE');
  const [formInterests, setFormInterests] = useState(['Historical Sites', 'Food & Dining']);
  const [formDiet, setFormDiet] = useState('None');
  
  // Real-time subagent console logs simulation
  const [consoleLogs, setConsoleLogs] = useState([]);
  const [loadingProgress, setLoadingProgress] = useState(0);
  
  // Interactive UI features
  const [hoveredMapNode, setHoveredMapNode] = useState(null);
  const [selectedMapNode, setSelectedMapNode] = useState(null);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [payingHotel, setPayingHotel] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('Visa Ending *8843');
  const [paymentAmount, setPaymentAmount] = useState('0.00');
  
  // Custom expense form
  const [newExpenseDesc, setNewExpenseDesc] = useState('');
  const [newExpenseCat, setNewExpenseCat] = useState('Food');
  const [newExpenseAmount, setNewExpenseAmount] = useState('');

  // Custom review form
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComments, setNewReviewComments] = useState('');
  const [tripReviews, setTripReviews] = useState([]);

  // Toast notification system
  const [toastMessage, setToastMessage] = useState(null);
  
  const consoleEndRef = useRef(null);

  // Load trips from LocalStorage on mount
  useEffect(() => {
    const cached = localStorage.getItem('travel_planner_trips');
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        setSavedTrips(parsed);
      } catch (e) {
        console.error("Failed to parse cached trips", e);
      }
    }

    const cachedReviews = localStorage.getItem('travel_planner_reviews');
    if (cachedReviews) {
      try {
        setTripReviews(JSON.parse(cachedReviews));
      } catch (e) {
        console.error("Failed to parse cached reviews", e);
      }
    }
  }, []);

  // Sync savedTrips to LocalStorage
  const saveTripsToStorage = (updatedTrips) => {
    setSavedTrips(updatedTrips);
    localStorage.setItem('travel_planner_trips', JSON.stringify(updatedTrips));
  };

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Scroll to bottom of agent logs console during loading
  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [consoleLogs]);

  // Interests selection handler
  const toggleInterest = (interest) => {
    if (formInterests.includes(interest)) {
      setFormInterests(formInterests.filter(i => i !== interest));
    } else {
      setFormInterests([...formInterests, interest]);
    }
  };

  // Agent orchestration logs builder
  const generateAgentLogs = (destName, budget, pace, interests, daysCount) => {
    const logs = [
      { timestamp: "19:43:45", agent: "System", message: "Initializing Travel Planner Agentic Framework...", type: "system" },
      { timestamp: "19:43:45", agent: "System", message: `Target Destination: ${destName} | Duration: ${daysCount} Days`, type: "system" },
      { timestamp: "19:43:46", agent: "Itinerary Planner", message: `Scanning destination coordinates and route maps for ${destName}...`, type: "itin" },
      { timestamp: "19:43:46", agent: "Itinerary Planner", message: "Querying Google Places API via MCP server for point-of-interests...", type: "itin" },
      { timestamp: "19:43:47", agent: "Itinerary Planner", message: `Excluding outdoor activities due to seasonal climate index check. Adding interest hubs: ${interests.join(', ')}.`, type: "itin" },
      { timestamp: "19:43:47", agent: "Itinerary Planner", message: "Optimizing geographic clusters to prevent traveler fatigue...", type: "itin" },
      { timestamp: "19:43:48", agent: "Hotel Curator", message: `Initiating Hotel Selection subagent. Querying lodging matching budget tier: ${budget}.`, type: "hotel" },
      { timestamp: "19:43:48", agent: "Hotel Curator", message: "Filtering options based on minimum 4.0 star guest rating threshold...", type: "hotel" },
      { timestamp: "19:43:49", agent: "Hotel Curator", message: `Cross-checking room availability index for selected accommodation cards...`, type: "hotel" },
      { timestamp: "19:43:49", agent: "Budget Specialist", message: "Acquiring airline ticket cost matrix for travelers...", type: "budget" },
      { timestamp: "19:43:50", agent: "Budget Specialist", message: "Pricing activities, entry fees, and local transit parameters...", type: "budget" },
      { timestamp: "19:43:50", agent: "Budget Specialist", message: `Compiling final budget ledger. Setting base contingency index to 15%.`, type: "budget" },
      { timestamp: "19:43:51", agent: "Itinerary Planner", message: "Day-by-day itinerary segments compiled. Progressive compilation complete.", type: "itin" },
      { timestamp: "19:43:51", agent: "System", message: "All agent handoffs completed. Packing data object to Local Schema...", type: "system" },
      { timestamp: "19:43:52", agent: "System", message: "Trip Planning complete! Activating user planner dashboard.", type: "system" }
    ];
    return logs;
  };

  // Submit Trip Generation Form
  const handleGenerateTrip = (e) => {
    e.preventDefault();
    
    // Validate Dates
    const start = new Date(formStartDate);
    const end = new Date(formEndDate);
    if (end < start) {
      alert("End date must be after start date!");
      return;
    }
    
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    
    if (diffDays > 14) {
      alert("Currently planning is supported up to 14 days maximum. Please shorten your trip.");
      return;
    }

    // Enter Loading View and stream agent logs
    setCurrentView('loading');
    setLoadingProgress(0);
    setConsoleLogs([]);
    
    const logs = generateAgentLogs(formDestination, formBudget, formPace, formInterests, diffDays);
    let currentLogIndex = 0;
    
    const logInterval = setInterval(() => {
      if (currentLogIndex < logs.length) {
        setConsoleLogs(prev => [...prev, logs[currentLogIndex]]);
        setLoadingProgress(Math.floor(((currentLogIndex + 1) / logs.length) * 100));
        currentLogIndex++;
      } else {
        clearInterval(logInterval);
        
        // Finalize and save generated trip
        finalizeTripGeneration(diffDays);
      }
    }, 400); // Fast streaming logs
  };

  const finalizeTripGeneration = (daysCount) => {
    const destData = DESTINATIONS_DATABASE[formDestination];
    
    // Select curated hotels based on Budget Tier
    const recommendedHotels = destData.hotels.filter(h => h.tier === formBudget);
    const primaryHotel = recommendedHotels[0] || destData.hotels[0];
    
    // Calculate Budget Estimates
    const travelersCount = parseInt(formTravelers);
    let flightEstPerPerson = 450;
    if (formBudget === 'BUDGET') flightEstPerPerson = 200;
    if (formBudget === 'LUXURY') flightEstPerPerson = 1200;

    const flightsCost = flightEstPerPerson * travelersCount;
    const hotelCostPerNight = primaryHotel.price;
    const lodgingCost = hotelCostPerNight * (daysCount - 1);
    
    let foodPerPersonDay = 40;
    if (formBudget === 'BUDGET') foodPerPersonDay = 15;
    if (formBudget === 'LUXURY') foodPerPersonDay = 150;
    const foodCost = foodPerPersonDay * travelersCount * daysCount;

    let transitPerDay = 25;
    if (formBudget === 'BUDGET') transitPerDay = 10;
    if (formBudget === 'LUXURY') transitPerDay = 80;
    const transitCost = transitPerDay * daysCount;

    let activitiesCost = 0;
    destData.explore.forEach((item, index) => {
      if (index < 4) {
        const feeNum = parseFloat(item.fee.replace('$', '')) || 0;
        activitiesCost += feeNum * travelersCount;
      }
    });

    const estimatedBudget = {
      flights: flightsCost,
      lodging: lodgingCost,
      food: foodCost,
      transit: transitCost,
      activities: activitiesCost,
      total: flightsCost + lodgingCost + foodCost + transitCost + activitiesCost
    };

    // Generate Itinerary Activities Day-by-Day
    const itinerary = [];
    const activitiesCount = formPace === 'RELAXED' ? 2 : (formPace === 'MODERATE' ? 3 : 4);
    
    for (let day = 1; day <= daysCount; day++) {
      const dayActivities = [];
      
      // Select attractions rotating
      const morningPOI = destData.explore[(day - 1) % destData.explore.length];
      const afternoonPOI = destData.explore[(day) % destData.explore.length];
      const eveningPOI = destData.explore[(day + 1) % destData.explore.length];

      dayActivities.push({
        id: `day-${day}-act-1`,
        time: "09:30 AM",
        title: `Explore ${morningPOI.name}`,
        desc: morningPOI.desc,
        duration: morningPOI.duration,
        cost: morningPOI.fee,
        category: morningPOI.category,
        location: morningPOI.name
      });

      dayActivities.push({
        id: `day-${day}-act-2`,
        time: "01:00 PM",
        title: `Lunch at local bistro (${formDiet === 'None' ? 'Traditional Cuisine' : formDiet + ' Friendly'})`,
        desc: "Taste regional delicacies recommended by our Dining Curator.",
        duration: "1.5 hrs",
        cost: formBudget === 'BUDGET' ? "$10.00" : (formBudget === 'MID_RANGE' ? "$25.00" : "$95.00"),
        category: "Food",
        location: "Central Area"
      });

      if (activitiesCount >= 3) {
        dayActivities.push({
          id: `day-${day}-act-3`,
          time: "03:30 PM",
          title: `Visit ${afternoonPOI.name}`,
          desc: afternoonPOI.desc,
          duration: afternoonPOI.duration,
          cost: afternoonPOI.fee,
          category: afternoonPOI.category,
          location: afternoonPOI.name
        });
      }

      if (activitiesCount >= 4) {
        dayActivities.push({
          id: `day-${day}-act-4`,
          time: "07:30 PM",
          title: `Evening leisure at ${eveningPOI.name}`,
          desc: `Enjoy the night ambiance and stroll around the surrounding areas.`,
          duration: "2.0 hrs",
          cost: "Free",
          category: "Leisure",
          location: eveningPOI.name
        });
      }

      itinerary.push({
        dayNumber: day,
        activities: dayActivities
      });
    }

    // Generate actual initial expenses
    const expenses = [
      { id: 'exp-1', category: 'Flights', description: `Round-trip flight booking for ${travelersCount} travelers`, amount: flightsCost, date: formStartDate },
      { id: 'exp-2', category: 'Local Transport', description: 'Airport pick-up taxi transfer', amount: formBudget === 'BUDGET' ? 15 : 45, date: formStartDate }
    ];

    // Create New Trip Object
    const newTrip = {
      id: crypto.randomUUID(),
      userId: crypto.randomUUID(), // Mock User ID
      destination: formDestination,
      startDate: formStartDate,
      endDate: formEndDate,
      status: 'PLANNED', // DRAFT, PLANNED, ACTIVE, COMPLETED, CANCELLED
      budgetTier: formBudget,
      travelPace: formPace,
      numberOfTravelers: travelersCount,
      interests: formInterests.join(', '),
      dietaryRestrictions: formDiet,
      estimatedBudget: estimatedBudget,
      expenses: expenses,
      itinerary: itinerary,
      selectedHotel: primaryHotel,
      hotelBooked: false,
      createdAt: new Date().toISOString()
    };

    const updatedTrips = [newTrip, ...savedTrips];
    saveTripsToStorage(updatedTrips);
    setActiveTrip(newTrip);
    
    // Switch to Dashboard view
    setCurrentView('dashboard');
    setActiveTab('itinerary');
    triggerToast("Trip successfully planned by AI Agents!");
  };

  const handleSelectTrip = (trip) => {
    setActiveTrip(trip);
    setCurrentView('dashboard');
    setActiveTab('itinerary');
  };

  const handleReturnToLanding = () => {
    setCurrentView('landing');
    setActiveTrip(null);
  };

  // Add Expense Handler
  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!newExpenseDesc || !newExpenseAmount) return;

    const amountNum = parseFloat(newExpenseAmount);
    if (isNaN(amountNum) || amountNum <= 0) {
      alert("Please enter a valid expense amount!");
      return;
    }

    const newExp = {
      id: `exp-${Date.now()}`,
      category: newExpenseCat,
      description: newExpenseDesc,
      amount: amountNum,
      date: new Date().toISOString().split('T')[0]
    };

    const updatedTrip = {
      ...activeTrip,
      expenses: [...activeTrip.expenses, newExp]
    };

    // Update in memory and LocalStorage
    setActiveTrip(updatedTrip);
    const updatedTrips = savedTrips.map(t => t.id === activeTrip.id ? updatedTrip : t);
    saveTripsToStorage(updatedTrips);

    // Reset fields
    setNewExpenseDesc('');
    setNewExpenseAmount('');
    triggerToast("Expense logged successfully!");
  };

  // Delete Expense Handler
  const handleDeleteExpense = (id) => {
    const updatedTrip = {
      ...activeTrip,
      expenses: activeTrip.expenses.filter(e => e.id !== id)
    };
    setActiveTrip(updatedTrip);
    const updatedTrips = savedTrips.map(t => t.id === activeTrip.id ? updatedTrip : t);
    saveTripsToStorage(updatedTrips);
    triggerToast("Expense deleted.");
  };

  // Change Trip Status Handler
  const handleUpdateStatus = (newStatus) => {
    const updatedTrip = {
      ...activeTrip,
      status: newStatus
    };
    setActiveTrip(updatedTrip);
    const updatedTrips = savedTrips.map(t => t.id === activeTrip.id ? updatedTrip : t);
    saveTripsToStorage(updatedTrips);
    triggerToast(`Trip status updated to: ${newStatus}`);
  };

  // Delete Entire Trip Handler
  const handleDeleteTrip = (tripId) => {
    const check = window.confirm("Are you sure you want to delete this trip planner file?");
    if (!check) return;

    const updated = savedTrips.filter(t => t.id !== tripId);
    saveTripsToStorage(updated);
    if (activeTrip && activeTrip.id === tripId) {
      setActiveTrip(null);
      setCurrentView('landing');
    }
    triggerToast("Trip planner deleted.");
  };

  // Hotel Booking Simulation Trigger
  const startHotelBooking = (hotel) => {
    setPayingHotel(hotel);
    const calculatedRoomPrice = hotel.price * (activeTrip.itinerary.length - 1);
    setPaymentAmount(calculatedRoomPrice.toFixed(2));
    setPaymentModalOpen(true);
  };

  const handleExecutePayment = () => {
    // Add Hotel lodging expense
    const lodgingExpense = {
      id: `exp-hotel-${Date.now()}`,
      category: 'Lodging',
      description: `Stay at ${payingHotel.name} (${activeTrip.itinerary.length - 1} nights)`,
      amount: parseFloat(paymentAmount),
      date: activeTrip.startDate
    };

    const updatedTrip = {
      ...activeTrip,
      selectedHotel: payingHotel,
      hotelBooked: true,
      expenses: [...activeTrip.expenses, lodgingExpense]
    };

    // Update States
    setActiveTrip(updatedTrip);
    const updatedTrips = savedTrips.map(t => t.id === activeTrip.id ? updatedTrip : t);
    saveTripsToStorage(updatedTrips);

    setPaymentModalOpen(false);
    setPayingHotel(null);
    triggerToast(`Lodging reservation confirmed for ${payingHotel.name}!`);
  };

  // Post Review Handler
  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReviewComments) return;

    const newRev = {
      id: `rev-${Date.now()}`,
      tripId: activeTrip.id,
      destination: activeTrip.destination,
      rating: parseFloat(newReviewRating),
      comments: newReviewComments,
      createdAt: new Date().toLocaleDateString()
    };

    const updatedReviews = [newRev, ...tripReviews];
    setTripReviews(updatedReviews);
    localStorage.setItem('travel_planner_reviews', JSON.stringify(updatedReviews));

    setNewReviewComments('');
    triggerToast("Thank you for your feedback! Review saved.");
  };

  // Calculate total expense spending
  const totalSpent = activeTrip ? activeTrip.expenses.reduce((acc, curr) => acc + curr.amount, 0) : 0;
  const estTotal = activeTrip ? activeTrip.estimatedBudget.total : 1;
  const spendPercent = Math.min(Math.round((totalSpent / estTotal) * 100), 100);

  const getExpensesByCategory = () => {
    const categories = { Flights: 0, Lodging: 0, Food: 0, Activities: 0, 'Local Transport': 0, Others: 0 };
    if (!activeTrip) return categories;

    activeTrip.expenses.forEach(e => {
      const cat = e.category;
      if (categories[cat] !== undefined) {
        categories[cat] += e.amount;
      } else {
        categories['Others'] = (categories['Others'] || 0) + e.amount;
      }
    });
    return categories;
  };

  const expenseCategoryBreakdown = getExpensesByCategory();

  return (
    <div className="app-container">
      {/* Toast Notification */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          background: 'rgba(15, 23, 42, 0.9)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          color: 'white',
          padding: '12px 24px',
          borderRadius: '12px',
          zIndex: 9999,
          boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          animation: 'fadeIn 0.2s ease-out'
        }}>
          <CheckCircle2 size={18} className="text-accent" style={{ color: '#14b8a6' }} />
          <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{toastMessage}</span>
        </div>
      )}

      {/* Navigation Header */}
      <nav className="navbar">
        <a href="#" className="nav-brand" onClick={handleReturnToLanding}>
          <Compass size={28} className="text-primary" style={{ color: '#6366f1' }} />
          <span>TravelPlanner.AI</span>
        </a>
        <div className="flex-center" style={{ gap: '1rem' }}>
          <div className="badge badge-primary" style={{ fontSize: '0.8rem', padding: '0.35rem 0.75rem' }}>
            <Shield size={14} /> Agentic Layer Enabled
          </div>
        </div>
      </nav>

      {/* VIEW 1: LANDING & TRIP CREATION */}
      {currentView === 'landing' && (
        <div className="main-content" style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          
          {/* Header Intro */}
          <div style={{ textAlign: 'center', margin: '2.5rem 0 3.5rem' }} className="animate-fade-in">
            <h1>Autonomous Travel Planning</h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', maxWidth: '650px', margin: '0.75rem auto 0' }}>
              Utilize specialized subagents for scheduling, lodging recommendations, and expense estimation. Conforms to premium relational data structures.
            </p>
          </div>

          <div className="grid-2">
            
            {/* Create Trip Form */}
            <div className="glass-card animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Activity size={18} className="text-primary" style={{ color: '#6366f1' }} />
                New Trip Specification
              </h3>
              
              <form onSubmit={handleGenerateTrip}>
                <div className="form-group">
                  <label className="form-label">Destination</label>
                  <select 
                    className="form-select" 
                    value={formDestination}
                    onChange={(e) => setFormDestination(e.target.value)}
                  >
                    {Object.keys(DESTINATIONS_DATABASE).map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div className="grid-2" style={{ gap: '1rem', margin: 0 }}>
                  <div className="form-group">
                    <label className="form-label">Departure Date</label>
                    <input 
                      type="date" 
                      className="form-input" 
                      value={formStartDate}
                      onChange={(e) => setFormStartDate(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Return Date</label>
                    <input 
                      type="date" 
                      className="form-input" 
                      value={formEndDate}
                      onChange={(e) => setFormEndDate(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid-2" style={{ gap: '1rem', margin: '0 0 1rem' }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Travelers Count</label>
                    <input 
                      type="number" 
                      min="1" 
                      max="10" 
                      className="form-input" 
                      value={formTravelers}
                      onChange={(e) => setFormTravelers(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Dietary Plan</label>
                    <select 
                      className="form-select" 
                      value={formDiet}
                      onChange={(e) => setFormDiet(e.target.value)}
                    >
                      <option value="None">None</option>
                      <option value="Vegetarian">Vegetarian 🥗</option>
                      <option value="Vegan">Vegan 🌱</option>
                      <option value="Gluten-Free">Gluten-Free 🌾</option>
                      <option value="Halal">Halal ☪️</option>
                      <option value="Kosher">Kosher ✡️</option>
                    </select>
                  </div>
                </div>

                {/* Custom Budget Tier Cards Selector */}
                <div className="form-group">
                  <label className="form-label">Budget Tier</label>
                  <div className="option-grid">
                    <div 
                      className={`option-card ${formBudget === 'BUDGET' ? 'active' : ''}`}
                      onClick={() => setFormBudget('BUDGET')}
                    >
                      <DollarSign size={18} />
                      <div className="option-card-label">Budget</div>
                      <div className="option-card-sub">Cost Optimized</div>
                    </div>
                    <div 
                      className={`option-card ${formBudget === 'MID_RANGE' ? 'active' : ''}`}
                      onClick={() => setFormBudget('MID_RANGE')}
                    >
                      <div style={{ display: 'flex' }}><DollarSign size={18}/><DollarSign size={18}/></div>
                      <div className="option-card-label">Mid-Range</div>
                      <div className="option-card-sub">Balanced Comfort</div>
                    </div>
                    <div 
                      className={`option-card ${formBudget === 'LUXURY' ? 'active' : ''}`}
                      onClick={() => setFormBudget('LUXURY')}
                    >
                      <div style={{ display: 'flex' }}><DollarSign size={18}/><DollarSign size={18}/><DollarSign size={18}/></div>
                      <div className="option-card-label">Luxury</div>
                      <div className="option-card-sub">Premium Stays</div>
                    </div>
                  </div>
                </div>

                {/* Custom Travel Pace Selector */}
                <div className="form-group">
                  <label className="form-label">Travel Pace</label>
                  <div className="option-grid">
                    <div 
                      className={`option-card ${formPace === 'RELAXED' ? 'active' : ''}`}
                      onClick={() => setFormPace('RELAXED')}
                    >
                      <div className="option-card-label">Relaxed</div>
                      <div className="option-card-sub">2 activities/day</div>
                    </div>
                    <div 
                      className={`option-card ${formPace === 'MODERATE' ? 'active' : ''}`}
                      onClick={() => setFormPace('MODERATE')}
                    >
                      <div className="option-card-label">Moderate</div>
                      <div className="option-card-sub">3 activities/day</div>
                    </div>
                    <div 
                      className={`option-card ${formPace === 'FAST_PACED' ? 'active' : ''}`}
                      onClick={() => setFormPace('FAST_PACED')}
                    >
                      <div className="option-card-label">Fast-Paced</div>
                      <div className="option-card-sub">4 activities/day</div>
                    </div>
                  </div>
                </div>

                {/* Interests Checklist */}
                <div className="form-group">
                  <label className="form-label">Interests & Activities</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                    {Object.keys(INTEREST_ICONS).map(interest => (
                      <div 
                        key={interest}
                        onClick={() => toggleInterest(interest)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          padding: '0.5rem 0.75rem',
                          border: '1px solid var(--border-color)',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          background: formInterests.includes(interest) ? 'rgba(99, 102, 241, 0.08)' : 'transparent',
                          borderColor: formInterests.includes(interest) ? 'var(--primary)' : 'var(--border-color)'
                        }}
                      >
                        <input 
                          type="checkbox" 
                          checked={formInterests.includes(interest)}
                          onChange={() => {}} // Handled by div onClick
                          style={{ pointerEvents: 'none' }}
                        />
                        <span style={{ fontSize: '0.85rem', fontWeight: '500' }}>
                          {INTEREST_ICONS[interest]} {interest}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.75rem' }}>
                  <RefreshCw size={16} /> Generate AI Itinerary
                </button>
              </form>
            </div>

            {/* List of Saved Trips */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              <div className="glass-card animate-fade-in" style={{ animationDelay: '0.2s', flexGrow: 1 }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Calendar size={18} className="text-secondary" style={{ color: '#ec4899' }} />
                  Saved Planners & Drafts
                </h3>

                {savedTrips.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
                    <Compass size={48} style={{ strokeWidth: 1, color: 'var(--border-color)', marginBottom: '0.75rem' }} />
                    <p style={{ fontSize: '0.95rem', fontWeight: '500' }}>No active trip plans discovered.</p>
                    <p style={{ fontSize: '0.8rem' }}>Set coordinates in the creation terminal to begin.</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '380px', overflowY: 'auto', paddingRight: '0.25rem' }}>
                    {savedTrips.map(trip => (
                      <div 
                        key={trip.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'between',
                          padding: '0.85rem 1.15rem',
                          border: '1px solid var(--border-color)',
                          borderRadius: '12px',
                          background: 'rgba(255, 255, 255, 0.15)',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                        className="option-card"
                        onClick={() => handleSelectTrip(trip)}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '100%', textAlign: 'left' }}>
                          <div style={{ 
                            width: '42px', 
                            height: '42px', 
                            borderRadius: '10px', 
                            background: 'rgba(99, 102, 241, 0.1)', 
                            color: 'var(--primary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.2rem'
                          }}>
                            ✈️
                          </div>
                          <div style={{ flexGrow: 1 }}>
                            <div style={{ fontWeight: '700', fontSize: '0.95rem', color: 'var(--text-title)' }}>{trip.destination}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', gap: '0.5rem', marginTop: '0.15rem' }}>
                              <span>{trip.startDate} to {trip.endDate}</span>
                              <span>•</span>
                              <span>{trip.numberOfTravelers} travelers</span>
                            </div>
                          </div>
                          
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={e => e.stopPropagation()}>
                            <span className={`badge ${
                              trip.status === 'COMPLETED' ? 'badge-success' : 
                              trip.status === 'ACTIVE' ? 'badge-primary' : 
                              trip.status === 'PLANNED' ? 'badge-warning' : 'badge-danger'
                            }`}>
                              {trip.status}
                            </span>
                            <button 
                              className="btn btn-outline" 
                              style={{ padding: '0.3rem', borderRadius: '8px', color: '#ef4444' }}
                              onClick={() => handleDeleteTrip(trip.id)}
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick statistics/system checks */}
              <div className="glass-card animate-fade-in" style={{ padding: '1rem 1.5rem', animationDelay: '0.3s' }}>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-title)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <Shield size={16} style={{ color: '#14b8a6' }} /> Entity Schema Verification
                </h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  All generated entities auto-validate using UUID primary key mapping, JSR-380 validation, and optimistic locking check. Runs entity-validation-hook.
                </p>
              </div>

            </div>

          </div>

          {/* Past reviews log at the bottom */}
          {tripReviews.length > 0 && (
            <div className="glass-card animate-fade-in" style={{ marginTop: '2rem', animationDelay: '0.4s' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Star size={16} className="text-secondary" style={{ color: '#ec4899' }} /> Past Trip Journals & Reviews
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
                {tripReviews.map(rev => (
                  <div key={rev.id} style={{ border: '1px solid var(--border-color)', padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)' }}>
                    <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                      <span style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text-title)' }}>{rev.destination}</span>
                      <span className="badge badge-warning" style={{ gap: '2px' }}>
                        <Star size={12} fill="#d97706" /> {rev.rating}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.8rem', fontStyle: 'italic', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                      "{rev.comments}"
                    </p>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Logged: {rev.createdAt}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      )}

      {/* VIEW 2: MOCK AI AGENT PIPELINE RUNNING */}
      {currentView === 'loading' && (
        <div className="main-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: 'calc(100vh - 120px)' }}>
          <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '650px', padding: '2.5rem' }}>
            
            {/* Spinning Loader / Progress */}
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{ position: 'relative', width: '90px', height: '90px', margin: '0 auto 1.5rem' }}>
                {/* Outer spinning dash */}
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0,
                  width: '100%', height: '100%',
                  borderRadius: '50%',
                  border: '4px solid rgba(99, 102, 241, 0.1)',
                  borderTop: '4px solid var(--primary)',
                  animation: 'spin 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite'
                }} />
                {/* Center text progress */}
                <div className="flex-center" style={{
                  position: 'absolute',
                  top: 0, left: 0,
                  width: '100%', height: '100%',
                  fontWeight: '800',
                  fontSize: '1.2rem',
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--text-title)'
                }}>
                  {loadingProgress}%
                </div>
              </div>

              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.25rem' }}>Orchestrating Subagents...</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Collaborating Itinerary Planner, Hotel Curator, and Budget Specialist
              </p>
            </div>

            {/* Console Logger Terminal */}
            <div className="ai-console">
              {consoleLogs.map((log, index) => (
                <div key={index} className="ai-console-line">
                  <span className="ai-console-timestamp">[{log.timestamp}]</span>
                  <span className={`ai-console-agent agent-${log.type}`}>{log.agent}:</span>
                  <span style={{ color: log.type === 'system' ? '#34d399' : '#e2e8f0' }}>{log.message}</span>
                </div>
              ))}
              <div ref={consoleEndRef} />
            </div>

            <style>{`
              @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
            `}</style>
          </div>
        </div>
      )}

      {/* VIEW 3: ACTIVE PLANNER DASHBOARD */}
      {currentView === 'dashboard' && activeTrip && (
        <div className="dashboard-layout animate-fade-in">
          
          {/* Dashboard Left Sidebar */}
          <aside className="sidebar">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              {/* Trip Brief Details */}
              <div style={{ padding: '0 0.5rem' }}>
                <span className="badge badge-primary" style={{ marginBottom: '0.5rem', fontWeight: '800' }}>
                  {activeTrip.destination.split(',')[0].toUpperCase()}
                </span>
                <h2 style={{ fontSize: '1.35rem', marginBottom: '0.25rem', lineHeight: '1.2' }}>
                  {activeTrip.destination.split(',')[0]}
                </h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <Calendar size={12} />
                  <span>{activeTrip.startDate} ({activeTrip.itinerary.length} Days)</span>
                </div>
              </div>

              {/* Sidebar Tabs */}
              <ul className="sidebar-menu">
                <li>
                  <button 
                    className={`sidebar-link ${activeTab === 'itinerary' ? 'active' : ''}`}
                    onClick={() => setActiveTab('itinerary')}
                    style={{ width: '100%', background: 'none', border: 'none', textAlign: 'left' }}
                  >
                    <Calendar size={18} /> Itinerary Timeline
                  </button>
                </li>
                <li>
                  <button 
                    className={`sidebar-link ${activeTab === 'hotels' ? 'active' : ''}`}
                    onClick={() => setActiveTab('hotels')}
                    style={{ width: '100%', background: 'none', border: 'none', textAlign: 'left' }}
                  >
                    <Compass size={18} /> Curated Stays
                  </button>
                </li>
                <li>
                  <button 
                    className={`sidebar-link ${activeTab === 'explore' ? 'active' : ''}`}
                    onClick={() => setActiveTab('explore')}
                    style={{ width: '100%', background: 'none', border: 'none', textAlign: 'left' }}
                  >
                    <MapPin size={18} /> Explore Locations
                  </button>
                </li>
                <li>
                  <button 
                    className={`sidebar-link ${activeTab === 'budget' ? 'active' : ''}`}
                    onClick={() => setActiveTab('budget')}
                    style={{ width: '100%', background: 'none', border: 'none', textAlign: 'left' }}
                  >
                    <DollarSign size={18} /> Budget & Expenses
                  </button>
                </li>
                <li>
                  <button 
                    className={`sidebar-link ${activeTab === 'reviews' ? 'active' : ''}`}
                    onClick={() => setActiveTab('reviews')}
                    style={{ width: '100%', background: 'none', border: 'none', textAlign: 'left' }}
                  >
                    <Star size={18} /> Trip Review
                  </button>
                </li>
              </ul>
            </div>

            {/* Sidebar Footer Operations */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', paddingBottom: '0.5rem' }}>
                <label className="form-label" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Trip Status</label>
                <select 
                  className="form-select" 
                  value={activeTrip.status}
                  onChange={(e) => handleUpdateStatus(e.target.value)}
                  style={{ padding: '0.4rem 0.6rem', fontSize: '0.85rem', marginTop: '0.25rem' }}
                >
                  <option value="DRAFT">DRAFT</option>
                  <option value="PLANNED">PLANNED</option>
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="COMPLETED">COMPLETED</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
              </div>

              <button 
                className="btn btn-outline" 
                style={{ width: '100%', justifyContent: 'flex-start' }}
                onClick={handleReturnToLanding}
              >
                <LogOut size={16} /> Return to Terminal
              </button>
            </div>
          </aside>

          {/* Dashboard Main Content Panel */}
          <main className="main-content">
            <div className="grid-2" style={{ gridTemplateColumns: '1.2fr 0.8fr', gap: '1.5rem', alignItems: 'start' }}>
              
              {/* LEFT COLUMN: ACTIVE TAB MODULES */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                
                {/* TAB 1: ITINERARY DAYS TIMELINE */}
                {activeTab === 'itinerary' && (
                  <div className="glass-card animate-fade-in" style={{ background: 'var(--bg-card)' }}>
                    <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
                      <h3 style={{ fontSize: '1.35rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Calendar size={20} className="text-primary" /> Day-by-Day Itinerary Plan
                      </h3>
                      <div className="badge badge-primary">
                        {activeTrip.travelPace} pace
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                      {activeTrip.itinerary.map(day => (
                        <div key={day.dayNumber} style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
                          <h4 style={{ 
                            fontSize: '1rem', 
                            fontWeight: '800', 
                            color: 'var(--text-title)', 
                            background: 'rgba(99,102,241,0.06)', 
                            padding: '0.5rem 0.85rem', 
                            borderRadius: '8px',
                            display: 'inline-block',
                            marginBottom: '1.25rem' 
                          }}>
                            ☀️ Day {day.dayNumber} Schedule
                          </h4>

                          <div className="timeline">
                            {day.activities.map(act => (
                              <div key={act.id} className="timeline-item">
                                <div className="timeline-dot"></div>
                                <span className="timeline-time">{act.time}</span>
                                <div style={{
                                  padding: '0.85rem 1rem',
                                  border: '1px solid var(--border-color)',
                                  borderRadius: '12px',
                                  background: 'rgba(255, 255, 255, 0.2)',
                                  marginTop: '0.25rem'
                                }}>
                                  <div className="flex-between">
                                    <span style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text-title)' }}>
                                      {act.title}
                                    </span>
                                    <span className={`badge ${
                                      act.category === 'Food' ? 'badge-warning' : 
                                      act.category === 'Sightseeing' ? 'badge-primary' : 'badge-success'
                                    }`} style={{ scale: '0.9' }}>
                                      {act.category}
                                    </span>
                                  </div>
                                  <p style={{ fontSize: '0.8rem', color: 'var(--text-main)', marginTop: '0.25rem' }}>
                                    {act.desc}
                                  </p>
                                  <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.15rem' }}>
                                      <Clock size={12} /> Duration: {act.duration}
                                    </span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.15rem' }}>
                                      <DollarSign size={12} /> Ticket: {act.cost}
                                    </span>
                                    {act.location !== 'Central Area' && (
                                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.15rem', cursor: 'pointer', color: 'var(--primary)' }} onClick={() => {
                                        const dbDest = DESTINATIONS_DATABASE[activeTrip.destination];
                                        const foundNode = dbDest.coords.find(node => node.name.includes(act.location) || act.location.includes(node.name));
                                        if (foundNode) {
                                          setSelectedMapNode(foundNode);
                                          triggerToast(`Selected map point: ${foundNode.name}`);
                                        }
                                      }}>
                                        <MapPin size={12} /> Find on Map
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 2: HOTELS RESERVATIONS */}
                {activeTab === 'hotels' && (
                  <div className="glass-card animate-fade-in">
                    <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Compass size={20} className="text-secondary" /> Lodging & Booking Suggestions
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                      Suggested accommodation for <strong>{activeTrip.budgetTier}</strong> budget constraints, with rating higher than 4.0.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                      {DESTINATIONS_DATABASE[activeTrip.destination].hotels.map(hotel => {
                        const isCurrentActive = activeTrip.selectedHotel && activeTrip.selectedHotel.id === hotel.id;
                        return (
                          <div 
                            key={hotel.id} 
                            style={{ 
                              border: isCurrentActive ? '2px solid var(--primary)' : '1px solid var(--border-color)', 
                              borderRadius: '16px',
                              padding: '1.25rem',
                              background: 'rgba(255, 255, 255, 0.15)',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '0.5rem'
                            }}
                          >
                            <div className="flex-between">
                              <div>
                                <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--text-title)' }}>
                                  {hotel.name}
                                </h4>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#fbbf24', marginTop: '0.15rem' }}>
                                  <Star size={14} fill="#fbbf24" style={{ color: '#fbbf24' }} />
                                  <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-title)' }}>{hotel.rating}</span>
                                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}> (Google Verified)</span>
                                </div>
                              </div>
                              
                              <div style={{ textAlign: 'right' }}>
                                <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-title)' }}>
                                  ${hotel.price}
                                </span>
                                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>/ night</span>
                              </div>
                            </div>

                            <p style={{ fontSize: '0.8rem', color: 'var(--text-main)', margin: '0.25rem 0' }}>
                              {hotel.description}
                            </p>

                            <div className="flex-between" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', marginTop: '0.5rem' }}>
                              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                📦 Rooms available: <strong style={{ color: 'var(--text-title)' }}>{hotel.availableRooms} left</strong>
                              </span>

                              {isCurrentActive && activeTrip.hotelBooked ? (
                                <span className="badge badge-success" style={{ gap: '4px', padding: '0.4rem 0.85rem' }}>
                                  <Check size={14} /> Confirmed Reserved
                                </span>
                              ) : (
                                <button 
                                  className="btn btn-primary" 
                                  style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem' }}
                                  onClick={() => startHotelBooking(hotel)}
                                >
                                  <CreditCard size={12} /> Book Now
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* TAB 3: PLACE DETAILS / EXPLORE */}
                {activeTab === 'explore' && (
                  <div className="glass-card animate-fade-in">
                    <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <MapPin size={20} className="text-accent" /> Recommended Places to Explore
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                      AI curated spots near your hotel area. Click map pin to highlight route coordinates.
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
                      {DESTINATIONS_DATABASE[activeTrip.destination].explore.map(item => (
                        <div 
                          key={item.name} 
                          style={{ 
                            border: '1px solid var(--border-color)', 
                            borderRadius: '12px', 
                            padding: '1rem', 
                            background: 'rgba(255,255,255,0.05)',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'between'
                          }}
                        >
                          <div>
                            <div className="flex-between" style={{ marginBottom: '0.35rem' }}>
                              <span className="badge badge-primary">{item.category}</span>
                              <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-title)' }}>{item.fee}</span>
                            </div>
                            <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: 'var(--text-title)' }}>{item.name}</h4>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-main)', marginTop: '0.25rem' }}>{item.desc}</p>
                          </div>
                          
                          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '0.5rem', marginTop: '0.75rem', display: 'flex', justifyContent: 'between', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                            <span>🕒 {item.hours}</span>
                            <span>⏱️ {item.duration}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 4: BUDGET LEDGER AND EXPENSE TRACKER */}
                {activeTab === 'budget' && (
                  <div className="glass-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    
                    {/* Budget Overview Cards */}
                    <div>
                      <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <DollarSign size={20} className="text-primary" /> Budget Allocation Ledger
                      </h3>
                      
                      <div className="grid-3" style={{ marginTop: '1.25rem' }}>
                        <div style={{ border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1rem', background: 'rgba(255,255,255,0.05)' }}>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Estimated Budget</span>
                          <h4 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-title)', marginTop: '0.25rem' }}>
                            ${activeTrip.estimatedBudget.total.toLocaleString()}
                          </h4>
                          <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>AI Agent Calculated</span>
                        </div>
                        <div style={{ border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1rem', background: 'rgba(255,255,255,0.05)' }}>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Actual Spent</span>
                          <h4 style={{ fontSize: '1.5rem', fontWeight: '800', color: totalSpent > activeTrip.estimatedBudget.total ? '#ef4444' : '#14b8a6', marginTop: '0.25rem' }}>
                            ${totalSpent.toLocaleString()}
                          </h4>
                          <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Logged Invoices</span>
                        </div>
                        <div style={{ border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1rem', background: 'rgba(255,255,255,0.05)' }}>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Contingency Fund</span>
                          <h4 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-title)', marginTop: '0.25rem' }}>
                            ${Math.max(0, activeTrip.estimatedBudget.total - totalSpent).toLocaleString()}
                          </h4>
                          <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Remaining budget</span>
                        </div>
                      </div>

                      {/* Progress bar spent */}
                      <div style={{ marginTop: '1.5rem' }}>
                        <div className="flex-between" style={{ fontSize: '0.8rem' }}>
                          <span style={{ color: 'var(--text-muted)' }}>Budget Consumed</span>
                          <strong style={{ color: 'var(--text-title)' }}>{spendPercent}% (${totalSpent.toLocaleString()} / ${activeTrip.estimatedBudget.total.toLocaleString()})</strong>
                        </div>
                        <div className="progress-bar-container">
                          <div 
                            className="progress-bar-fill animate-fade-in" 
                            style={{ 
                              width: `${spendPercent}%`, 
                              background: totalSpent > activeTrip.estimatedBudget.total ? 'linear-gradient(90deg, #ef4444 0%, #dc2626 100%)' : 'linear-gradient(90deg, var(--primary) 0%, var(--secondary) 100%)'
                            }} 
                          />
                        </div>
                      </div>
                    </div>

                    {/* Cost category breakdowns */}
                    <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                      <h4 style={{ fontSize: '1rem', color: 'var(--text-title)', marginBottom: '1rem' }}>Allocated Estimated Items vs Spent</h4>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem' }}>
                        {[
                          { key: 'flights', label: 'Flights', est: activeTrip.estimatedBudget.flights, spent: expenseCategoryBreakdown['Flights'] || 0, icon: '✈️' },
                          { key: 'lodging', label: 'Lodging', est: activeTrip.estimatedBudget.lodging, spent: expenseCategoryBreakdown['Lodging'] || 0, icon: '🏨' },
                          { key: 'food', label: 'Food & Meals', est: activeTrip.estimatedBudget.food, spent: expenseCategoryBreakdown['Food'] || 0, icon: '🍕' },
                          { key: 'transit', label: 'Local Transport', est: activeTrip.estimatedBudget.transit, spent: expenseCategoryBreakdown['Local Transport'] || 0, icon: '🚗' },
                          { key: 'activities', label: 'Activities', est: activeTrip.estimatedBudget.activities, spent: expenseCategoryBreakdown['Activities'] || 0, icon: '🎟️' }
                        ].map(item => (
                          <div key={item.key} style={{ border: '1px solid var(--border-color)', borderRadius: '10px', padding: '0.75rem', background: 'rgba(255,255,255,0.03)' }}>
                            <div style={{ fontSize: '1.1rem' }}>{item.icon}</div>
                            <div style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-title)', marginTop: '0.25rem' }}>{item.label}</div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Est: ${item.est}</div>
                            <div style={{ fontSize: '0.75rem', fontWeight: '600', color: item.spent > item.est ? '#ef4444' : 'var(--text-title)', marginTop: '0.15rem' }}>
                              Spent: ${item.spent}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Logged Invoice Lists */}
                    <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                      <div className="flex-between">
                        <h4 style={{ fontSize: '1rem', color: 'var(--text-title)' }}>Logged Invoices & Expenses</h4>
                        <span className="badge badge-primary">{activeTrip.expenses.length} invoices</span>
                      </div>

                      {activeTrip.expenses.length === 0 ? (
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>No expenses logged.</p>
                      ) : (
                        <div style={{ overflowX: 'auto', marginTop: '0.5rem' }}>
                          <table className="expense-table">
                            <thead>
                              <tr>
                                <th>Category</th>
                                <th>Description</th>
                                <th>Amount</th>
                                <th>Date</th>
                                <th>Action</th>
                              </tr>
                            </thead>
                            <tbody>
                              {activeTrip.expenses.map(exp => (
                                <tr key={exp.id} className="animate-fade-in">
                                  <td><span className="badge badge-primary" style={{ scale: '0.9' }}>{exp.category}</span></td>
                                  <td style={{ color: 'var(--text-title)', fontWeight: '500' }}>{exp.description}</td>
                                  <td style={{ fontWeight: '700' }}>${exp.amount.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                                  <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{exp.date}</td>
                                  <td>
                                    <button 
                                      className="btn btn-outline" 
                                      style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', borderRadius: '6px', color: '#ef4444' }}
                                      onClick={() => handleDeleteExpense(exp.id)}
                                    >
                                      Delete
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>

                    {/* Add Custom Invoice Form */}
                    <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                      <h4 style={{ fontSize: '1rem', color: 'var(--text-title)', marginBottom: '1rem' }}>Log Invoice / Expense</h4>
                      
                      <form onSubmit={handleAddExpense} className="grid-3" style={{ gridTemplateColumns: '1.5fr 1fr 1fr 0.5fr', gap: '0.75rem', alignItems: 'end', margin: 0 }}>
                        <div className="form-group" style={{ margin: 0 }}>
                          <label className="form-label">Description</label>
                          <input 
                            type="text" 
                            className="form-input" 
                            placeholder="e.g., Souvenir shopping, Museum ticket"
                            value={newExpenseDesc}
                            onChange={(e) => setNewExpenseDesc(e.target.value)}
                            required
                          />
                        </div>

                        <div className="form-group" style={{ margin: 0 }}>
                          <label className="form-label">Category</label>
                          <select 
                            className="form-select"
                            value={newExpenseCat}
                            onChange={(e) => setNewExpenseCat(e.target.value)}
                          >
                            <option value="Flights">Flights ✈️</option>
                            <option value="Lodging">Lodging 🏨</option>
                            <option value="Food">Food & Meals 🍕</option>
                            <option value="Local Transport">Local Transport 🚗</option>
                            <option value="Activities">Activities 🎟️</option>
                            <option value="Others">Others 🛍️</option>
                          </select>
                        </div>

                        <div className="form-group" style={{ margin: 0 }}>
                          <label className="form-label">Amount ($ USD)</label>
                          <input 
                            type="number" 
                            min="0.01" 
                            step="0.01"
                            className="form-input" 
                            placeholder="0.00"
                            value={newExpenseAmount}
                            onChange={(e) => setNewExpenseAmount(e.target.value)}
                            required
                          />
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ height: '42px', padding: 0 }}>
                          <PlusCircle size={20} />
                        </button>
                      </form>
                    </div>

                  </div>
                )}

                {/* TAB 5: LEAVE REVIEWS / FEEDBACK */}
                {activeTab === 'reviews' && (
                  <div className="glass-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Star size={20} className="text-secondary" /> Submit Trip Journal Review
                      </h3>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        Save a review entry linked to your active Trip ID. Requires UUID entity verification.
                      </p>
                    </div>

                    {activeTrip.status !== 'COMPLETED' ? (
                      <div style={{ textAlign: 'center', padding: '3rem 1rem', border: '1px dashed var(--border-color)', borderRadius: '12px', background: 'rgba(0,0,0,0.02)' }}>
                        <AlertCircle size={32} style={{ color: '#f59e0b', marginBottom: '0.5rem' }} />
                        <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: 'var(--text-title)' }}>Trip Status Lock</h4>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', maxWidth: '400px', margin: '0.25rem auto 1rem' }}>
                          You can log a final review once your trip status has been marked as <strong>COMPLETED</strong> in the sidebar.
                        </p>
                        <button 
                          className="btn btn-primary" 
                          onClick={() => handleUpdateStatus('COMPLETED')}
                          style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem' }}
                        >
                          Mark as Completed & Unlock
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleAddReview} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div className="form-group">
                          <label className="form-label">Rating Value (1.0 to 5.0)</label>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                            <input 
                              type="range" 
                              min="1" 
                              max="5" 
                              step="0.5" 
                              style={{ flexGrow: 1, accentColor: 'var(--primary)' }}
                              value={newReviewRating}
                              onChange={(e) => setNewReviewRating(e.target.value)}
                            />
                            <span className="badge badge-warning" style={{ fontSize: '1.1rem', padding: '0.4rem 1rem', gap: '4px' }}>
                              <Star size={16} fill="#d97706" style={{ color: '#d97706' }} /> {newReviewRating}
                            </span>
                          </div>
                        </div>

                        <div className="form-group">
                          <label className="form-label">Review & Experiences Comments</label>
                          <textarea 
                            rows="4" 
                            className="form-textarea" 
                            placeholder="Share your thoughts on the itinerary, recommended hotels, local foods and activities..."
                            value={newReviewComments}
                            onChange={(e) => setNewReviewComments(e.target.value)}
                            required
                          />
                        </div>

                        <button type="submit" className="btn btn-secondary" style={{ alignSelf: 'flex-start' }}>
                          <Send size={14} /> Commit Review Record
                        </button>
                      </form>
                    )}

                    {/* Filtered past reviews for this location */}
                    <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                      <h4 style={{ fontSize: '1rem', color: 'var(--text-title)', marginBottom: '0.75rem' }}>Reviews for {activeTrip.destination}</h4>
                      {tripReviews.filter(r => r.destination === activeTrip.destination).length === 0 ? (
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>No logged reviews for this destination yet.</p>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          {tripReviews.filter(r => r.destination === activeTrip.destination).map(rev => (
                            <div key={rev.id} style={{ border: '1px solid var(--border-color)', borderRadius: '10px', padding: '0.75rem', background: 'rgba(255,255,255,0.02)' }}>
                              <div className="flex-between">
                                <span className="badge badge-warning" style={{ gap: '2px', scale: '0.85' }}>
                                  <Star size={12} fill="#d97706" /> {rev.rating}
                                </span>
                                <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{rev.createdAt}</span>
                              </div>
                              <p style={{ fontSize: '0.8rem', fontStyle: 'italic', marginTop: '0.25rem', color: 'var(--text-main)' }}>
                                "{rev.comments}"
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                  </div>
                )}

              </div>

              {/* RIGHT COLUMN: INTERACTIVE MAP & ROUTE OVERVIEW */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'sticky', top: '80px' }}>
                
                {/* SVG Route Map */}
                <div className="glass-card" style={{ padding: '1.25rem' }}>
                  <div className="flex-between" style={{ marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Navigation size={18} className="text-primary" /> Destination Route Map
                    </h3>
                    <span className="badge badge-success" style={{ fontSize: '0.65rem' }}>ACTIVE ROUTING</span>
                  </div>

                  {/* SVG Canvas Map */}
                  <div className="map-container">
                    
                    {/* SVG Map Lines */}
                    <svg style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
                      
                      {/* Connection Route Path */}
                      <path 
                        d={`M ${DESTINATIONS_DATABASE[activeTrip.destination].coords.map(node => {
                          const w = 450; // map base virtual width
                          const h = 253; // map base virtual height
                          const realX = (node.x / 100) * w;
                          const realY = (node.y / 100) * h;
                          return `${realX} ${realY}`;
                        }).join(' L ')} Z`}
                        fill="rgba(99, 102, 241, 0.03)"
                        stroke="rgba(99, 102, 241, 0.4)"
                        strokeWidth="2"
                        className="map-route"
                      />
                    </svg>

                    {/* Nodes overlay */}
                    {DESTINATIONS_DATABASE[activeTrip.destination].coords.map((node, index) => {
                      const isActive = selectedMapNode && selectedMapNode.id === node.id;
                      return (
                        <div key={node.id}>
                          {/* Pulse Effect for selected node */}
                          {isActive && (
                            <div 
                              className="map-pulse"
                              style={{ left: `${node.x}%`, top: `${node.y}%` }}
                            />
                          )}
                          
                          {/* Anchor Node Dot */}
                          <div 
                            className={`map-node ${isActive ? 'active' : ''}`}
                            style={{ 
                              left: `${node.x}%`, 
                              top: `${node.y}%`,
                              background: node.type === 'transit' ? '#fbbf24' : (node.type === 'hotel' ? '#ec4899' : '#6366f1'),
                              border: isActive ? '3px solid white' : '2px solid white',
                              scale: isActive ? '1.3' : '1.0'
                            }}
                            onMouseEnter={() => setHoveredMapNode(node)}
                            onMouseLeave={() => setHoveredMapNode(null)}
                            onClick={() => setSelectedMapNode(node)}
                          />
                        </div>
                      );
                    })}

                    {/* Tooltip Overlay */}
                    {hoveredMapNode && (
                      <div style={{
                        position: 'absolute',
                        bottom: '12px',
                        left: '12px',
                        background: 'rgba(15, 23, 42, 0.95)',
                        backdropFilter: 'blur(4px)',
                        border: '1px solid rgba(255,255,255,0.15)',
                        color: 'white',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        fontSize: '0.75rem',
                        maxWidth: '220px',
                        zIndex: 100,
                        boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
                        pointerEvents: 'none'
                      }}>
                        <div style={{ fontWeight: '700', color: '#a7f3d0', fontSize: '0.8rem' }}>{hoveredMapNode.name}</div>
                        <div style={{ textTransform: 'capitalize', color: '#94a3b8', fontSize: '0.65rem' }}>Type: {hoveredMapNode.type}</div>
                      </div>
                    )}

                    {/* Floating Info card */}
                    {!hoveredMapNode && !selectedMapNode && (
                      <div style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        background: 'rgba(15, 23, 42, 0.7)',
                        color: '#94a3b8',
                        padding: '4px 8px',
                        borderRadius: '6px',
                        fontSize: '0.65rem',
                        pointerEvents: 'none'
                      }}>
                        ℹ️ Hover nodes to view landmarks
                      </div>
                    )}
                  </div>

                  {/* Selected Node Details Display */}
                  {selectedMapNode && (
                    <div className="animate-fade-in" style={{
                      marginTop: '1rem',
                      padding: '0.85rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.1)'
                    }}>
                      <div className="flex-between">
                        <span style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-title)' }}>
                          📍 Selected Location
                        </span>
                        <button 
                          style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.8rem' }}
                          onClick={() => setSelectedMapNode(null)}
                        >
                          ✕ Close
                        </button>
                      </div>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: 'var(--primary)', marginTop: '0.25rem' }}>
                        {selectedMapNode.name}
                      </h4>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-main)', marginTop: '0.15rem' }}>
                        Type: <span style={{ textTransform: 'capitalize', fontWeight: '600', color: 'var(--text-title)' }}>{selectedMapNode.type}</span>
                        {selectedMapNode.type === 'sight' && " • Part of daily itinerary recommendations."}
                      </p>
                    </div>
                  )}
                </div>

                {/* Trip Utility Actions card */}
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <h4 style={{ fontSize: '1rem', color: 'var(--text-title)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Share2 size={16} /> Share & Export Plan
                  </h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                    Synchronize this schema with your travel calendar, offline PDF, or direct link.
                  </p>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                    <button 
                      className="btn btn-outline" 
                      style={{ padding: '0.5rem', fontSize: '0.75rem', gap: '4px' }}
                      onClick={() => triggerToast("PDF Exporting started... Itinerary layout compiled successfully!")}
                    >
                      <Download size={12} /> Export PDF
                    </button>
                    <button 
                      className="btn btn-outline" 
                      style={{ padding: '0.5rem', fontSize: '0.75rem', gap: '4px' }}
                      onClick={() => triggerToast("Share link copied to clipboard!")}
                    >
                      <Share2 size={12} /> Copy Link
                    </button>
                  </div>

                  <button 
                    className="btn btn-primary" 
                    style={{ width: '100%', padding: '0.5rem', fontSize: '0.75rem', gap: '4px' }}
                    onClick={() => triggerToast("Successfully synced with Google Calendar!")}
                  >
                    📅 Sync to Google Calendar
                  </button>
                </div>

                {/* Database Index specifications info */}
                <div style={{ padding: '0 0.5rem' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                    <span>🗄️ UUID Mapping: <strong style={{ color: 'var(--text-title)' }}>{activeTrip.id}</strong></span>
                    <span>📂 Optimistic versioning: <strong style={{ color: 'var(--text-title)' }}>LOCKED (@Version)</strong></span>
                  </div>
                </div>

              </div>

            </div>
          </main>

        </div>
      )}

      {/* VIEW 4: PAYMENT BOOKING MODAL */}
      {paymentModalOpen && payingHotel && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0,
          width: '100%', height: '100%',
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 99999,
          animation: 'fadeIn 0.2s ease-out'
        }}>
          <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '450px', background: 'var(--bg-app)', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CreditCard size={20} className="text-primary" /> Lodging Escrow Payment
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Process transaction through our mock gateway. Real-time updates budget ledger.
            </p>

            <div style={{ background: 'rgba(0,0,0,0.02)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-color)', marginBottom: '1.25rem' }}>
              <div className="flex-between">
                <span style={{ fontSize: '0.8rem', color: 'var(--text-main)' }}>Hotel stays:</span>
                <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-title)' }}>{payingHotel.name}</span>
              </div>
              <div className="flex-between" style={{ marginTop: '0.25rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-main)' }}>Rate per night:</span>
                <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-title)' }}>${payingHotel.price} / night</span>
              </div>
              <div className="flex-between" style={{ marginTop: '0.25rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-main)' }}>Nights:</span>
                <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-title)' }}>{activeTrip.itinerary.length - 1} nights</span>
              </div>
              <div className="flex-between" style={{ borderTop: '1px solid var(--border-color)', marginTop: '0.5rem', paddingTop: '0.5rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--text-title)' }}>Total Escrow Charge:</span>
                <span style={{ fontSize: '1.1rem', fontWeight: '900', color: 'var(--primary)' }}>${paymentAmount}</span>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Mock Payment Method</label>
              <select 
                className="form-select"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="Visa Ending *8843">Visa Credit Card (*8843)</option>
                <option value="Mastercard Ending *1042">Mastercard (*1042)</option>
                <option value="Apple Pay Gateway">Apple Pay Gateway</option>
                <option value="PayPal Wallet Auth">PayPal Account Secure</option>
              </select>
            </div>

            <div className="flex-center" style={{ gap: '0.75rem', marginTop: '1.5rem' }}>
              <button 
                className="btn btn-outline" 
                style={{ flexGrow: 1 }}
                onClick={() => {
                  setPaymentModalOpen(false);
                  setPayingHotel(null);
                }}
              >
                Cancel
              </button>
              <button 
                className="btn btn-primary" 
                style={{ flexGrow: 2 }}
                onClick={handleExecutePayment}
              >
                Confirm Payment & Reserve
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
