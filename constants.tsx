
import { Badge, Lesson } from './types';

export const INITIAL_USER_PROGRESS = {
  points: 120,
  level: 1,
  completedLessons: [],
  badges: [
    { id: '1', name: 'Green Seed', icon: '🌱', description: 'Joined the EcoHero movement' }
  ]
};

export const LESSONS: Lesson[] = [
  {
    id: 'l1',
    title: 'The Plastic Problem',
    category: 'Recycling',
    difficulty: 'Beginner',
    points: 100,
    content: `Plastic takes hundreds of years to decompose. Most single-use plastics end up in our oceans, harming marine life. Did you know that only 9% of plastic ever produced has been recycled? 
    
    In this lesson, you'll learn the difference between PET, HDPE, and PVC plastics and how to identify recyclable materials in your home. We explore microplastics and their journey through the food chain.`,
    quiz: [
      { id: 'q1_1', text: 'What percentage of all plastic produced has been recycled?', options: ['9%', '25%', '50%', '75%'], correctAnswer: 0 },
      { id: 'q1_2', text: 'Which plastic is commonly used for water bottles (PET)?', options: ['Type 1', 'Type 2', 'Type 3', 'Type 4'], correctAnswer: 0 },
      { id: 'q1_3', text: 'What are microplastics defined as?', options: ['Plastics smaller than 5mm', 'Plastics visible from space', 'Bio-degradable plastics', 'Liquid plastic'], correctAnswer: 0 },
      { id: 'q1_4', text: 'How long does a plastic bottle typically take to decompose?', options: ['10 years', '50 years', '450 years', 'It never does'], correctAnswer: 2 },
      { id: 'q1_5', text: 'Which of these is "single-use" plastic?', options: ['Tupperware', 'Plastic straw', 'Keyboard', 'Car bumper'], correctAnswer: 1 },
      { id: 'q1_6', text: 'What is the "Great Pacific Garbage Patch"?', options: ['A recycling plant', 'A massive collection of marine debris', 'A new island', 'A landfill'], correctAnswer: 1 },
      { id: 'q1_7', text: 'Which marine animal often mistakes plastic bags for jellyfish?', options: ['Sharks', 'Sea Turtles', 'Crabs', 'Starfish'], correctAnswer: 1 },
      { id: 'q1_8', text: 'What does "downcycling" mean?', options: ['Recycling into a lower quality material', 'Recycling on a bike', 'Throwing things away', 'Using less plastic'], correctAnswer: 0 },
      { id: 'q1_9', text: 'Which symbol on plastic indicates it is HDPE?', options: ['1', '2', '3', '4'], correctAnswer: 1 },
      { id: 'q1_10', text: 'What is the most effective way to reduce plastic waste?', options: ['Recycling', 'Incineration', 'Reducing consumption', 'Burying it'], correctAnswer: 2 }
    ]
  },
  {
    id: 'l2',
    title: 'Solar Power Basics',
    category: 'Energy',
    difficulty: 'Intermediate',
    points: 100,
    content: `Solar energy is a clean, renewable resource. Photovoltaic cells convert sunlight directly into electricity. By using solar power, we can significantly reduce our carbon footprint compared to burning fossil fuels.`,
    quiz: [
      { id: 'q2_1', text: 'What converts sunlight into electricity?', options: ['Steam engines', 'Photovoltaic cells', 'Batteries', 'Wind turbines'], correctAnswer: 1 },
      { id: 'q2_2', text: 'What is the main component of a solar cell?', options: ['Copper', 'Silicon', 'Iron', 'Plastic'], correctAnswer: 1 },
      { id: 'q2_3', text: 'What does "PV" stand for?', options: ['Power Valve', 'Photo-Voltage', 'Photovoltaic', 'Pro-Variable'], correctAnswer: 2 },
      { id: 'q2_4', text: 'In which unit is solar panel output usually measured?', options: ['Amps', 'Watts', 'Volts', 'Ohms'], correctAnswer: 1 },
      { id: 'q2_5', text: 'Do solar panels work on cloudy days?', options: ['No, never', 'Yes, but at reduced efficiency', 'Yes, better than sunny days', 'Only if it is cold'], correctAnswer: 1 },
      { id: 'q2_6', text: 'What device converts DC power from panels to AC for homes?', options: ['Generator', 'Inverter', 'Transformer', 'Battery'], correctAnswer: 1 },
      { id: 'q2_7', text: 'What is "Net Metering"?', options: ['Measuring water', 'Selling excess solar power back to the grid', 'Cleaning panels', 'Building a fence'], correctAnswer: 1 },
      { id: 'q2_8', text: 'Which direction should panels face in the Northern Hemisphere?', options: ['North', 'East', 'South', 'West'], correctAnswer: 2 },
      { id: 'q2_9', text: 'What is the typical lifespan of a modern solar panel?', options: ['5 years', '10 years', '25-30 years', '100 years'], correctAnswer: 2 },
      { id: 'q2_10', text: 'What is Concentrated Solar Power (CSP)?', options: ['Small rooftop panels', 'Using mirrors to focus sunlight', 'Flashlights', 'Painting roofs white'], correctAnswer: 1 }
    ]
  },
  {
    id: 'l3',
    title: 'Water Conservation',
    category: 'Water',
    difficulty: 'Beginner',
    points: 100,
    content: `Only 3% of the world's water is fresh water. Conserving water is vital for our future. In this mission, we explore urban water cycles and household efficiency.`,
    quiz: [
      { id: 'q3_1', text: 'How much of Earth’s water is fresh water?', options: ['1%', '3%', '10%', '30%'], correctAnswer: 1 },
      { id: 'q3_2', text: 'Which activity uses the most water in a typical home?', options: ['Drinking', 'Cooking', 'Flushing the toilet', 'Washing hands'], correctAnswer: 2 },
      { id: 'q3_3', text: 'What is "Greywater"?', options: ['Polluted industrial water', 'Gently used water from sinks/showers', 'Rainwater only', 'Ocean water'], correctAnswer: 1 },
      { id: 'q3_4', text: 'What is an aquifer?', options: ['A water filter', 'An underground layer of water-bearing rock', 'A type of fish', 'A dam'], correctAnswer: 1 },
      { id: 'q3_5', text: 'Which irrigation method is most efficient?', options: ['Flood irrigation', 'Sprinklers', 'Drip irrigation', 'Hand watering'], correctAnswer: 2 },
      { id: 'q3_6', text: 'How many gallons can a leaky faucet waste per year?', options: ['100', '500', '3,000+', '10'], correctAnswer: 2 },
      { id: 'q3_7', text: 'What is desalination?', options: ['Adding salt to water', 'Removing salt from seawater', 'Boiling water', 'Freezing water'], correctAnswer: 1 },
      { id: 'q3_8', text: 'Which food requires the most water to produce?', options: ['Beef', 'Apples', 'Potatoes', 'Bread'], correctAnswer: 0 },
      { id: 'q3_9', text: 'What is "virtual water"?', options: ['Water in video games', 'Water used to produce goods/services', 'Steam', 'Imaginary water'], correctAnswer: 1 },
      { id: 'q3_10', text: 'What does a "dual-flush" toilet save?', options: ['Time', 'Water', 'Paper', 'Soap'], correctAnswer: 1 }
    ]
  },
  {
    id: 'l4',
    title: 'The Power of Pollinators',
    category: 'Biodiversity',
    difficulty: 'Intermediate',
    points: 100,
    content: `Bees, butterflies, and other pollinators are essential for our food systems. We look at the decline of species and how to build "pollinator corridors" in urban areas.`,
    quiz: [
      { id: 'q4_1', text: 'How much of our food is dependent on pollinators?', options: ['1 in 10 bites', '1 in 5 bites', '1 in 3 bites', 'Half'], correctAnswer: 2 },
      { id: 'q4_2', text: 'Which of these is NOT a common pollinator?', options: ['Bees', 'Bats', 'Butterflies', 'Ants (mostly)'], correctAnswer: 3 },
      { id: 'q4_3', text: 'What is "Colony Collapse Disorder"?', options: ['A building falling', 'Mass disappearance of worker bees', 'Ants fighting', 'A movie title'], correctAnswer: 1 },
      { id: 'q4_4', text: 'Which pesticide group is most harmful to bees?', options: ['Neonicotinoids', 'Vinegar', 'Water', 'Salt'], correctAnswer: 0 },
      { id: 'q4_5', text: 'What is a "monoculture"?', options: ['Growing many types of plants', 'Growing only one type of crop', 'A type of bacteria', 'A small farm'], correctAnswer: 1 },
      { id: 'q4_6', text: 'Why are native plants better for pollinators?', options: ['They are cheaper', 'They evolved alongside local pollinators', 'They need no water', 'They look better'], correctAnswer: 1 },
      { id: 'q4_7', text: 'How many eyes does a honeybee have?', options: ['2', '3', '5', '10'], correctAnswer: 2 },
      { id: 'q4_8', text: 'What do bees collect to make honey?', options: ['Pollen', 'Nectar', 'Sap', 'Water'], correctAnswer: 1 },
      { id: 'q4_9', text: 'Which pollinator is famous for a long migration to Mexico?', options: ['Honeybee', 'Monarch Butterfly', 'Hummingbird', 'Fruit Bat'], correctAnswer: 1 },
      { id: 'q4_10', text: 'What is "re-wilding"?', options: ['Letting animals loose', 'Restoring ecosystems to natural states', 'Camping', 'Hunting'], correctAnswer: 1 }
    ]
  },
  {
    id: 'l5',
    title: 'Composting 101',
    category: 'Food',
    difficulty: 'Beginner',
    points: 100,
    content: `Composting turns scraps into nutrient-rich soil. We cover the nitrogen/carbon balance and "vermicomposting" (worm composting).`,
    quiz: [
      { id: 'q5_1', text: 'What harmful gas is produced by food in landfills?', options: ['Oxygen', 'Nitrogen', 'Methane', 'Helium'], correctAnswer: 2 },
      { id: 'q5_2', text: 'In composting, what are "Browns"?', options: ['Dirt', 'Carbon-rich materials (leaves/paper)', 'Meat', 'Plastic'], correctAnswer: 1 },
      { id: 'q5_3', text: 'In composting, what are "Greens"?', options: ['Money', 'Nitrogen-rich materials (scraps/grass)', 'Rocks', 'Glass'], correctAnswer: 1 },
      { id: 'q5_4', text: 'What should NOT go in a home compost bin?', options: ['Eggshells', 'Coffee grounds', 'Meat and Dairy', 'Banana peels'], correctAnswer: 2 },
      { id: 'q5_5', text: 'What is vermicomposting?', options: ['Composting with fire', 'Composting with worms', 'Composting in water', 'No-turn composting'], correctAnswer: 1 },
      { id: 'q5_6', text: 'What is the ideal Carbon-to-Nitrogen ratio?', options: ['1:1', '10:1', '30:1', '100:1'], correctAnswer: 2 },
      { id: 'q5_7', text: 'Why does a compost pile need to be "turned"?', options: ['To look good', 'To add oxygen', 'To keep it cool', 'To hide the smell'], correctAnswer: 1 },
      { id: 'q5_8', text: 'What is the liquid "tea" from compost used for?', options: ['Drinking', 'Fertilizer', 'Cleaning', 'Fuel'], correctAnswer: 1 },
      { id: 'q5_9', text: 'What is "aerobic" decomposition?', options: ['Decomposition with air', 'Decomposition without air', 'Fast decomposition', 'Smelly decomposition'], correctAnswer: 0 },
      { id: 'q5_10', text: 'How long does a hot compost pile take to finish?', options: ['1 day', 'A few weeks', 'A few years', 'Never'], correctAnswer: 1 }
    ]
  },
  {
    id: 'l6',
    title: 'The Cost of Fast Fashion',
    category: 'Fashion',
    difficulty: 'Intermediate',
    points: 100,
    content: `The fashion industry is responsible for 10% of global carbon emissions. We explore microfibers, circular fashion, and ethical manufacturing.`,
    quiz: [
      { id: 'q6_1', text: 'How much water is needed for one cotton t-shirt?', options: ['100L', '500L', '1,200L', '2,700L'], correctAnswer: 3 },
      { id: 'q6_2', text: 'What are synthetic clothes like polyester made from?', options: ['Plants', 'Petroleum (Plastic)', 'Wool', 'Cotton'], correctAnswer: 1 },
      { id: 'q6_3', text: 'What is "Fast Fashion"?', options: ['Expensive clothes', 'Cheap, rapidly produced clothing', 'Sports gear', 'Clothes for running'], correctAnswer: 1 },
      { id: 'q6_4', text: 'What are microfibers?', options: ['Giant threads', 'Tiny plastic fibers shed from clothes', 'Organic cotton', 'Sewing needles'], correctAnswer: 1 },
      { id: 'q6_5', text: 'What percentage of clothing is actually recycled globally?', options: ['Less than 1%', '25%', '50%', '80%'], correctAnswer: 0 },
      { id: 'q6_6', text: 'What is "Circular Fashion"?', options: ['Round clothes', 'Clothes designed to be recycled/reused', 'Polka dots', 'Old trends'], correctAnswer: 1 },
      { id: 'q6_7', text: 'Where does most clothing waste end up?', options: ['Boutiques', 'Landfills or burned', 'Ocean', 'Back in the factory'], correctAnswer: 1 },
      { id: 'q6_8', text: 'Which fabric is generally most sustainable?', options: ['Polyester', 'Conventional Cotton', 'Hemp', 'Nylon'], correctAnswer: 2 },
      { id: 'q6_9', text: 'What does "Greenwashing" mean?', options: ['Washing green clothes', 'Misleading claims about sustainability', 'Painting a factory green', 'Natural soaps'], correctAnswer: 1 },
      { id: 'q6_10', text: 'How can you reduce fashion impact most?', options: ['Buying more items', 'Buying second-hand/quality', 'Throwing away old clothes', 'Ignoring labels'], correctAnswer: 1 }
    ]
  },
  {
    id: 'l7',
    title: 'Greenhouse Effect',
    category: 'Climate',
    difficulty: 'Expert',
    points: 100,
    content: `The greenhouse effect is a natural process. We delve into radiative forcing, the role of methane vs CO2, and the Albedo effect.`,
    quiz: [
      { id: 'q7_1', text: 'Which activity is the primary contributor to CO2?', options: ['Planting trees', 'Burning fossil fuels', 'Solar power', 'Hiking'], correctAnswer: 1 },
      { id: 'q7_2', text: 'Which gas is 25x more potent than CO2?', options: ['Oxygen', 'Methane', 'Argon', 'Nitrogen'], correctAnswer: 1 },
      { id: 'q7_3', text: 'What is the Albedo effect?', options: ['A type of star', 'Reflectivity of the Earth\'s surface', 'A chemical reaction', 'A weather pattern'], correctAnswer: 1 },
      { id: 'q7_4', text: 'What is "Ocean Acidification"?', options: ['Oceans turning into lemon juice', 'Oceans absorbing CO2 and lowering pH', 'Salt disappearing', 'Oil spills'], correctAnswer: 1 },
      { id: 'q7_5', text: 'What does IPCC stand for?', options: ['Inter-Planet Climate Club', 'Intergovernmental Panel on Climate Change', 'International Power Corp', 'Ice Pole Control Center'], correctAnswer: 1 },
      { id: 'q7_6', text: 'What is a "Carbon Sink"?', options: ['A kitchen sink', 'Anything that absorbs more CO2 than it emits', 'A coal mine', 'A car engine'], correctAnswer: 1 },
      { id: 'q7_7', text: 'What is the "Permafrost"?', options: ['A freezer', 'Permanently frozen ground', 'Winter weather', 'A glacier'], correctAnswer: 1 },
      { id: 'q7_8', text: 'What is the current atmospheric CO2 concentration?', options: ['100 ppm', '280 ppm', '420+ ppm', '1000 ppm'], correctAnswer: 2 },
      { id: 'q7_9', text: 'Which sector emits the most greenhouse gases?', options: ['Fashion', 'Agriculture', 'Energy/Electricity', 'Waste'], correctAnswer: 2 },
      { id: 'q7_10', text: 'What is the goal of the Paris Agreement?', options: ['Limit warming to 1.5-2°C', 'Stop all travel', 'Plant 1 billion trees', 'Ban cars'], correctAnswer: 0 }
    ]
  },
  {
    id: 'l8',
    title: 'Wind Energy Wonders',
    category: 'Energy',
    difficulty: 'Intermediate',
    points: 100,
    content: `Wind turbines capture kinetic energy. We look at the engineering of blades, nacelles, and offshore wind farm advantages.`,
    quiz: [
      { id: 'q8_1', text: 'What kind of energy does a wind turbine capture?', options: ['Thermal', 'Chemical', 'Kinetic', 'Nuclear'], correctAnswer: 2 },
      { id: 'q8_2', text: 'What is the housing on top of a turbine called?', options: ['Nacelle', 'Garage', 'Cabin', 'Bucket'], correctAnswer: 0 },
      { id: 'q8_3', text: 'Why is offshore wind better?', options: ['It looks better', 'Winds are stronger and more consistent', 'Easier to build', 'Cheaper'], correctAnswer: 1 },
      { id: 'q8_4', text: 'What is the "Cut-in speed"?', options: ['The fastest speed', 'The speed at which it starts generating', 'When it breaks', 'When it is painted'], correctAnswer: 1 },
      { id: 'q8_5', text: 'Are wind turbines 100% efficient?', options: ['Yes', 'No, Betz Limit is ~59%', 'No, they only work at 10%', 'Only in winter'], correctAnswer: 1 },
      { id: 'q8_6', text: 'What are the blades usually made of?', options: ['Iron', 'Composite (Fiberglass/Carbon)', 'Wood', 'Concrete'], correctAnswer: 1 },
      { id: 'q8_7', text: 'What is an anemometer used for?', options: ['Measuring height', 'Measuring wind speed', 'Measuring temperature', 'Measuring sound'], correctAnswer: 1 },
      { id: 'q8_8', text: 'Do turbines kill more birds than cats?', options: ['Yes', 'No, cats kill significantly more', 'Exactly the same', 'Turbines kill zero birds'], correctAnswer: 1 },
      { id: 'q8_9', text: 'What is "curtailment"?', options: ['Building faster', 'Reducing output when grid is full', 'Cleaning blades', 'Painting turbines'], correctAnswer: 1 },
      { id: 'q8_10', text: 'What is a "vertical axis" turbine?', options: ['Standard propeller', 'Turbines that rotate around a vertical shaft', 'A fan', 'An underground turbine'], correctAnswer: 1 }
    ]
  }
];

export const CATEGORY_COLORS = {
  Recycling: 'bg-emerald-100 text-emerald-800',
  Energy: 'bg-amber-100 text-amber-800',
  Water: 'bg-sky-100 text-sky-800',
  Biodiversity: 'bg-lime-100 text-lime-800',
  Food: 'bg-orange-100 text-orange-800',
  Fashion: 'bg-purple-100 text-purple-800',
  Climate: 'bg-rose-100 text-rose-800'
};
