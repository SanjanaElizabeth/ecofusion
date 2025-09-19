// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/models', express.static('public/models'));


// MongoDB Schemas
const WasteSchema = new mongoose.Schema({
  _id: String,
  category: String,
  impact: String,
  disposal: String
});

const CraftSchema = new mongoose.Schema({
  _id: String,
  idea: String,
  steps: [String],
  tools: [String],
  arModelUrl: String
});

const Waste = mongoose.model('Waste', WasteSchema);
const Craft = mongoose.model('Craft', CraftSchema);

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'EcoFusion API is running!' });
});

// Get waste data by ID
app.get('/api/waste/:id', async (req, res) => {
  try {
    const waste = await Waste.findById(req.params.id);
    if (!waste) {
      return res.status(404).json({ error: 'Waste type not found' });
    }
    res.json(waste);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get craft data by ID
app.get('/api/craft/:id', async (req, res) => {
  try {
    const craft = await Craft.findById(req.params.id);
    if (!craft) {
      return res.status(404).json({ error: 'Craft not found' });
    }
    res.json(craft);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all waste types
app.get('/api/waste', async (req, res) => {
  try {
    const wasteItems = await Waste.find();
    res.json(wasteItems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all crafts
app.get('/api/craft', async (req, res) => {
  try {
    const crafts = await Craft.find();
    res.json(crafts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Seed database with sample data
const seedDatabase = async () => {
  try {
    // Clear existing data
    await Waste.deleteMany({});
    await Craft.deleteMany({});

    // Waste data
   const wasteData = [
  {
    _id: 'plastic_bottle',
    category: 'PET Plastic (Polyethylene Terephthalate)',
    impact: 'Plastic bottles are among the most common single-use plastic wastes generated worldwide. They take around 450 years to decompose, and during this long period, they often break down into tiny fragments known as microplastics. These microplastics pollute oceans, rivers, and soil, where they are ingested by fish, birds, and other animals, eventually entering the human food chain. The production of PET plastics consumes large amounts of fossil fuels and water, contributing significantly to carbon emissions. When burned, plastic bottles release toxic chemicals such as dioxins and furans, which are hazardous to both human health and the environment.',
    disposal: 'Always rinse bottles thoroughly to remove any liquid or residue before recycling. Remove caps and labels if required by your local recycling facility, as some programs process these separately. Place bottles in designated plastic recycling bins instead of general waste bins. Avoid crushing bottles unless advised by your recycler. Whenever possible, reduce plastic consumption by opting for reusable stainless steel or glass bottles to cut down on long-term waste generation.'
  },
  {
    _id: 'cardboard',
    category: 'Recyclable Paper (Corrugated & Paperboard)',
    impact: 'Cardboard is widely used for packaging and shipping due to its durability and lightweight nature. Although it is biodegradable, improperly managed cardboard waste contributes significantly to landfills, where it decomposes without oxygen and releases methane, a greenhouse gas far more potent than carbon dioxide. Recycling just one ton of cardboard can save approximately 17 trees, 7,000 gallons of water, and 4,000 kilowatts of energy. However, food-contaminated or wax-coated cardboard cannot be recycled and may contaminate entire recycling batches, reducing efficiency.',
    disposal: 'Before recycling, flatten cardboard boxes to save space and remove any plastic tape, staples, or packing materials. Keep the cardboard dry and free from grease, food, or oil stains, as contaminated cardboard cannot be processed effectively. If you have composting facilities available, uncoated and shredded cardboard can also be composted as a brown material to balance green waste. Large intact boxes can often be reused for moving, storage, or shipping.'
  },
  {
    _id: 'tin_can',
    category: 'Aluminum/Steel Beverage & Food Containers',
    impact: 'Tin cans are typically made from either aluminum or steel, both of which are highly recyclable materials. Despite this, millions of cans still end up in landfills each year. When discarded, aluminum cans can take 80–200 years to fully decompose, while steel cans may last even longer. The production of new aluminum is extremely resource-intensive, requiring mining of bauxite ore, which destroys habitats, causes soil erosion, and contaminates water sources. Recycling aluminum saves up to 95% of the energy needed to produce new aluminum, making it one of the most valuable recyclable materials. However, improper disposal and lack of awareness still prevent cans from reentering the production cycle.',
    disposal: 'Rinse cans thoroughly to remove food or drink residue, as contaminated cans are often rejected by recycling facilities. Labels can usually remain, since they are burned off during the smelting process. Place cleaned cans in your metal recycling bin instead of regular trash. If recycling services are unavailable, consider reusing cans for craft projects, storage containers, plant holders, or DIY lanterns.'
  },
  {
    _id: 'glass_jar',
    category: 'Glass Container (Clear, Green, or Brown Glass)',
    impact: 'Glass is an extremely durable material that does not decompose naturally in the environment, lasting for over one million years if left in landfills. While this makes glass a long-term pollutant when improperly discarded, it is also one of the most sustainable packaging materials because it can be recycled endlessly without losing purity or quality. Manufacturing new glass, however, requires significant amounts of raw materials such as sand, soda ash, and limestone, as well as high-temperature furnaces that consume large amounts of energy. Broken glass can also pose physical dangers to sanitation workers, wildlife, and humans when carelessly discarded.',
    disposal: 'Remove metal lids and rings from jars before recycling, as these are typically processed separately. Rinse jars thoroughly to ensure they are free of food residues, which can contaminate recycling streams. Depending on local recycling rules, you may be required to sort glass by color (clear, green, or brown). Never mix glass jars with non-recyclable items such as ceramics, mirrors, or light bulbs, as they disrupt recycling processes. At home, glass jars can be reused for food storage, craft projects, or as eco-friendly alternatives to plastic containers.'
  },
  {
    _id: 'paper',
    category: 'Paper Waste (Newspapers, Office Paper, Magazines)',
    impact: 'Paper waste is one of the most commonly generated household and office wastes. While it is biodegradable, when paper decomposes in landfills without oxygen, it produces methane gas, a potent greenhouse gas that contributes to climate change. The excessive demand for new paper drives deforestation, leading to loss of biodiversity, habitat destruction, and disruption of natural water cycles. The production of virgin paper involves significant energy and water consumption and introduces harmful chemicals such as chlorine during the bleaching process, which pollutes waterways and threatens aquatic ecosystems. Recycling paper reduces the need for new raw materials and helps conserve forests, water, and energy.',
    disposal: 'Ensure that paper is clean and dry before recycling, as wet or greasy paper cannot be effectively processed. Separate different types of paper (newspapers, office paper, cardboard, magazines) for easier recycling. Shredded paper can be used as compost material, pet bedding, or packing filler. To minimize paper waste, opt for digital alternatives whenever possible, print only when absolutely necessary, and reuse single-sided sheets for notes or crafts before recycling them.'
  }
];


    // Craft data with hosted 3D models
    const craftData = [
      {
        _id: 'plastic_bottle',
        idea: 'Self-Watering Plant Pot',
        steps: [
          'Cut the bottle in half horizontally',
          'Invert the top half and place inside bottom half',
          'Thread a string through the bottle cap into water',
          'Fill with soil and plant your seedlings',
          'Add water to the bottom reservoir'
        ],
        tools: ['scissors', 'string', 'soil', 'plants'],
        arModelUrl: 'http://localhost:5000/models/Untitled.glb'// bottle
 // bottle

      },
      {
        _id: 'cardboard',
        category: 'Smartphone Stand',
        idea: 'Adjustable Phone Stand',
        steps: [
          'Cut cardboard into rectangular base and back support',
          'Create slots for angle adjustment',
          'Fold back support at desired angle',
          'Assemble pieces using slots',
          'Decorate with paint or wrapping paper'
        ],
        tools: ['box cutter', 'ruler', 'pencil', 'paint'],
         arModelUrl: 'http://localhost:5000/models/Untitled.glb'// bottle

      },
     {
  _id: 'tin_can',
  idea: 'Herb Garden Planter',
  steps: [
    'Clean the can thoroughly and remove labels',
    'Drill 3-4 drainage holes in the bottom',
    'Paint the outside with rust-resistant paint',
    'Add small stones for drainage',
    'Fill with potting soil and plant herbs'
  ],
  tools: ['drill', 'paint', 'stones', 'soil'],
   arModelUrl: 'http://localhost:5000/models/Untitled.glb'
}
,
      {
        _id: 'glass_jar',
        idea: 'Solar-Powered Mason Jar Light',
        steps: [
          'Clean jar and remove any adhesive residue',
          'Create hole in lid for solar light fixture',
          'Insert solar LED string lights through hole',
          'Seal around the hole with silicone',
          'Charge in sunlight and enjoy ambient lighting'
        ],
        tools: ['solar LED lights', 'drill bit', 'silicone sealant'],
         arModelUrl: 'http://localhost:5000/models/Untitled.glb'
      },
      {
        _id: 'paper',
        idea: 'Origami Desk Organizer',
        steps: [
          'Cut paper into uniform squares',
          'Follow origami box folding pattern',
          'Create multiple boxes of different sizes',
          'Arrange in a wooden tray or on desk',
          'Use for organizing pens, clips, and small items'
        ],
        tools: ['ruler', 'scissors', 'bone folder'],
         arModelUrl: 'http://localhost:5000/models/Untitled.glb' // bottle

      }
    ];

    // Insert data
    await Waste.insertMany(wasteData);
    await Craft.insertMany(craftData);

    console.log('✅ Database seeded successfully with sample data');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
};

// Connect to MongoDB and start server
const startServer = async () => {
  try {
    // Connect to MongoDB
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecofusion';
    await mongoose.connect(mongoUri);

    
    console.log('✅ Connected to MongoDB');
    
    // Seed database
    await seedDatabase();
    
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📊 API endpoints:`);
      console.log(`   GET /api/waste/:id - Get waste info`);
      console.log(`   GET /api/craft/:id - Get craft info`);
    });
  } catch (error) {
    console.error('❌ Error starting server:', error);
    process.exit(1);
  }
};

// Handle graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down gracefully...');
  await mongoose.connection.close();
  process.exit(0);
});

startServer();