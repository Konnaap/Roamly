export type RecommendedChoice = { category: string; name: string }

export const recommendedChoices: Record<string, { food: RecommendedChoice[]; sights: RecommendedChoice[] }> = {
  "Paris": {
    "food": [
      {
        "category": "Coffee & Breakfast",
        "name": "Café de Flore"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "Angelina Paris"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "Du Pain et des Idées"
      },
      {
        "category": "Street Food",
        "name": "L’As du Fallafel"
      },
      {
        "category": "Street Food",
        "name": "Marché des Enfants Rouges"
      },
      {
        "category": "Street Food",
        "name": "Frenchie To Go"
      },
      {
        "category": "Fast Food",
        "name": "Five Guys"
      },
      {
        "category": "Fast Food",
        "name": "Big Fernand"
      },
      {
        "category": "Fast Food",
        "name": "Quick"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Bouillon Chartier"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Bistrot Paul Bert"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Allard"
      },
      {
        "category": "International Cuisine",
        "name": "Pink Mamma"
      },
      {
        "category": "International Cuisine",
        "name": "Kodawari Ramen"
      },
      {
        "category": "International Cuisine",
        "name": "Man’ouché"
      },
      {
        "category": "Vegetarian",
        "name": "Soya Cantine Bio"
      },
      {
        "category": "Vegetarian",
        "name": "Le Potager du Marais"
      },
      {
        "category": "Vegetarian",
        "name": "Judy"
      },
      {
        "category": "Vegan",
        "name": "Le Potager de Charlotte"
      },
      {
        "category": "Vegan",
        "name": "Aujourd’hui Demain"
      },
      {
        "category": "Vegan",
        "name": "Hank Burger"
      },
      {
        "category": "Seafood",
        "name": "Clamato"
      },
      {
        "category": "Seafood",
        "name": "Le Duc"
      },
      {
        "category": "Seafood",
        "name": "La Méditerranée"
      },
      {
        "category": "Fine Dining",
        "name": "Kei"
      },
      {
        "category": "Fine Dining",
        "name": "Arpège"
      },
      {
        "category": "Fine Dining",
        "name": "Le Cinq"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Pierre Hermé"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Ladurée"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Cédric Grolet"
      }
    ],
    "sights": [
      {
        "category": "Sightseeing",
        "name": "Eiffel Tower"
      },
      {
        "category": "Sightseeing",
        "name": "Arc de Triomphe"
      },
      {
        "category": "Sightseeing",
        "name": "Notre-Dame"
      },
      {
        "category": "Culture & Museums",
        "name": "Louvre Museum"
      },
      {
        "category": "Culture & Museums",
        "name": "Musée d’Orsay"
      },
      {
        "category": "Culture & Museums",
        "name": "Musée Rodin"
      },
      {
        "category": "Shopping",
        "name": "Galeries Lafayette Haussmann"
      },
      {
        "category": "Shopping",
        "name": "Le Bon Marché"
      },
      {
        "category": "Shopping",
        "name": "Marché aux Puces de Saint-Ouen"
      },
      {
        "category": "Nightlife",
        "name": "Rex Club"
      },
      {
        "category": "Nightlife",
        "name": "Badaboum"
      },
      {
        "category": "Nightlife",
        "name": "La Machine du Moulin Rouge"
      },
      {
        "category": "Entertainment",
        "name": "Moulin Rouge"
      },
      {
        "category": "Entertainment",
        "name": "Palais Garnier"
      },
      {
        "category": "Entertainment",
        "name": "Philharmonie de Paris"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Jardin du Luxembourg"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Jardin des Tuileries"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Parc des Buttes-Chaumont"
      },
      {
        "category": "Local Experiences",
        "name": "Bateaux Parisiens Seine Cruise"
      },
      {
        "category": "Local Experiences",
        "name": "Montmartre Walking Tours"
      },
      {
        "category": "Local Experiences",
        "name": "Marché des Enfants Rouges"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Les Bains du Marais"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Spa Nuxe"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Molitor Hotel & Spa"
      }
    ]
  },
  "Rome": {
    "food": [
      {
        "category": "Coffee & Breakfast",
        "name": "Sant’Eustachio il Caffè"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "Barnum Roma"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "Roscioli Caffè"
      },
      {
        "category": "Street Food",
        "name": "Supplizio"
      },
      {
        "category": "Street Food",
        "name": "Supplì Roma"
      },
      {
        "category": "Street Food",
        "name": "Trapizzino"
      },
      {
        "category": "Fast Food",
        "name": "Alice Pizza"
      },
      {
        "category": "Fast Food",
        "name": "Pizzarium Bonci"
      },
      {
        "category": "Fast Food",
        "name": "McDonald’s Rome"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Da Enzo al 29"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Armando al Pantheon"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Roscioli Salumeria con Cucina"
      },
      {
        "category": "International Cuisine",
        "name": "Zuma Rome"
      },
      {
        "category": "International Cuisine",
        "name": "Ginger Sapori e Salute"
      },
      {
        "category": "International Cuisine",
        "name": "Kuriya"
      },
      {
        "category": "Vegetarian",
        "name": "Rifugio Romano"
      },
      {
        "category": "Vegetarian",
        "name": "Ops!"
      },
      {
        "category": "Vegetarian",
        "name": "Rosemary Terra e Sapori"
      },
      {
        "category": "Vegan",
        "name": "Nativa Ristorante"
      },
      {
        "category": "Vegan",
        "name": "Vrindaa"
      },
      {
        "category": "Vegan",
        "name": "Julietta Pastry & Lab"
      },
      {
        "category": "Seafood",
        "name": "PER ME"
      },
      {
        "category": "Seafood",
        "name": "Matermatuta"
      },
      {
        "category": "Seafood",
        "name": "Il Convivio Troiani"
      },
      {
        "category": "Fine Dining",
        "name": "Aroma"
      },
      {
        "category": "Fine Dining",
        "name": "All’Oro"
      },
      {
        "category": "Fine Dining",
        "name": "Glass Hostaria"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Giolitti"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Two Sizes"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Pompi"
      }
    ],
    "sights": [
      {
        "category": "Sightseeing",
        "name": "Colosseum"
      },
      {
        "category": "Sightseeing",
        "name": "Trevi Fountain"
      },
      {
        "category": "Sightseeing",
        "name": "Pantheon"
      },
      {
        "category": "Culture & Museums",
        "name": "Vatican Museums"
      },
      {
        "category": "Culture & Museums",
        "name": "Galleria Borghese"
      },
      {
        "category": "Culture & Museums",
        "name": "Capitoline Museums"
      },
      {
        "category": "Shopping",
        "name": "Via del Corso"
      },
      {
        "category": "Shopping",
        "name": "Via dei Condotti"
      },
      {
        "category": "Shopping",
        "name": "Porta Portese Market"
      },
      {
        "category": "Nightlife",
        "name": "Freni e Frizioni"
      },
      {
        "category": "Nightlife",
        "name": "Jerry Thomas Speakeasy"
      },
      {
        "category": "Nightlife",
        "name": "Shari Vari Playhouse"
      },
      {
        "category": "Entertainment",
        "name": "Teatro dell’Opera di Roma"
      },
      {
        "category": "Entertainment",
        "name": "Auditorium Parco della Musica"
      },
      {
        "category": "Entertainment",
        "name": "Cinecittà Studios"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Villa Borghese"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Parco Regionale dell’Appia Antica"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Giardino degli Aranci"
      },
      {
        "category": "Local Experiences",
        "name": "Eataly Roma Food Experiences"
      },
      {
        "category": "Local Experiences",
        "name": "Eat and Walk Italy Cooking Classes"
      },
      {
        "category": "Local Experiences",
        "name": "Campo de’ Fiori Market"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "QC Termeroma"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Acqua Madre Hammam"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Cavalieri Grand Spa"
      }
    ]
  },
  "London": {
    "food": [
      {
        "category": "Coffee & Breakfast",
        "name": "Dishoom"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "Granger & Co"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "GAIL’s Bakery"
      },
      {
        "category": "Street Food",
        "name": "Borough Market"
      },
      {
        "category": "Street Food",
        "name": "Camden Market"
      },
      {
        "category": "Street Food",
        "name": "Old Spitalfields Market"
      },
      {
        "category": "Fast Food",
        "name": "Bleecker Burger"
      },
      {
        "category": "Fast Food",
        "name": "Shake Shack"
      },
      {
        "category": "Fast Food",
        "name": "LEON"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Rules"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Simpson’s in the Strand"
      },
      {
        "category": "Traditional Cuisine",
        "name": "The Wolseley"
      },
      {
        "category": "International Cuisine",
        "name": "Dishoom"
      },
      {
        "category": "International Cuisine",
        "name": "Yauatcha"
      },
      {
        "category": "International Cuisine",
        "name": "Hoppers"
      },
      {
        "category": "Vegetarian",
        "name": "Wild Food Café"
      },
      {
        "category": "Vegetarian",
        "name": "Mildreds"
      },
      {
        "category": "Vegetarian",
        "name": "Plant Based Bistro"
      },
      {
        "category": "Vegan",
        "name": "Plates"
      },
      {
        "category": "Vegan",
        "name": "Temple of Seitan"
      },
      {
        "category": "Vegan",
        "name": "Gauthier Soho"
      },
      {
        "category": "Seafood",
        "name": "Wright Brothers"
      },
      {
        "category": "Seafood",
        "name": "J. Sheekey"
      },
      {
        "category": "Seafood",
        "name": "Scott’s"
      },
      {
        "category": "Fine Dining",
        "name": "Core by Clare Smyth"
      },
      {
        "category": "Fine Dining",
        "name": "Restaurant Gordon Ramsay"
      },
      {
        "category": "Fine Dining",
        "name": "Jamavar"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Crumbs & Doilies"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Hotel Chocolat"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Humble Crumble"
      }
    ],
    "sights": [
      {
        "category": "Sightseeing",
        "name": "London Eye"
      },
      {
        "category": "Sightseeing",
        "name": "Tower of London"
      },
      {
        "category": "Sightseeing",
        "name": "Tower Bridge"
      },
      {
        "category": "Culture & Museums",
        "name": "British Museum"
      },
      {
        "category": "Culture & Museums",
        "name": "Natural History Museum"
      },
      {
        "category": "Culture & Museums",
        "name": "Victoria and Albert Museum"
      },
      {
        "category": "Shopping",
        "name": "Oxford Street"
      },
      {
        "category": "Shopping",
        "name": "Covent Garden"
      },
      {
        "category": "Shopping",
        "name": "Portobello Road Market"
      },
      {
        "category": "Nightlife",
        "name": "Fabric"
      },
      {
        "category": "Nightlife",
        "name": "Ministry of Sound"
      },
      {
        "category": "Nightlife",
        "name": "Heaven"
      },
      {
        "category": "Entertainment",
        "name": "Royal Shakespeare Company"
      },
      {
        "category": "Entertainment",
        "name": "West End Theatre Shows"
      },
      {
        "category": "Entertainment",
        "name": "Royal Albert Hall"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Hyde Park"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Kew Gardens"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Regent’s Park"
      },
      {
        "category": "Local Experiences",
        "name": "Thames River Cruise"
      },
      {
        "category": "Local Experiences",
        "name": "Jack the Ripper Walking Tour"
      },
      {
        "category": "Local Experiences",
        "name": "Borough Market Food Experience"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "AIRE Ancient Baths London"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Banya No.1"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "The Mandrake Spa"
      }
    ]
  },
  "Barcelona": {
    "food": [
      {
        "category": "Coffee & Breakfast",
        "name": "Satan’s Coffee Corner"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "Nomad Coffee"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "Federal Café"
      },
      {
        "category": "Street Food",
        "name": "La Boqueria Market"
      },
      {
        "category": "Street Food",
        "name": "Sant Antoni Market"
      },
      {
        "category": "Street Food",
        "name": "Els Encants Market"
      },
      {
        "category": "Fast Food",
        "name": "Goiko"
      },
      {
        "category": "Fast Food",
        "name": "VICIO"
      },
      {
        "category": "Fast Food",
        "name": "La Burguesa"
      },
      {
        "category": "Traditional Cuisine",
        "name": "7 Portes"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Can Culleretes"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Can Majó"
      },
      {
        "category": "International Cuisine",
        "name": "Koy Shunka"
      },
      {
        "category": "International Cuisine",
        "name": "Hard Rock Cafe Barcelona"
      },
      {
        "category": "International Cuisine",
        "name": "Alsur Café"
      },
      {
        "category": "Vegetarian",
        "name": "Teresa Carles"
      },
      {
        "category": "Vegetarian",
        "name": "Flax & Kale"
      },
      {
        "category": "Vegetarian",
        "name": "Xavier Pellicer"
      },
      {
        "category": "Vegan",
        "name": "Veggie Garden"
      },
      {
        "category": "Vegan",
        "name": "The Green Spot"
      },
      {
        "category": "Vegan",
        "name": "Roots & Rolls"
      },
      {
        "category": "Seafood",
        "name": "Botafumeiro"
      },
      {
        "category": "Seafood",
        "name": "Estimar"
      },
      {
        "category": "Seafood",
        "name": "La Mar"
      },
      {
        "category": "Fine Dining",
        "name": "Disfrutar"
      },
      {
        "category": "Fine Dining",
        "name": "ABaC"
      },
      {
        "category": "Fine Dining",
        "name": "Via Veneto"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Chök"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Pastisseria Escribà"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Gelateria della Fontana"
      }
    ],
    "sights": [
      {
        "category": "Sightseeing",
        "name": "Sagrada Família"
      },
      {
        "category": "Sightseeing",
        "name": "Park Güell"
      },
      {
        "category": "Sightseeing",
        "name": "Casa Batlló"
      },
      {
        "category": "Culture & Museums",
        "name": "Picasso Museum"
      },
      {
        "category": "Culture & Museums",
        "name": "MNAC"
      },
      {
        "category": "Culture & Museums",
        "name": "Joan Miró Foundation"
      },
      {
        "category": "Shopping",
        "name": "Barcelona Shopping Line"
      },
      {
        "category": "Shopping",
        "name": "Els Encants"
      },
      {
        "category": "Shopping",
        "name": "L’illa Diagonal"
      },
      {
        "category": "Nightlife",
        "name": "Razzmatazz"
      },
      {
        "category": "Nightlife",
        "name": "Opium Barcelona"
      },
      {
        "category": "Nightlife",
        "name": "Sutton Club"
      },
      {
        "category": "Entertainment",
        "name": "Gran Teatre del Liceu"
      },
      {
        "category": "Entertainment",
        "name": "Palau de la Música Catalana"
      },
      {
        "category": "Entertainment",
        "name": "L’Auditori"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Parc de la Ciutadella"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Montjuïc"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Parc del Laberint d’Horta"
      },
      {
        "category": "Local Experiences",
        "name": "Gothic Quarter Walking Tour"
      },
      {
        "category": "Local Experiences",
        "name": "La Boqueria Food Market Experience"
      },
      {
        "category": "Local Experiences",
        "name": "Las Golondrinas Harbour Boat Trip"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "AIRE Ancient Baths Barcelona"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Mayura Spa"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Hotel Arts 43 The Spa"
      }
    ]
  },
  "Amsterdam": {
    "food": [
      {
        "category": "Coffee & Breakfast",
        "name": "LOT61"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "Bocca Coffee"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "Bakers & Roasters"
      },
      {
        "category": "Street Food",
        "name": "Albert Cuyp Market"
      },
      {
        "category": "Street Food",
        "name": "Foodhallen"
      },
      {
        "category": "Street Food",
        "name": "Dappermarkt"
      },
      {
        "category": "Fast Food",
        "name": "FEBO"
      },
      {
        "category": "Fast Food",
        "name": "Burger Bar"
      },
      {
        "category": "Fast Food",
        "name": "New York Pizza"
      },
      {
        "category": "Traditional Cuisine",
        "name": "The Pantry"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Moeders"
      },
      {
        "category": "Traditional Cuisine",
        "name": "De Blauwe Hollander"
      },
      {
        "category": "International Cuisine",
        "name": "Restaurant Blauw"
      },
      {
        "category": "International Cuisine",
        "name": "Sampurna"
      },
      {
        "category": "International Cuisine",
        "name": "MOMO"
      },
      {
        "category": "Vegetarian",
        "name": "Terre Lente"
      },
      {
        "category": "Vegetarian",
        "name": "Little Collins"
      },
      {
        "category": "Vegetarian",
        "name": "De Kas"
      },
      {
        "category": "Vegan",
        "name": "Vegan Junk Food Bar"
      },
      {
        "category": "Vegan",
        "name": "Mr. & Mrs. Watson"
      },
      {
        "category": "Vegan",
        "name": "Bontekoe"
      },
      {
        "category": "Seafood",
        "name": "The Seafood Bar"
      },
      {
        "category": "Seafood",
        "name": "Visaandeschelde"
      },
      {
        "category": "Seafood",
        "name": "Neptunus"
      },
      {
        "category": "Fine Dining",
        "name": "Restaurant Flore"
      },
      {
        "category": "Fine Dining",
        "name": "Restaurant 212"
      },
      {
        "category": "Fine Dining",
        "name": "Vinkeles"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Van Stapele Koekmakerij"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Patisserie Holtkamp"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Patisserie Pompadour"
      }
    ],
    "sights": [
      {
        "category": "Sightseeing",
        "name": "Amsterdam Canal Ring"
      },
      {
        "category": "Sightseeing",
        "name": "Royal Palace Amsterdam"
      },
      {
        "category": "Sightseeing",
        "name": "A’DAM Lookout"
      },
      {
        "category": "Culture & Museums",
        "name": "Rijksmuseum"
      },
      {
        "category": "Culture & Museums",
        "name": "Van Gogh Museum"
      },
      {
        "category": "Culture & Museums",
        "name": "Anne Frank House"
      },
      {
        "category": "Shopping",
        "name": "De Bijenkorf"
      },
      {
        "category": "Shopping",
        "name": "The Nine Streets"
      },
      {
        "category": "Shopping",
        "name": "IJ-Hallen Flea Market"
      },
      {
        "category": "Nightlife",
        "name": "Paradiso"
      },
      {
        "category": "Nightlife",
        "name": "Melkweg"
      },
      {
        "category": "Nightlife",
        "name": "Shelter Amsterdam"
      },
      {
        "category": "Entertainment",
        "name": "Royal Concertgebouw"
      },
      {
        "category": "Entertainment",
        "name": "Boom Chicago"
      },
      {
        "category": "Entertainment",
        "name": "Pathé Tuschinski"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Vondelpark"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Amsterdamse Bos"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Westerpark"
      },
      {
        "category": "Local Experiences",
        "name": "Stromma Canal Cruise"
      },
      {
        "category": "Local Experiences",
        "name": "Jordaan Walking Experience"
      },
      {
        "category": "Local Experiences",
        "name": "STRAAT Street Art Museum"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Spa Zuiver"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Sauna Deco"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Fort Resort Beemster"
      }
    ]
  },
  "Prague": {
    "food": [
      {
        "category": "Coffee & Breakfast",
        "name": "Café Savoy"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "Café Louvre"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "Onesip Coffee"
      },
      {
        "category": "Street Food",
        "name": "Náplavka Farmers’ Market"
      },
      {
        "category": "Street Food",
        "name": "Manifesto Market"
      },
      {
        "category": "Street Food",
        "name": "Havelská Market"
      },
      {
        "category": "Fast Food",
        "name": "Burger King"
      },
      {
        "category": "Fast Food",
        "name": "KFC"
      },
      {
        "category": "Fast Food",
        "name": "Pizza Hut"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Kuchyň"
      },
      {
        "category": "Traditional Cuisine",
        "name": "U Malířů 1543"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Lokál Dlouhááá"
      },
      {
        "category": "International Cuisine",
        "name": "Sansho"
      },
      {
        "category": "International Cuisine",
        "name": "Sasazu"
      },
      {
        "category": "International Cuisine",
        "name": "Yamato"
      },
      {
        "category": "Vegetarian",
        "name": "Maitrea"
      },
      {
        "category": "Vegetarian",
        "name": "LEAF"
      },
      {
        "category": "Vegetarian",
        "name": "Estrella"
      },
      {
        "category": "Vegan",
        "name": "Vegan’s Prague"
      },
      {
        "category": "Vegan",
        "name": "Střecha"
      },
      {
        "category": "Vegan",
        "name": "Maitrea"
      },
      {
        "category": "Seafood",
        "name": "Sasazu"
      },
      {
        "category": "Seafood",
        "name": "Mlýnec"
      },
      {
        "category": "Seafood",
        "name": "Zdenek’s Oyster Bar"
      },
      {
        "category": "Fine Dining",
        "name": "Field"
      },
      {
        "category": "Fine Dining",
        "name": "La Degustation Bohême Bourgeoise"
      },
      {
        "category": "Fine Dining",
        "name": "Grand Cru"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Cukrář Skála"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Ollies"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Good Food Coffee & Bakery"
      }
    ],
    "sights": [
      {
        "category": "Sightseeing",
        "name": "Prague Castle"
      },
      {
        "category": "Sightseeing",
        "name": "Charles Bridge"
      },
      {
        "category": "Sightseeing",
        "name": "Old Town Astronomical Clock"
      },
      {
        "category": "Culture & Museums",
        "name": "National Museum"
      },
      {
        "category": "Culture & Museums",
        "name": "National Gallery Prague"
      },
      {
        "category": "Culture & Museums",
        "name": "Jewish Museum"
      },
      {
        "category": "Shopping",
        "name": "Palladium"
      },
      {
        "category": "Shopping",
        "name": "Wenceslas Square"
      },
      {
        "category": "Shopping",
        "name": "Manifesto Market"
      },
      {
        "category": "Nightlife",
        "name": "ROXY Prague"
      },
      {
        "category": "Nightlife",
        "name": "Jazz Dock"
      },
      {
        "category": "Nightlife",
        "name": "Reduta Jazz Club"
      },
      {
        "category": "Entertainment",
        "name": "National Theatre"
      },
      {
        "category": "Entertainment",
        "name": "Rudolfinum"
      },
      {
        "category": "Entertainment",
        "name": "Municipal House"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Petřín Hill"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Stromovka Park"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Letná Park"
      },
      {
        "category": "Local Experiences",
        "name": "Prague Venice Boat Cruise"
      },
      {
        "category": "Local Experiences",
        "name": "Old Town Walking Tour"
      },
      {
        "category": "Local Experiences",
        "name": "Náplavka"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Infinit Step Wellness"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Original Beer Spa"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Saunia Thermal & Sauna World"
      }
    ]
  },
  "Vienna": {
    "food": [
      {
        "category": "Coffee & Breakfast",
        "name": "Café Central"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "Demel"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "Café Landtmann"
      },
      {
        "category": "Street Food",
        "name": "Naschmarkt"
      },
      {
        "category": "Street Food",
        "name": "Brunnenmarkt"
      },
      {
        "category": "Street Food",
        "name": "Karmelitermarkt"
      },
      {
        "category": "Fast Food",
        "name": "Bitzinger Würstelstand"
      },
      {
        "category": "Fast Food",
        "name": "Leberkas-Pepi"
      },
      {
        "category": "Fast Food",
        "name": "McDonald’s Austria"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Plachutta"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Figlmüller"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Reinthaler’s Beisl"
      },
      {
        "category": "International Cuisine",
        "name": "NENI am Naschmarkt"
      },
      {
        "category": "International Cuisine",
        "name": "DSTRIKT Steakhouse"
      },
      {
        "category": "International Cuisine",
        "name": "SHIKI"
      },
      {
        "category": "Vegetarian",
        "name": "TIAN"
      },
      {
        "category": "Vegetarian",
        "name": "Vegetasia"
      },
      {
        "category": "Vegetarian",
        "name": "Hiltl Vienna"
      },
      {
        "category": "Vegan",
        "name": "JOLA"
      },
      {
        "category": "Vegan",
        "name": "Veganista Ice Cream"
      },
      {
        "category": "Vegan",
        "name": "Swing Kitchen"
      },
      {
        "category": "Seafood",
        "name": "Fischrestaurant Nautilus"
      },
      {
        "category": "Seafood",
        "name": "Fischviertel"
      },
      {
        "category": "Seafood",
        "name": "Meissl & Schadn"
      },
      {
        "category": "Fine Dining",
        "name": "Steirereck"
      },
      {
        "category": "Fine Dining",
        "name": "Restaurant Amador"
      },
      {
        "category": "Fine Dining",
        "name": "Silvio Nickol"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Café Sacher"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Demel"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Gerstner"
      }
    ],
    "sights": [
      {
        "category": "Sightseeing",
        "name": "Schönbrunn Palace"
      },
      {
        "category": "Sightseeing",
        "name": "St Stephen’s Cathedral"
      },
      {
        "category": "Sightseeing",
        "name": "Vienna Giant Ferris Wheel"
      },
      {
        "category": "Culture & Museums",
        "name": "Kunsthistorisches Museum"
      },
      {
        "category": "Culture & Museums",
        "name": "Belvedere"
      },
      {
        "category": "Culture & Museums",
        "name": "Leopold Museum"
      },
      {
        "category": "Shopping",
        "name": "Mariahilfer Straße"
      },
      {
        "category": "Shopping",
        "name": "Kärntner Straße"
      },
      {
        "category": "Shopping",
        "name": "Westfield Donau Zentrum"
      },
      {
        "category": "Nightlife",
        "name": "Flex"
      },
      {
        "category": "Nightlife",
        "name": "Grelle Forelle"
      },
      {
        "category": "Nightlife",
        "name": "Chelsea"
      },
      {
        "category": "Entertainment",
        "name": "Vienna State Opera"
      },
      {
        "category": "Entertainment",
        "name": "Musikverein"
      },
      {
        "category": "Entertainment",
        "name": "Spanish Riding School"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Prater Park"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Danube Island"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Schönbrunn Zoo"
      },
      {
        "category": "Local Experiences",
        "name": "Heuriger Wine Tavern Experience"
      },
      {
        "category": "Local Experiences",
        "name": "Fiaker Horse-Carriage Ride"
      },
      {
        "category": "Local Experiences",
        "name": "Danube River Cruise"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Therme Wien"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Aries Spa"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Aqua Palace"
      }
    ]
  },
  "Athens": {
    "food": [
      {
        "category": "Coffee & Breakfast",
        "name": "Little Kook"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "The Brunchers"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "Usurum Brunch & Cocktails"
      },
      {
        "category": "Street Food",
        "name": "Varvakios Central Market"
      },
      {
        "category": "Street Food",
        "name": "Kostas Souvlaki"
      },
      {
        "category": "Street Food",
        "name": "ERGON House"
      },
      {
        "category": "Fast Food",
        "name": "P.E.T.E. Street Food"
      },
      {
        "category": "Fast Food",
        "name": "Goody’s Burger House"
      },
      {
        "category": "Fast Food",
        "name": "McDonald’s Greece"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Scholarchio"
      },
      {
        "category": "Traditional Cuisine",
        "name": "To Koutouki tou Kourou"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Ouzeri Lesvos"
      },
      {
        "category": "International Cuisine",
        "name": "Nolan"
      },
      {
        "category": "International Cuisine",
        "name": "Balthazar"
      },
      {
        "category": "International Cuisine",
        "name": "Etnico"
      },
      {
        "category": "Vegetarian",
        "name": "Avocado"
      },
      {
        "category": "Vegetarian",
        "name": "Ekiben Kitchen"
      },
      {
        "category": "Vegetarian",
        "name": "Mama Tierra"
      },
      {
        "category": "Vegan",
        "name": "Veganaki"
      },
      {
        "category": "Vegan",
        "name": "Lime Bistro"
      },
      {
        "category": "Vegan",
        "name": "Wild Souls"
      },
      {
        "category": "Seafood",
        "name": "Varoulko Seaside"
      },
      {
        "category": "Seafood",
        "name": "Ithaki"
      },
      {
        "category": "Seafood",
        "name": "Estiatorio Milos Athens"
      },
      {
        "category": "Fine Dining",
        "name": "Spondi"
      },
      {
        "category": "Fine Dining",
        "name": "Hytra"
      },
      {
        "category": "Fine Dining",
        "name": "Botrini’s"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Stani"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Arkas"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Lukumades"
      }
    ],
    "sights": [
      {
        "category": "Sightseeing",
        "name": "Acropolis"
      },
      {
        "category": "Sightseeing",
        "name": "Ancient Agora"
      },
      {
        "category": "Sightseeing",
        "name": "Panathenaic Stadium"
      },
      {
        "category": "Culture & Museums",
        "name": "Acropolis Museum"
      },
      {
        "category": "Culture & Museums",
        "name": "National Archaeological Museum"
      },
      {
        "category": "Culture & Museums",
        "name": "Benaki Museum"
      },
      {
        "category": "Shopping",
        "name": "Monastiraki Flea Market"
      },
      {
        "category": "Shopping",
        "name": "Ermou Street"
      },
      {
        "category": "Shopping",
        "name": "Kolonaki Boutiques"
      },
      {
        "category": "Nightlife",
        "name": "The Clumsies"
      },
      {
        "category": "Nightlife",
        "name": "Baba au Rum"
      },
      {
        "category": "Nightlife",
        "name": "six d.o.g.s"
      },
      {
        "category": "Entertainment",
        "name": "Greek National Opera"
      },
      {
        "category": "Entertainment",
        "name": "Athens Concert Hall"
      },
      {
        "category": "Entertainment",
        "name": "Onassis Stegi"
      },
      {
        "category": "Nature & Outdoors",
        "name": "National Garden"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Mount Lycabettus"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Stavros Niarchos Foundation Cultural Center"
      },
      {
        "category": "Local Experiences",
        "name": "Athens Food Tours"
      },
      {
        "category": "Local Experiences",
        "name": "Varvakios Central Market Tour"
      },
      {
        "category": "Local Experiences",
        "name": "Plaka & Anafiotika Walking Experience"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Athens Hammam"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Lake Vouliagmeni"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Polis Hammam"
      }
    ]
  },
  "Lisbon": {
    "food": [
      {
        "category": "Coffee & Breakfast",
        "name": "Fábrica Coffee Roasters"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "Hello, Kristof"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "Nicolau Lisboa"
      },
      {
        "category": "Street Food",
        "name": "Time Out Market Lisboa"
      },
      {
        "category": "Street Food",
        "name": "Mercado da Ribeira"
      },
      {
        "category": "Street Food",
        "name": "Feira da Ladra Market"
      },
      {
        "category": "Fast Food",
        "name": "Hamburgueria do Bairro"
      },
      {
        "category": "Fast Food",
        "name": "H3 New Hamburgology"
      },
      {
        "category": "Fast Food",
        "name": "As Bifanas do Afonso"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Cervejaria Ramiro"
      },
      {
        "category": "Traditional Cuisine",
        "name": "As Salgadeiras"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Santa Rita"
      },
      {
        "category": "International Cuisine",
        "name": "BouBou’s"
      },
      {
        "category": "International Cuisine",
        "name": "Kabuki Lisboa"
      },
      {
        "category": "International Cuisine",
        "name": "Sea Me"
      },
      {
        "category": "Vegetarian",
        "name": "Prisma"
      },
      {
        "category": "Vegetarian",
        "name": "Organi Chiado"
      },
      {
        "category": "Vegetarian",
        "name": "Ao 26"
      },
      {
        "category": "Vegan",
        "name": "Kong – Food Made With Compassion"
      },
      {
        "category": "Vegan",
        "name": "The Food Temple"
      },
      {
        "category": "Vegan",
        "name": "Ao 26"
      },
      {
        "category": "Seafood",
        "name": "Cervejaria Ramiro"
      },
      {
        "category": "Seafood",
        "name": "Uma Marisqueira"
      },
      {
        "category": "Seafood",
        "name": "Solar 31 da Calçada"
      },
      {
        "category": "Fine Dining",
        "name": "CURA"
      },
      {
        "category": "Fine Dining",
        "name": "Encanto"
      },
      {
        "category": "Fine Dining",
        "name": "Ceia"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Pastéis de Belém"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Manteigaria"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Nata Lisboa"
      }
    ],
    "sights": [
      {
        "category": "Sightseeing",
        "name": "São Jorge Castle"
      },
      {
        "category": "Sightseeing",
        "name": "Praça do Comércio"
      },
      {
        "category": "Sightseeing",
        "name": "Santa Justa Lift"
      },
      {
        "category": "Culture & Museums",
        "name": "National Museum of Ancient Art"
      },
      {
        "category": "Culture & Museums",
        "name": "Calouste Gulbenkian Museum"
      },
      {
        "category": "Culture & Museums",
        "name": "Fado Museum"
      },
      {
        "category": "Shopping",
        "name": "Armazéns do Chiado"
      },
      {
        "category": "Shopping",
        "name": "Centro Colombo"
      },
      {
        "category": "Shopping",
        "name": "Avenida da Liberdade Shopping"
      },
      {
        "category": "Nightlife",
        "name": "Lux Frágil"
      },
      {
        "category": "Nightlife",
        "name": "Musicbox Lisboa"
      },
      {
        "category": "Nightlife",
        "name": "Bairro Alto Bars"
      },
      {
        "category": "Entertainment",
        "name": "São Carlos National Theatre"
      },
      {
        "category": "Entertainment",
        "name": "Belém Cultural Centre"
      },
      {
        "category": "Entertainment",
        "name": "MEO Arena"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Monsanto Forest Park"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Jardim da Estrela"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Parque das Nações"
      },
      {
        "category": "Local Experiences",
        "name": "Historic Tram 28 Ride"
      },
      {
        "category": "Local Experiences",
        "name": "Traditional Fado Experience in Alfama"
      },
      {
        "category": "Local Experiences",
        "name": "Tagus River Boat Cruise"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "The Spa at Corinthia Lisbon"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Banyan Tree Spa Lisbon"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Thermal Spa Experience"
      }
    ]
  },
  "Berlin": {
    "food": [
      {
        "category": "Coffee & Breakfast",
        "name": "Five Elephant"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "The Barn"
      },
      {
        "category": "Coffee & Breakfast",
        "name": "House of Small Wonder"
      },
      {
        "category": "Street Food",
        "name": "Markthalle Neun"
      },
      {
        "category": "Street Food",
        "name": "Curry 36"
      },
      {
        "category": "Street Food",
        "name": "Mustafa’s Gemüse Kebap"
      },
      {
        "category": "Fast Food",
        "name": "Burgermeister"
      },
      {
        "category": "Fast Food",
        "name": "Frittenwerk"
      },
      {
        "category": "Fast Food",
        "name": "McDonald’s Germany"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Maximilians"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Fischer & Lustig"
      },
      {
        "category": "Traditional Cuisine",
        "name": "Zur letzten Instanz"
      },
      {
        "category": "International Cuisine",
        "name": "Restaurant Tim Raue"
      },
      {
        "category": "International Cuisine",
        "name": "NENI Berlin"
      },
      {
        "category": "International Cuisine",
        "name": "Kimchi Princess"
      },
      {
        "category": "Vegetarian",
        "name": "Cookies Cream"
      },
      {
        "category": "Vegetarian",
        "name": "Bonvivant"
      },
      {
        "category": "Vegetarian",
        "name": "Horváth"
      },
      {
        "category": "Vegan",
        "name": "Bonvivant"
      },
      {
        "category": "Vegan",
        "name": "Lucky Leek"
      },
      {
        "category": "Vegan",
        "name": "Oukan"
      },
      {
        "category": "Seafood",
        "name": "Fischer & Lustig"
      },
      {
        "category": "Seafood",
        "name": "Fischereihafen Restaurant"
      },
      {
        "category": "Seafood",
        "name": "Hummer-Stübchen"
      },
      {
        "category": "Fine Dining",
        "name": "Rutz"
      },
      {
        "category": "Fine Dining",
        "name": "FACIL"
      },
      {
        "category": "Fine Dining",
        "name": "Nobelhart & Schmutzig"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Rausch Schokoladenhaus"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Konditorei Buchwald"
      },
      {
        "category": "Desserts & Sweets",
        "name": "Jones Ice Cream"
      }
    ],
    "sights": [
      {
        "category": "Sightseeing",
        "name": "Brandenburg Gate"
      },
      {
        "category": "Sightseeing",
        "name": "Reichstag Dome"
      },
      {
        "category": "Sightseeing",
        "name": "Berlin TV Tower"
      },
      {
        "category": "Culture & Museums",
        "name": "Museum Island"
      },
      {
        "category": "Culture & Museums",
        "name": "Jewish Museum Berlin"
      },
      {
        "category": "Culture & Museums",
        "name": "Topography of Terror"
      },
      {
        "category": "Shopping",
        "name": "KaDeWe"
      },
      {
        "category": "Shopping",
        "name": "Kurfürstendamm"
      },
      {
        "category": "Shopping",
        "name": "Mauerpark Flea Market"
      },
      {
        "category": "Nightlife",
        "name": "Berghain"
      },
      {
        "category": "Nightlife",
        "name": "Watergate"
      },
      {
        "category": "Nightlife",
        "name": "://about blank"
      },
      {
        "category": "Entertainment",
        "name": "Berlin Philharmonic"
      },
      {
        "category": "Entertainment",
        "name": "Berliner Ensemble"
      },
      {
        "category": "Entertainment",
        "name": "Berlin University of the Arts Events"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Tempelhofer Feld"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Tiergarten"
      },
      {
        "category": "Nature & Outdoors",
        "name": "Treptower Park"
      },
      {
        "category": "Local Experiences",
        "name": "Berlin Underground Tours"
      },
      {
        "category": "Local Experiences",
        "name": "East Side Gallery Walk"
      },
      {
        "category": "Local Experiences",
        "name": "Berlin Wall Memorial"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Vabali Spa Berlin"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Liquidrom"
      },
      {
        "category": "Wellness & Relaxation",
        "name": "Thermen am Europa-Center"
      }
    ]
  }
}
