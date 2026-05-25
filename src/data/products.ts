/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from '../types';

export const CATEGORIES = [
  { id: 'machinery', name: 'Heavy Machinery', desc: 'High-BHP heavy tractors, combine harvesters & smart cutters', icon: 'HardHat' },
  { id: 'seeds', name: 'Power Tools & Motors', desc: 'Walk-behind tillers, field motor pumps & automated cutters', icon: 'Wrench' },
  { id: 'fertilizers', name: 'Fertilizers (NPK)', desc: 'Chelated chemical blends & multi-micronutrient organic soils', icon: 'Sparkles' },
  { id: 'pesticides', name: 'Pesticides/Herbicides', desc: 'High-potency botanical sprays, bio-fungicides & chemical controls', icon: 'ShieldCheck' },
  { id: 'organic-produce', name: 'Smart Irrigation Tech', desc: 'Automatic solenoid manifolds, IoT wifi controllers & zone-drip lines', icon: 'Droplets' }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'TerraTrac 50HP Elite Dual-Clutch Utility Tractor',
    category: 'machinery',
    price: 345000,
    mrp: 380000,
    rating: 4.9,
    reviewCount: 124,
    image: '/images/tractor_main.png',
    gallery: [
      '/images/tractor_main.png',
      '/images/farm_landscape.png',
      '/images/tiller_main.png'
    ],
    sku: 'TR-HP-D50',
    description: 'The ultimate utility workhorse for massive acreage. Engineered with an eco-compliant 50 HP direct-injection turbo diesel engine. Delivers maximum drawbar pull and seamless PTO action under extreme B2B field conditions.',
    dosageInstructions: 'Ensure engine oil levels are verified every 50 hours of active field service. Use recommended diesel grade and follow multi-disc brake gear guides.',
    shippingInfo: 'Arrives via flatbed freight with a trained AgriMart technical field engineer who handles on-site setup, test-drive training, and warranty registration.',
    farmerName: 'Mahindra-Agri Corp India Ltd',
    isOrganic: false,
    
    // Heavy properties
    horsepower: '50 HP',
    engineType: '3-Cylinder Turbo Diesel Direct-Injection',
    automation: 'Hydrostatic Power Shuttle & Cruise Control',
    warranty: '5-Year Comprehensive Powertrain Warranty',
    rpm: '2200 Rated Gearing RPM',
    msdsUrl: '/images/tractor_main.png',
    videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-tractor-wheels-driving-on-muddy-ground-41655-large.mp4',
    
    reviews: [
      {
        id: 'r1_1',
        userName: 'Sardar Jagmeet Singh',
        rating: 5,
        date: '2026-04-18',
        comment: 'Absolutely unmatched pull! Pulled my heavy automatic planter through wet clay without a single stumble. The power steering feels extremely smooth.',
        verified: true
      },
      {
        id: 'r1_2',
        userName: 'Rajveer Yadav',
        rating: 4.8,
        date: '2026-05-10',
        comment: 'Fuel delivery system is incredible. Saving near 15% diesel consumption compared to my previous older workhorse.',
        verified: true
      }
    ]
  },
  {
    id: 'p2',
    name: 'AgriJet Turbo-Flow Orchard Axial-Fan Airblower Sprayer',
    category: 'machinery',
    price: 135000,
    mrp: 155000,
    rating: 4.8,
    reviewCount: 42,
    image: '/images/sprayer_main.png',
    gallery: [
      '/images/sprayer_main.png',
      '/images/tiller_main.png'
    ],
    sku: 'SP-AX-F24',
    description: 'Designed specifically for vineyards, orchards, and tall crop fields. High-tech dual speed gearbox with a heavy-duty 600mm stainless steel axial fan delivering ultra-dense mist droplets over a 15-meter horizontal range.',
    dosageInstructions: 'Calibrate water throughput to 200 liters per acre for high-density pest controls. Use dual-nozzle deflectors for fruit crops.',
    shippingInfo: 'Crated securely in rigid steel frames. Ships within 3 business days via flatbed, ready to match standard linkage.',
    farmerName: 'KrishiTech Engineering Ltd',
    isOrganic: false,

    horsepower: '24 HP Required Auxiliary',
    engineType: 'PT0 Drive Shared Shaft Linkage',
    automation: 'Semi-Automated Console Control',
    warranty: '2-Year Steel Core Warranty',
    rpm: '1800 Airflow Delivery RPM',
    msdsUrl: '/images/sprayer_main.png',
    videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-gardening-worker-sprinkling-water-on-plants-41053-large.mp4',

    reviews: [
      {
        id: 'r2_1',
        userName: 'Anil Deshmukh',
        rating: 5,
        date: '2026-03-22',
        comment: 'Saves huge labor! Sprays 10 acres of mango orchard in under 3 hours with flawless leaf underside coverage.',
        verified: true
      }
    ]
  },
  {
    id: 'p3',
    name: 'Heavy-Duty Walk-Behind Rotary Tiller & Ridger Combo',
    category: 'seeds',
    price: 48500,
    mrp: 58000,
    rating: 4.7,
    reviewCount: 96,
    image: '/images/tiller_main.png',
    gallery: [
      '/images/tiller_main.png',
      '/images/hero_cropcare.png'
    ],
    sku: 'TL-WB-D15',
    description: 'High-torque compact walk-behind diesel rotary tiller. Excellent for row cultivating, raised-bed making, and deep-soil ridging. Fitted with 16 heavy manganese-alloy steel knives for breaking clay grounds.',
    dosageInstructions: 'Adjust blade depth from 10cm to 25cm. Maintain moderate engine throttle during first 15 cultivating hours.',
    shippingInfo: 'Arrives in dual-layered structural ply crate. Includes basic maintenance spares kit and gearbox lubrication.',
    farmerName: 'PowerEngine Agri Group',
    isOrganic: false,

    horsepower: '15 HP',
    engineType: 'Single Cylinder Air-Cooled Diesel',
    automation: 'Manual Walk-Behind Hand throttle controls',
    warranty: '2-Year Frame and Gearbox Warranty',
    rpm: '3600 High Output RPM',
    msdsUrl: '/images/tiller_main.png',
    videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-tractor-wheels-driving-on-muddy-ground-41655-large.mp4',

    reviews: [
      {
        id: 'r3_1',
        userName: 'Sambhaji Patil',
        rating: 4.8,
        date: '2026-02-14',
        comment: 'High torque diesel engine does wonders. Breaks black cotton soil easily. Highly compact and fits between narrow sugar rows.',
        verified: true
      }
    ]
  },
  {
    id: 'p4',
    name: 'Premium Chelated NPK Bio-Active Formula (19:19:19)',
    category: 'fertilizers',
    price: 1850,
    mrp: 2400,
    rating: 4.9,
    reviewCount: 215,
    image: '/images/fertilizer_npk.png',
    gallery: [
      '/images/fertilizer_npk.png',
      '/images/hero_cropcare.png'
    ],
    sku: 'FT-NPK-1919',
    description: 'Premium quality 100% water soluble chelated NPK fertilizer blend. Specially buffered with micronutrients (EDTA Zinc, Fe, Mn) to prevent nutrient lock. Perfect for maximizing flower retention and grain weight.',
    dosageInstructions: 'Soil drench or drip feeds: Use 5g per liter. Foliar dusting: 3g per liter. Re-apply in 15-day vegetative cycles.',
    shippingInfo: 'Packaged in moisture-barrier thermal laminated vacuum packs. Free expedited rural junction shipping.',
    farmerName: 'AgroMart Lab Solutions',
    isOrganic: false,

    npkRatio: '19:19:19 Soluble Grid',
    activeIngredients: 'Nitrogen 19%, Phosphorus Pentoxide 19%, Potassium Oxide 19% + EDTA Fe 0.15%',
    phLevel: '6.2 - 6.8',
    applicationMethod: 'Drip Feed System / Soil Injection',
    safetyGear: 'Rubber Hand Gloves, Goggles & Face Shield mandatory during mixing',
    videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-close-up-of-green-sprout-in-vibrant-soil-41617-large.mp4',

    reviews: [
      {
        id: 'r4_1',
        userName: 'Karan Sharma',
        rating: 5,
        date: '2026-05-02',
        comment: 'Leaves turned dark green in just 4 days post spray. Best NPK chemical dissolution I have tested. Flawless B2B wholesale pricing!',
        verified: true
      }
    ]
  },
  {
    id: 'p5',
    name: 'Iron-Zinc Micronutrient Complex Chelated Rejuvenator',
    category: 'fertilizers',
    price: 950,
    mrp: 1400,
    rating: 4.8,
    reviewCount: 88,
    image: '/images/hero_cropcare.png',
    gallery: [
      '/images/hero_cropcare.png'
    ],
    sku: 'FT-MCR-ZNFE',
    description: 'Chelated multi-trace micronutrient soil corrector designed to cure yellowing, chlorosis and structural stunted growth. Specially works for Paddy, Sugarcane, Citrus, and Cotton varieties.',
    dosageInstructions: 'Mix 10 kg per acre with organic compost during tilling, or spray 2g per liter during early foliage expansion.',
    shippingInfo: 'Ships in dual-layered heavy polymer bags to avoid humidity activation. Ships within 24 hours.',
    farmerName: 'Vedic Fertilizers Co.',
    isOrganic: true,

    npkRatio: 'Trace Micro Mix',
    activeIngredients: 'Chelated Zinc 12% (Zn-EDTA), Chelated Iron 5% (Fe-EDTA) + Boron 2%',
    phLevel: '5.8 - 7.0',
    applicationMethod: 'Foliar Spray or Soil Incorporation pre-sowing',
    safetyGear: 'Protective nitrile gloves and fine-dust air filter masks',
    videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-close-up-of-green-sprout-in-vibrant-soil-41617-large.mp4',

    reviews: [
      {
        id: 'r5_1',
        userName: 'Devendra Godara',
        rating: 4.7,
        date: '2026-03-30',
        comment: 'Saved my Paddy nursery from severe zinc deficiency chlorosis. Essential secondary booster.',
        verified: true
      }
    ]
  },
  {
    id: 'p6',
    name: 'EcoShield Pure Azadirachtin Cold-Pressed Botanical Insecticide',
    category: 'pesticides',
    price: 3600,
    mrp: 4500,
    rating: 4.9,
    reviewCount: 154,
    image: '/images/neem_insecticide.png',
    gallery: [
      '/images/neem_insecticide.png',
      '/images/fertilizer_npk.png'
    ],
    sku: 'PS-NE-AZ50',
    description: 'Ultra-pure concentrated cold pressed neem bio-formulation containing active Azadirachtin at 50,000 PPM. Targets more than 200 sucking and biting pests including whiteflies, thrips, and mites without chemical residues.',
    dosageInstructions: 'Mix 2.5ml to 4ml per Liter. Shake thoroughly with soft surfactant agent before spraying on wet canopy crops.',
    shippingInfo: 'Encapped in chemical-neutral dark amber HDPE bottles that prevent UV degrade. Free transit coverage.',
    farmerName: 'Vedic Pest Solutions Ltd',
    isOrganic: true,

    activeIngredients: 'Cold Pressed Pure Azadirachtin 5.0% (50,000 PPM) + Soluble Bio Emulsifiers',
    phLevel: '6.0 Eco Neutralized',
    applicationMethod: 'Foliar spray under moderate sunset temperature',
    safetyGear: 'Organic air chemical respirator mask, gloves, and protective spectacles',
    videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-pears-hanging-from-a-tree-branch-41584-large.mp4',

    reviews: [
      {
        id: 'r6_1',
        userName: 'Mahesh Patil',
        rating: 5,
        date: '2026-04-10',
        comment: 'Extremely powerful botanical. Cleared 90% whitefly colony on my pomegranate fields without leaving any toxic smell or chemical trace. Truly premium.',
        verified: true
      }
    ]
  },
  {
    id: 'p7',
    name: 'Pro-Flow Smart WiFi-Connected 24-Zone Irrigation Controller',
    category: 'organic-produce',
    price: 24500,
    mrp: 29999,
    rating: 4.8,
    reviewCount: 38,
    image: '/images/tiller_main.png',
    gallery: [
      '/images/tiller_main.png',
      '/images/smart_farming.png'
    ],
    sku: 'IR-WF-ZC24',
    description: 'Hardware computer module for automated precision farm watering. Connects directly to localized soil moisture sensors, weather telemetry and activates up to 24 separate solenoid zones independently. Saves up to 60% standard B2B crop water.',
    dosageInstructions: 'Wire directly to standard 24V Solenoid agricultural valves. Configure zone timings via the AgriMart Android/iOS cloud smartphone app.',
    shippingInfo: 'Shipped in highly shock-absorbent military grade carton with robust waterproof wall mounting dock.',
    farmerName: 'KrishiTech Engineering Ltd',
    isOrganic: false,

    horsepower: 'Auxiliary 12V-24V Valve Actuation',
    engineType: 'IoT Microcontroller Solid-State computer',
    automation: 'Fully Automated Cloud AI-Scheduling Weather Adaptive',
    warranty: '3-Year Technical Hardware Warranty',
    videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-water-sprinkler-spraying-water-on-grass-41643-large.mp4',

    reviews: [
      {
        id: 'r7_1',
        userName: 'Ganesh Shinde',
        rating: 5,
        date: '2026-05-24',
        comment: 'Brilliant hardware. Automatically pauses zone 3 and 7 when localized rains are detected by ground sensors. Incredible savings on water pump electricity!',
        verified: true
      }
    ]
  },
  {
    id: 'p8',
    name: 'Humic-Boost Bio-Active Humic & Fulvic Inoculant Powder',
    category: 'fertilizers',
    price: 1350,
    mrp: 1800,
    rating: 4.7,
    reviewCount: 64,
    image: '/images/tiller_main.png',
    gallery: [
      '/images/tiller_main.png',
      '/images/hero_cropcare.png'
    ],
    sku: 'FT-HC-PL90',
    description: 'Elite organic catalyst featuring 90% soluble Potassium Humic concentrates mixed with fulvic enzymes. Rapidly increases root membrane permeability, stimulates soil microbial colony activity and unlocks bound soil Phosphorus.',
    dosageInstructions: 'Use 500g per/acre along with water feed loops or mix directly with 100 kg cow dung fertilizer pre-sowing.',
    shippingInfo: 'Moisture resistant heat compressed storage packets. Instant dispatch within same day.',
    farmerName: 'AgroMart Lab Solutions',
    isOrganic: true,

    npkRatio: 'Humic Catalyst Blend',
    activeIngredients: 'Soluble Potassium Humate 85% + Soluble Fulvic Acid 15% + Mycorrhizae Spores',
    phLevel: '6.5 - 7.5 (Optimal Neutral pH Buffer)',
    applicationMethod: 'Soil Drenching / Dry Sand Blending',
    safetyGear: 'Standard dust specs and powder breathing filter masks',
    videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-close-up-of-green-sprout-in-vibrant-soil-41617-large.mp4',

    reviews: [
      {
        id: 'r8_1',
        userName: 'Praveen Kulkarni',
        rating: 5,
        date: '2026-04-29',
        comment: 'The root depth of my vegetable fields literally doubled in size. This humic acid is premium grade.',
        verified: true
      }
    ]
  },
  {
    id: 'p9',
    name: 'Certified Premium Non-Hybrid Bt Cotton Line Seeds',
    category: 'seeds',
    price: 1450,
    mrp: 1999,
    rating: 4.8,
    reviewCount: 110,
    image: '/images/cotton_seeds.png',
    gallery: [
      '/images/cotton_seeds.png',
      '/images/tractor_main.png'
    ],
    sku: 'SD-COT-BT7',
    description: 'Top grade F1 cotton seeds genetically integrated with standard resistance properties against bollworm and pests. Over 92% laboratory validated germination success rate under dry-bed nursery guidelines.',
    dosageInstructions: 'Plant depth of 2.0cm, 90cm row-to-row spacing and 60cm plant-to-plant lines. Uses 1 packet (450g) per half acre.',
    shippingInfo: 'Arrives in vacuum-packaged nitrogen-sealed packs that guarantee stable dormancy for 12 months.',
    farmerName: 'Punjab Farmer Seed Association',
    isOrganic: false,

    activeIngredients: 'Transgenic Bt-Cotton Germline expressing Cry1Ac insect protein',
    phLevel: 'Neutral Soil Adaptable',
    applicationMethod: 'Direct manual row seeding into moist soil beds',
    safetyGear: 'Avoid biological seed treatment ingestion. Wash hands with soap post-handling.',
    videoSrc: 'https://assets.mixkit.co/videos/preview/mixkit-gardening-worker-sprinkling-water-on-plants-41053-large.mp4',

    reviews: [
      {
        id: 'r9_1',
        userName: 'Harbans Singh Godara',
        rating: 5,
        date: '2026-03-12',
        comment: 'Excellent boll size and stellar pest resistance! Plant height reached 5 feet with heavy branches.',
        verified: true
      }
    ]
  }
];
