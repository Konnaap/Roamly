import { useEffect, useMemo, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import {
  ArrowLeft, ArrowRight, CalendarDays, Check, Clock3, Footprints,
  MapPin, Plane, Users, UtensilsCrossed, WalletCards, X,
} from 'lucide-react'
import { recommendedChoices } from './recommendedChoices'
import './App.css'

type Kind = 'Sight' | 'Restaurant' | 'Walk'
type Place = {
  name: string
  kind: Kind
  description: string
  price: string
  address: string
  lat: number
  lng: number
  category?: string
}
type Area = { name: string; lat: number; lng: number }
type City = {
  country: string
  city: string
  center: [number, number]
  areas: Area[]
  sights: Place[]
  food: Place[]
  walks: Place[]
}
type Answers = {
  destination: string
  startDate: string
  endDate: string
  people: number
  departureTime: string
  returnTime: string
  food: string[]
  activities: string[]
  age: string
  budget: string
  transport: string[]
}

const sight = (name: string, description: string, address: string, lat: number, lng: number, price = 'check venue'): Place =>
  ({ name, kind: 'Sight', description, address, lat, lng, price: `Est. admission: ${price}` })
const restaurant = (name: string, description: string, address: string, lat: number, lng: number, price: string): Place =>
  ({ name, kind: 'Restaurant', description, address, lat, lng, price: `Est. ${price} per person` })
const walk = (name: string, description: string, address: string, lat: number, lng: number): Place =>
  ({ name, kind: 'Walk', description, address, lat, lng, price: 'Free' })

const cities: City[] = [
  {
    country: 'Italy', city: 'Rome', center: [41.9028, 12.4964],
    areas: [{ name: 'Centro Storico', lat: 41.8992, lng: 12.4731 }, { name: 'Trastevere', lat: 41.8897, lng: 12.4692 }, { name: 'Monti', lat: 41.8956, lng: 12.4932 }, { name: 'Prati', lat: 41.9086, lng: 12.4583 }],
    sights: [sight('Colosseum', 'Ancient amphitheatre and a defining monument of Imperial Rome.', 'Piazza del Colosseo, Rome', 41.8902, 12.4922, 'from €18'), sight('Pantheon', 'Remarkably preserved ancient Roman temple, now a church.', 'Piazza della Rotonda, Rome', 41.8986, 12.4769, 'from €5'), sight('Galleria Borghese', 'Villa gallery with celebrated works by Bernini, Caravaggio and Raphael.', 'Piazzale Scipione Borghese, Rome', 41.9142, 12.4922, 'from €15')],
    food: [restaurant('Roscioli Salumeria con Cucina', 'Roman deli and restaurant known for pasta, cheeses and cured meats.', 'Via dei Giubbonari, Rome', 41.8956, 12.4723, '€25–45'), restaurant('Da Enzo al 29', 'Trastevere trattoria serving classic Roman dishes.', 'Via dei Vascellari, Rome', 41.8879, 12.4721, '€20–35'), restaurant('Sant’Eustachio Caffè', 'Historic café near the Pantheon, known for espresso and pastries.', 'Piazza di Sant’Eustachio, Rome', 41.8986, 12.4764, '€5–15')],
    walks: [walk('Villa Borghese gardens', 'Public park paths, fountains and city views.', 'Villa Borghese, Rome', 41.9145, 12.4853), walk('Trastevere lanes', 'Wander the historic streets and piazzas of Trastevere.', 'Trastevere, Rome', 41.8897, 12.4692)],
  },
  {
    country: 'France', city: 'Paris', center: [48.8566, 2.3522],
    areas: [{ name: 'Le Marais', lat: 48.8584, lng: 2.3622 }, { name: 'Saint-Germain-des-Prés', lat: 48.8539, lng: 2.3338 }, { name: 'Montmartre', lat: 48.8867, lng: 2.3431 }, { name: 'Latin Quarter', lat: 48.8493, lng: 2.3471 }],
    sights: [sight('Louvre Museum', 'World-renowned museum in a former royal palace.', 'Rue de Rivoli, Paris', 48.8606, 2.3376, 'from €22'), sight('Musée d’Orsay', 'Major Impressionist art collection in a former railway station.', 'Esplanade Valéry Giscard d’Estaing, Paris', 48.8600, 2.3266, 'from €16'), sight('Sainte-Chapelle', 'Gothic royal chapel celebrated for medieval stained glass.', '10 Boulevard du Palais, Paris', 48.8554, 2.3450, 'from €13')],
    food: [restaurant('Bouillon Pigalle', 'Lively brasserie serving classic French dishes.', '22 Boulevard de Clichy, Paris', 48.8821, 2.3374, '€15–30'), restaurant('Bistrot Paul Bert', 'Traditional Paris bistro with seasonal French cooking.', '18 Rue Paul Bert, Paris', 48.8514, 2.3852, '€30–50'), restaurant('Café de Flore', 'Historic Saint-Germain café for coffee and light meals.', '172 Boulevard Saint-Germain, Paris', 48.8540, 2.3325, '€15–30')],
    walks: [walk('Jardin des Tuileries', 'Formal gardens between the Louvre and Place de la Concorde.', 'Jardin des Tuileries, Paris', 48.8635, 2.3275), walk('Île de la Cité', 'Historic island walk beside the Seine and central landmarks.', 'Île de la Cité, Paris', 48.8543, 2.3477)],
  },
  {
    country: 'Germany', city: 'Berlin', center: [52.5200, 13.4050],
    areas: [{ name: 'Mitte', lat: 52.5194, lng: 13.4049 }, { name: 'Kreuzberg', lat: 52.4996, lng: 13.4031 }, { name: 'Prenzlauer Berg', lat: 52.5392, lng: 13.4242 }, { name: 'Friedrichshain', lat: 52.5122, lng: 13.4548 }],
    sights: [sight('Brandenburg Gate', 'Neoclassical city gate and symbol of German reunification.', 'Pariser Platz, Berlin', 52.5163, 13.3777, 'Free'), sight('Berlin Wall Memorial', 'Open-air memorial preserving a section of the former border.', 'Bernauer Straße, Berlin', 52.5351, 13.3903, 'Free'), sight('German Historical Museum', 'Museum of German history in the historic center.', 'Unter den Linden 2, Berlin', 52.5186, 13.3969, 'check venue')],
    food: [restaurant('Curry 36', 'Well-known Berlin currywurst stand.', 'Mehringdamm 36, Berlin', 52.4936, 13.3883, '€5–15'), restaurant('Zur letzten Instanz', 'Historic restaurant serving Berlin and German classics.', 'Waisenstraße 14–16, Berlin', 52.5155, 13.4112, '€20–40'), restaurant('Five Elephant', 'Berlin specialty coffee roastery and café.', 'Reichenberger Straße 101, Berlin', 52.5005, 13.4260, '€5–15')],
    walks: [walk('Tiergarten', 'Central park paths through Berlin’s large urban green space.', 'Tiergarten, Berlin', 52.5145, 13.3501), walk('East Side Gallery', 'Open-air gallery along a preserved section of the Berlin Wall.', 'Mühlenstraße, Berlin', 52.5050, 13.4397)],
  },
  {
    country: 'Greece', city: 'Athens', center: [37.9838, 23.7275],
    areas: [{ name: 'Plaka', lat: 37.9716, lng: 23.7308 }, { name: 'Koukaki', lat: 37.9658, lng: 23.7267 }, { name: 'Monastiraki', lat: 37.9762, lng: 23.7257 }, { name: 'Syntagma', lat: 37.9755, lng: 23.7348 }],
    sights: [sight('Acropolis of Athens', 'Ancient hilltop citadel and archaeological site above the city.', 'Acropolis, Athens', 37.9715, 23.7257, 'from €20'), sight('Acropolis Museum', 'Museum displaying finds from the Acropolis and nearby excavations.', 'Dionysiou Areopagitou 15, Athens', 37.9686, 23.7285, 'from €15'), sight('Ancient Agora of Athens', 'Archaeological site of the ancient civic center.', 'Adrianou 24, Athens', 37.9748, 23.7214, 'from €10')],
    food: [restaurant('Ta Karamanlidika tou Fani', 'Delicatessen and restaurant serving cured meats and Greek dishes.', 'Sokratous 1, Athens', 37.9800, 23.7278, '€15–30'), restaurant('O Thanasis', 'Popular Monastiraki taverna for souvlaki and kebabs.', 'Mitropoleos 69, Athens', 37.9768, 23.7278, '€10–20'), restaurant('Little Kook', 'Themed café in Psyrri serving coffee, cakes and sweets.', 'Karaiskaki 17, Athens', 37.9786, 23.7251, '€10–20')],
    walks: [walk('National Garden', 'Shady paths and gardens beside Syntagma Square.', 'National Garden, Athens', 37.9727, 23.7370), walk('Plaka lanes', 'Walk through the old neighborhood at the foot of the Acropolis.', 'Plaka, Athens', 37.9716, 23.7308)],
  },
  {
    country: 'Portugal', city: 'Lisbon', center: [38.7223, -9.1393],
    areas: [{ name: 'Baixa', lat: 38.7120, lng: -9.1377 }, { name: 'Alfama', lat: 38.7110, lng: -9.1302 }, { name: 'Chiado', lat: 38.7107, lng: -9.1400 }, { name: 'Príncipe Real', lat: 38.7160, lng: -9.1492 }],
    sights: [sight('Jerónimos Monastery', 'UNESCO-listed monastery and landmark of Manueline architecture.', 'Praça do Império, Lisbon', 38.6979, -9.2066, 'from €18'), sight('Belém Tower', 'Historic fortified tower on the Tagus riverfront.', 'Av. Brasília, Lisbon', 38.6916, -9.2160, 'from €8'), sight('National Tile Museum', 'Museum tracing the history of Portuguese azulejo tiles.', 'Rua da Madre de Deus 4, Lisbon', 38.7248, -9.1158, 'from €5')],
    food: [restaurant('Time Out Market Lisboa', 'Food hall with stalls from local chefs and restaurants.', 'Av. 24 de Julho 49, Lisbon', 38.7067, -9.1459, '€10–25'), restaurant('Cervejaria Ramiro', 'Well-known seafood restaurant in central Lisbon.', 'Av. Almirante Reis 1, Lisbon', 38.7222, -9.1350, '€25–50'), restaurant('Manteigaria', 'Bakery known for Portuguese custard tarts and coffee.', 'Rua do Loreto 2, Lisbon', 38.7107, -9.1434, '€3–10')],
    walks: [walk('Ribeira das Naus', 'Riverside promenade along the Tagus.', 'Av. Ribeira das Naus, Lisbon', 38.7073, -9.1378), walk('Alfama lanes', 'Explore the old quarter’s narrow streets and viewpoints.', 'Alfama, Lisbon', 38.7110, -9.1302)],
  },
  {
    country: 'Spain', city: 'Madrid', center: [40.4168, -3.7038],
    areas: [{ name: 'Sol / Centro', lat: 40.4169, lng: -3.7035 }, { name: 'La Latina', lat: 40.4110, lng: -3.7087 }, { name: 'Malasaña', lat: 40.4265, lng: -3.7034 }, { name: 'Salamanca', lat: 40.4300, lng: -3.6834 }],
    sights: [sight('Museo del Prado', 'Major art museum with Spanish and European masterworks.', 'Paseo del Prado, Madrid', 40.4138, -3.6921, 'from €15'), sight('Royal Palace of Madrid', 'Official royal residence with grand state rooms and gardens.', 'Calle de Bailén, Madrid', 40.4179, -3.7143, 'from €14'), sight('Reina Sofía Museum', 'National museum of modern and contemporary Spanish art.', 'Calle de Santa Isabel 52, Madrid', 40.4089, -3.6944, 'from €12')],
    food: [restaurant('Sobrino de Botín', 'Historic Madrid restaurant known for traditional Castilian cooking.', 'Calle de Cuchilleros 17, Madrid', 40.4138, -3.7089, '€25–50'), restaurant('Mercado de San Miguel', 'Historic covered market with food counters and tapas.', 'Plaza de San Miguel, Madrid', 40.4154, -3.7081, '€10–25'), restaurant('Chocolatería San Ginés', 'Long-running café serving chocolate and churros.', 'Pasadizo de San Ginés 5, Madrid', 40.4166, -3.7073, '€5–12')],
    walks: [walk('Retiro Park', 'Large historic park with gardens, paths and a boating lake.', 'Retiro Park, Madrid', 40.4153, -3.6845), walk('Madrid de los Austrias', 'Historic central streets around Plaza Mayor and the Royal Palace.', 'Plaza Mayor, Madrid', 40.4155, -3.7074)],
  },
  {
    country: 'Spain', city: 'Barcelona', center: [41.3874, 2.1686],
    areas: [],
    sights: [], food: [], walks: [],
  },
  {
    country: 'England', city: 'London', center: [51.5074, -0.1278],
    areas: [{ name: 'Covent Garden', lat: 51.5118, lng: -0.1230 }, { name: 'South Bank', lat: 51.5056, lng: -0.1147 }, { name: 'Soho', lat: 51.5136, lng: -0.1337 }, { name: 'Notting Hill', lat: 51.5096, lng: -0.1967 }],
    sights: [sight('British Museum', 'Museum with extensive collections spanning human history, art and culture.', 'Great Russell Street, London', 51.5194, -0.1270, 'Free'), sight('National Gallery', 'Trafalgar Square museum of European paintings.', 'Trafalgar Square, London', 51.5089, -0.1283, 'Free'), sight('Tower of London', 'Historic royal fortress and home of the Crown Jewels.', 'Tower Hill, London', 51.5081, -0.0759, 'from £35')],
    food: [restaurant('Dishoom Covent Garden', 'Bombay-inspired café serving Indian dishes and breakfast.', '12 Upper St Martin’s Lane, London', 51.5128, -0.1262, '£15–30'), restaurant('Borough Market', 'Historic market with independent food traders and produce.', '8 Southwark Street, London', 51.5055, -0.0910, '£10–25'), restaurant('The Wolseley', 'Grand European café and restaurant on Piccadilly.', '160 Piccadilly, London', 51.5072, -0.1416, '£20–45')],
    walks: [walk('South Bank riverside', 'Pedestrian route along the Thames past cultural landmarks.', 'South Bank, London', 51.5056, -0.1147), walk('Hyde Park', 'Large central park with paths, gardens and the Serpentine.', 'Hyde Park, London', 51.5073, -0.1657)],
  },
  {
    country: 'Netherlands', city: 'Amsterdam', center: [52.3676, 4.9041],
    areas: [{ name: 'Jordaan', lat: 52.3744, lng: 4.8812 }, { name: 'De Pijp', lat: 52.3538, lng: 4.8910 }, { name: 'Canal Belt', lat: 52.3670, lng: 4.8910 }, { name: 'Oud-West', lat: 52.3678, lng: 4.8668 }],
    sights: [sight('Rijksmuseum', 'National museum of Dutch arts and history, including works by Rembrandt and Vermeer.', 'Museumstraat 1, Amsterdam', 52.3600, 4.8852, 'from €22.50'), sight('Van Gogh Museum', 'Museum devoted to the life and work of Vincent van Gogh.', 'Museumplein 6, Amsterdam', 52.3584, 4.8811, 'from €24'), sight('Anne Frank House', 'Museum in the canal house where Anne Frank and her family hid.', 'Prinsengracht 263–267, Amsterdam', 52.3752, 4.8840, 'from €16')],
    food: [restaurant('Foodhallen', 'Indoor food hall featuring independent food stalls.', 'Bellamyplein 51, Amsterdam', 52.3678, 4.8680, '€10–25'), restaurant('Café de Klos', 'Popular casual restaurant known for grilled ribs.', 'Kerkstraat 41, Amsterdam', 52.3625, 4.8880, '€20–35'), restaurant('Winkel 43', 'Jordaan café well known for apple pie.', 'Noordermarkt 43, Amsterdam', 52.3800, 4.8860, '€5–15')],
    walks: [walk('Vondelpark', 'Popular city park with walking paths and ponds.', 'Vondelpark, Amsterdam', 52.3579, 4.8686), walk('Nine Streets', 'Canal-side shopping streets in the historic center.', 'De 9 Straatjes, Amsterdam', 52.3693, 4.8843)],
  },
  {
    country: 'Czechia', city: 'Prague', center: [50.0755, 14.4378],
    areas: [],
    sights: [], food: [], walks: [],
  },
  {
    country: 'Norway', city: 'Oslo', center: [59.9139, 10.7522],
    areas: [{ name: 'Sentrum', lat: 59.9134, lng: 10.7389 }, { name: 'Grünerløkka', lat: 59.9247, lng: 10.7590 }, { name: 'Aker Brygge', lat: 59.9098, lng: 10.7270 }, { name: 'Frogner', lat: 59.9190, lng: 10.7060 }],
    sights: [sight('National Museum', 'Norway’s largest art museum, with art, architecture and design collections.', 'Brynjulf Bulls plass 3, Oslo', 59.9110, 10.7290, 'from NOK 200'), sight('Munch Museum', 'Museum dedicated to Edvard Munch and his artistic legacy.', 'Edvard Munchs Plass 1, Oslo', 59.9075, 10.7530, 'from NOK 180'), sight('Akershus Fortress', 'Medieval castle and fortress overlooking Oslo Harbor.', 'Festningsplassen 1, Oslo', 59.9075, 10.7360, 'grounds free')],
    food: [restaurant('Mathallen Oslo', 'Indoor food hall with Norwegian and international food vendors.', 'Vulkan 5, Oslo', 59.9225, 10.7520, 'NOK 150–300'), restaurant('Lofoten Fiskerestaurant', 'Seafood restaurant at Aker Brygge.', 'Stranden 75, Oslo', 59.9090, 10.7270, 'NOK 300–600'), restaurant('Kaffistova', 'Traditional café serving Norwegian home-style dishes.', 'Rozenkrantz’ gate 8, Oslo', 59.9145, 10.7400, 'NOK 150–300')],
    walks: [walk('Akerselva riverside', 'Walking path following the river through parks and former industrial areas.', 'Akerselva, Oslo', 59.9220, 10.7530), walk('Oslo Opera House roof', 'Walkable public roof with views over the harbor.', 'Kirsten Flagstads plass 1, Oslo', 59.9075, 10.7530)],
  },
  {
    country: 'Sweden', city: 'Stockholm', center: [59.3293, 18.0686],
    areas: [{ name: 'Gamla Stan', lat: 59.3250, lng: 18.0717 }, { name: 'Södermalm', lat: 59.3150, lng: 18.0720 }, { name: 'Norrmalm', lat: 59.3350, lng: 18.0620 }, { name: 'Östermalm', lat: 59.3370, lng: 18.0890 }],
    sights: [sight('Vasa Museum', 'Maritime museum built around the preserved 17th-century warship Vasa.', 'Galärvarvsvägen 14, Stockholm', 59.3280, 18.0910, 'from SEK 190'), sight('Skansen', 'Open-air museum and zoo presenting Swedish history and traditions.', 'Djurgårdsslätten 49–51, Stockholm', 59.3250, 18.1030, 'from SEK 200'), sight('Fotografiska', 'Contemporary photography museum with rotating exhibitions.', 'Stadsgårdshamnen 22, Stockholm', 59.3170, 18.0840, 'from SEK 195')],
    food: [restaurant('Östermalms Saluhall', 'Historic market hall with Swedish produce and food counters.', 'Östermalmstorg, Stockholm', 59.3350, 18.0780, 'SEK 150–300'), restaurant('Pelikan', 'Traditional restaurant serving Swedish home-style cooking.', 'Blekingegatan 40, Stockholm', 59.3120, 18.0770, 'SEK 200–400'), restaurant('Vete-Katten', 'Classic Stockholm bakery and café with pastries and light meals.', 'Kungsgatan 55, Stockholm', 59.3360, 18.0630, 'SEK 80–180')],
    walks: [walk('Djurgården paths', 'Green island paths near museums, gardens and waterfront.', 'Djurgården, Stockholm', 59.3250, 18.1030), walk('Monteliusvägen', 'Scenic Södermalm walkway with views over central Stockholm.', 'Monteliusvägen, Stockholm', 59.3200, 18.0570)],
  },
  {
    country: 'Finland', city: 'Helsinki', center: [60.1699, 24.9384],
    areas: [{ name: 'Kruununhaka', lat: 60.1730, lng: 24.9570 }, { name: 'Kamppi', lat: 60.1680, lng: 24.9300 }, { name: 'Kallio', lat: 60.1840, lng: 24.9500 }, { name: 'Design District', lat: 60.1620, lng: 24.9410 }],
    sights: [sight('Ateneum Art Museum', 'Finnish National Gallery museum of Finnish and international art.', 'Kaivokatu 2, Helsinki', 60.1717, 24.9440, 'from €20'), sight('Temppeliaukio Church', 'Rock-cut church known for its copper dome and interior.', 'Lutherinkatu 3, Helsinki', 60.1729, 24.9250, 'from €8'), sight('Helsinki Cathedral', 'Neoclassical cathedral overlooking Senate Square.', 'Unioninkatu 29, Helsinki', 60.1690, 24.9520, 'Free')],
    food: [restaurant('Old Market Hall', 'Historic harbor market with local food stalls and cafés.', 'Eteläranta, Helsinki', 60.1665, 24.9550, '€10–25'), restaurant('Restaurant Savotta', 'Finnish restaurant serving traditional dishes near Senate Square.', 'Aleksanterinkatu 22, Helsinki', 60.1685, 24.9510, '€25–45'), restaurant('Café Regatta', 'Seaside café in a red wooden cottage.', 'Merikannontie 8, Helsinki', 60.1810, 24.9110, '€5–15')],
    walks: [walk('Esplanadi', 'Tree-lined central park promenade near the market square.', 'Esplanadi, Helsinki', 60.1670, 24.9440), walk('Kaivopuisto', 'Coastal park with paths and views across the archipelago.', 'Kaivopuisto, Helsinki', 60.1580, 24.9600)],
  },
  {
    country: 'Austria', city: 'Vienna', center: [48.2082, 16.3738],
    areas: [{ name: 'Innere Stadt', lat: 48.2080, lng: 16.3720 }, { name: 'Neubau', lat: 48.2020, lng: 16.3500 }, { name: 'Leopoldstadt', lat: 48.2180, lng: 16.3970 }, { name: 'Landstraße', lat: 48.1970, lng: 16.3900 }],
    sights: [sight('Kunsthistorisches Museum', 'Imperial art museum with major European painting collections.', 'Maria-Theresien-Platz, Vienna', 48.2030, 16.3610, 'from €21'), sight('Schönbrunn Palace', 'Former Habsburg summer residence with formal gardens.', 'Schönbrunner Schloßstraße, Vienna', 48.1840, 16.3120, 'from €32'), sight('Belvedere Palace', 'Baroque palace complex housing Austrian art, including works by Klimt.', 'Prinz-Eugen-Straße 27, Vienna', 48.1910, 16.3800, 'from €19')],
    food: [restaurant('Café Central', 'Grand historic Viennese coffeehouse serving pastries and meals.', 'Herrengasse 14, Vienna', 48.2100, 16.3660, '€10–25'), restaurant('Figlmüller Bäckerstraße', 'Traditional Viennese restaurant famous for schnitzel.', 'Bäckerstraße 6, Vienna', 48.2080, 16.3750, '€20–40'), restaurant('Naschmarkt', 'Large open-air market with food stalls and restaurants.', 'Wienzeile, Vienna', 48.1980, 16.3630, '€10–25')],
    walks: [walk('Stadtpark', 'Central landscaped park with paths and monuments.', 'Stadtpark, Vienna', 48.2050, 16.3830), walk('Ringstrasse', 'Historic boulevard past landmark buildings in the city center.', 'Ringstraße, Vienna', 48.2050, 16.3700)],
  },
  {
    country: 'Switzerland', city: 'Bern', center: [46.9480, 7.4474],
    areas: [{ name: 'Old Town', lat: 46.9480, lng: 7.4500 }, { name: 'Länggasse', lat: 46.9560, lng: 7.4290 }, { name: 'Breitenrain', lat: 46.9600, lng: 7.4570 }, { name: 'Matte', lat: 46.9450, lng: 7.4580 }],
    sights: [sight('Zytglogge', 'Medieval clock tower with an astronomical clock in the old town.', 'Bim Zytglogge, Bern', 46.9486, 7.4474, 'tower tour from CHF 20'), sight('Kunstmuseum Bern', 'Art museum with Swiss and international collections.', 'Hodlerstrasse 8–12, Bern', 46.9510, 7.4400, 'from CHF 24'), sight('Bernisches Historisches Museum', 'History museum featuring an Einstein exhibition.', 'Helvetiaplatz 5, Bern', 46.9430, 7.4490, 'from CHF 16')],
    food: [restaurant('Restaurant Altes Tramdepot', 'Brewery restaurant overlooking the Aare and old town.', 'Grosser Muristalden 6, Bern', 46.9490, 7.4590, 'CHF 25–45'), restaurant('Kornhauskeller', 'Restaurant in a historic vaulted cellar in the old town.', 'Kornhausplatz 18, Bern', 46.9490, 7.4450, 'CHF 25–50'), restaurant('Café Einstein', 'Café and restaurant in Einstein’s former residence.', 'Kramgasse 49, Bern', 46.9480, 7.4500, 'CHF 10–25')],
    walks: [walk('Aare riverside path', 'Walk along the river loop beside Bern’s old town.', 'Aare, Bern', 46.9450, 7.4580), walk('Rosengarten', 'Hilltop rose garden and viewpoint overlooking the old town.', 'Alter Aargauerstalden 31, Bern', 46.9540, 7.4560)],
  },
  {
    country: 'Poland', city: 'Warsaw', center: [52.2297, 21.0122],
    areas: [{ name: 'Śródmieście', lat: 52.2290, lng: 21.0120 }, { name: 'Old Town', lat: 52.2490, lng: 21.0140 }, { name: 'Powiśle', lat: 52.2150, lng: 21.0240 }, { name: 'Praga', lat: 52.2540, lng: 21.0340 }],
    sights: [sight('POLIN Museum of the History of Polish Jews', 'Museum presenting the history of Jewish life in Poland.', 'Anielewicza 6, Warsaw', 52.2490, 20.9940, 'from PLN 45'), sight('Royal Castle in Warsaw', 'Reconstructed royal residence and museum at Castle Square.', 'Plac Zamkowy 4, Warsaw', 52.2470, 21.0140, 'from PLN 40'), sight('Łazienki Park', 'Large park complex with palaces, gardens and monuments.', 'Agrykola 1, Warsaw', 52.2150, 21.0350, 'grounds free')],
    food: [restaurant('Bar Mleczny Prasowy', 'Traditional milk bar serving Polish home-style dishes.', 'Marszałkowska 10/16, Warsaw', 52.2290, 21.0120, 'PLN 20–40'), restaurant('Zapiecek', 'Polish restaurant specializing in pierogi and traditional dishes.', 'Freta 1, Warsaw', 52.2500, 21.0160, 'PLN 30–60'), restaurant('Charlotte Menora', 'Bakery and café serving breakfast, bread and light meals.', 'Plac Grzybowski 2, Warsaw', 52.2350, 21.0010, 'PLN 20–45')],
    walks: [walk('Vistula Boulevards', 'Riverside promenade with views of the river and city.', 'Vistula Boulevards, Warsaw', 52.2420, 21.0130), walk('Old Town Market Square', 'Walk around the historic square and surrounding lanes.', 'Rynek Starego Miasta, Warsaw', 52.2490, 21.0140)],
  },
  {
    country: 'Denmark', city: 'Copenhagen', center: [55.6761, 12.5683],
    areas: [{ name: 'Indre By', lat: 55.6760, lng: 12.5680 }, { name: 'Vesterbro', lat: 55.6690, lng: 12.5610 }, { name: 'Nørrebro', lat: 55.6830, lng: 12.5530 }, { name: 'Christianshavn', lat: 55.6730, lng: 12.5960 }],
    sights: [sight('Ny Carlsberg Glyptotek', 'Art museum with classical sculpture and European art.', 'Dantes Plads 7, Copenhagen', 55.6730, 12.5700, 'from DKK 135'), sight('Rosenborg Castle', 'Renaissance castle housing the Danish crown jewels.', 'Øster Voldgade 4A, Copenhagen', 55.6800, 12.5770, 'from DKK 140'), sight('National Museum of Denmark', 'Museum of Danish history and world cultures.', 'Ny Vestergade 10, Copenhagen', 55.6680, 12.5680, 'from DKK 130')],
    food: [restaurant('TorvehallerneKBH', 'Covered market with food stalls, cafés and local produce.', 'Frederiksborggade 21, Copenhagen', 55.6860, 12.5710, 'DKK 80–180'), restaurant('Restaurant Schønnemann', 'Traditional Danish lunch restaurant serving smørrebrød.', 'Hauser Plads 16, Copenhagen', 55.6830, 12.5720, 'DKK 150–300'), restaurant('Lille Bakery', 'Bakery and café in Refshaleøen known for bread and pastries.', 'Refshalevej 213A, Copenhagen', 55.6850, 12.6120, 'DKK 50–120')],
    walks: [walk('Nyhavn waterfront', 'Walk along the historic harbor canal and colorful townhouses.', 'Nyhavn, Copenhagen', 55.6790, 12.5850), walk('King’s Garden', 'Public garden beside Rosenborg Castle.', 'King’s Garden, Copenhagen', 55.6810, 12.5780)],
  },
  {
    country: 'Croatia', city: 'Zagreb', center: [45.8150, 15.9819],
    areas: [{ name: 'Donji Grad', lat: 45.8150, lng: 15.9810 }, { name: 'Gornji Grad', lat: 45.8180, lng: 15.9730 }, { name: 'Kaptol', lat: 45.8200, lng: 15.9780 }, { name: 'Maksimir', lat: 45.8160, lng: 16.0000 }],
    sights: [sight('Museum of Broken Relationships', 'Museum exploring relationships through personal objects and stories.', 'Ćirilometodska 2, Zagreb', 45.8190, 15.9700, 'from €7'), sight('Mimara Museum', 'Art museum in a historic 19th-century building.', 'Rooseveltov trg 5, Zagreb', 45.8060, 15.9700, 'from €5'), sight('Zagreb Cathedral', 'Gothic cathedral and landmark in the Kaptol district.', 'Kaptol 31, Zagreb', 45.8200, 15.9780, 'Free')],
    food: [restaurant('La Štruk', 'Small restaurant dedicated to traditional Croatian štrukli.', 'Skalinska 5, Zagreb', 45.8180, 15.9730, '€10–20'), restaurant('Dolac Market', 'Central market with produce, food stalls and local specialties.', 'Dolac, Zagreb', 45.8170, 15.9750, '€5–15'), restaurant('Kava Tava', 'Café serving coffee, breakfast and brunch.', 'Frankopanska 2, Zagreb', 45.8120, 15.9700, '€8–18')],
    walks: [walk('Strossmayer Promenade', 'Hilltop promenade with views over Zagreb’s lower town.', 'Strossmayerovo šetalište, Zagreb', 45.8200, 15.9690), walk('Zrinjevac Park', 'Tree-lined central park in Zagreb’s Green Horseshoe.', 'Zrinjevac, Zagreb', 45.8120, 15.9800)],
  },
  {
    country: 'Ireland', city: 'Dublin', center: [53.3498, -6.2603],
    areas: [{ name: 'Temple Bar', lat: 53.3450, lng: -6.2630 }, { name: 'Georgian Quarter', lat: 53.3400, lng: -6.2540 }, { name: 'Smithfield', lat: 53.3490, lng: -6.2760 }, { name: 'Rathmines', lat: 53.3250, lng: -6.2650 }],
    sights: [sight('Book of Kells Experience', 'Trinity College exhibition featuring the illuminated Book of Kells.', 'College Green, Dublin', 53.3438, -6.2546, 'from €19'), sight('National Museum of Ireland – Archaeology', 'Museum of Irish archaeology and historic artifacts.', 'Kildare Street, Dublin', 53.3400, -6.2550, 'Free'), sight('Dublin Castle', 'Historic castle complex and government buildings in central Dublin.', 'Dame Street, Dublin', 53.3430, -6.2670, 'from €8')],
    food: [restaurant('The Temple Bar Pub', 'Long-established pub in the Temple Bar district.', '47–48 Temple Bar, Dublin', 53.3450, -6.2630, '€15–30'), restaurant('The Winding Stair', 'Restaurant and bookshop overlooking the River Liffey.', '40 Lower Ormond Quay, Dublin', 53.3490, -6.2660, '€25–45'), restaurant('Bewley’s Grafton Street', 'Historic café serving coffee, breakfast and baked goods.', '78–79 Grafton Street, Dublin', 53.3370, -6.2590, '€10–25')],
    walks: [walk('St Stephen’s Green', 'Landscaped Victorian park in central Dublin.', 'St Stephen’s Green, Dublin', 53.3370, -6.2600), walk('Grand Canal Dock', 'Walk along the dock and canal-side paths.', 'Grand Canal Dock, Dublin', 53.3370, -6.2380)],
  },
]

const initialAnswers: Answers = {
  destination: '', startDate: '', endDate: '', people: 2,
  departureTime: '9:00 AM', returnTime: '7:00 PM', food: [], activities: [],
  age: '', budget: '', transport: [],
}
const activityChoices = ['Sightseeing', 'Culture & Museums', 'Local Experiences', 'Nature & Outdoors', 'Shopping', 'Entertainment', 'Wellness & Relaxation', 'Nightlife']
const foodChoices = ['Coffee & Breakfast', 'Street Food', 'Fast Food', 'Traditional Cuisine', 'International Cuisine', 'Vegetarian', 'Vegan', 'Seafood', 'Fine Dining', 'Desserts & Sweets']
const transportChoices = ['Walking', 'Scooter/Bicycle', 'Public Transportation', 'Car Rental/Taxi']
const unavailableCountries = new Set(['Norway', 'Sweden', 'Finland', 'Switzerland', 'Poland', 'Denmark', 'Croatia', 'Ireland'])
const selectableCities = cities.filter((city) => !unavailableCountries.has(city.country))
const hourlyChoices = Array.from({ length: 24 }, (_, hour) => `${hour % 12 || 12}:00 ${hour < 12 ? 'AM' : 'PM'}`)
function Logo({ onClick }: { onClick?: () => void }) {
  return <button className="brand" onClick={onClick} aria-label="Roamly home">
    <span className="brand-mark"><span>R</span><Plane className="logo-plane" size={14} /></span><span>Roamly</span>
  </button>
}

type MapPoint = { name: string; lat: number; lng: number; kind: Kind }
type OverpassElement = {
  type: string
  id: number
  lat?: number
  lon?: number
  center?: { lat: number; lon: number }
  tags?: Record<string, string>
}

const normalizeName = (name: string) => name
  .normalize('NFKD')
  .replace(/\p{Diacritic}/gu, '')
  .toLocaleLowerCase()
  .replace(/[^\p{Letter}\p{Number}]+/gu, ' ')
  .trim()

async function locateRecommendedPlace(name: string, city: City): Promise<{ name: string; lat: number; lng: number; address: string }> {
  const [lat, lng] = city.center
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const query = `[out:json][timeout:20];nwr(around:20000,${lat},${lng})[name~"^(${escapedName})$",i];out center tags;`
  const response = await fetch('https://overpass-api.de/api/interpreter', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
    body: `data=${encodeURIComponent(query)}`,
  })
  if (!response.ok) throw new Error(`Place lookup failed (${response.status})`)
  const result = await response.json() as { elements?: OverpassElement[] }
  if (!Array.isArray(result.elements)) throw new Error('Map service returned an invalid place list.')
  const targetName = normalizeName(name)
  const targetCity = normalizeName(city.city)
  const matches = result.elements.flatMap((element) => {
    const foundName = element.tags?.name?.trim()
    const point = element.center ?? (element.lat !== undefined && element.lon !== undefined
      ? { lat: element.lat, lon: element.lon }
      : undefined)
    if (!foundName || normalizeName(foundName) !== targetName || !point ||
      !Number.isFinite(point.lat) || !Number.isFinite(point.lon)) return []
    const mappedCity = element.tags?.['addr:city'] ?? element.tags?.['contact:city']
    if (mappedCity && normalizeName(mappedCity) !== targetCity) return []
    const address = [
      element.tags?.['addr:housenumber'] ?? element.tags?.['contact:housenumber'],
      element.tags?.['addr:street'] ?? element.tags?.['contact:street'],
      element.tags?.['addr:suburb'],
      mappedCity ?? city.city,
      element.tags?.['addr:country'] ?? city.country,
    ].filter(Boolean).join(', ')
    return [{ name: foundName, lat: point.lat, lng: point.lon, address: address || `${city.city}, ${city.country}` }]
  })
  const match = matches.sort((left, right) =>
    Math.hypot(left.lat - lat, left.lng - lng) - Math.hypot(right.lat - lat, right.lng - lng),
  )[0]
  if (!match) throw new Error(`No exact mapped location for “${name}” was found in ${city.city}.`)
  return match
}

async function loadOpenStreetMapPlaces(city: City, signal: AbortSignal): Promise<Pick<City, 'sights' | 'food' | 'walks'>> {
  const [lat, lng] = city.center
  const choices = recommendedChoices[city.city] ?? { food: [], sights: [] }
  const recommendedNames = [...choices.food, ...choices.sights]
  const exactNames = [...new Set(recommendedNames.map((choice) => choice.name))]
    .map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|')
  const query = `[out:json][timeout:25];
nwr(around:8000,${lat},${lng})[name][amenity~"^(restaurant|cafe|fast_food|food_court)$"];out center tags 80;
nwr(around:8000,${lat},${lng})[name][tourism~"^(museum|gallery|attraction)$"];out center tags 80;
nwr(around:8000,${lat},${lng})[name][historic~"^(castle|monument|memorial|archaeological_site|ruins)$"];out center tags 80;
nwr(around:8000,${lat},${lng})[name][leisure~"^(park|garden|nature_reserve)$"];out center tags 60;
${exactNames ? `nwr(around:20000,${lat},${lng})[name~"^(${exactNames})$",i];out center tags;` : ''}`
  const response = await fetch('https://overpass-api.de/api/interpreter', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
    },
    body: `data=${encodeURIComponent(query)}`,
    signal,
  })
  if (!response.ok) throw new Error(`OpenStreetMap query failed (${response.status})`)
  const result = await response.json() as { elements?: OverpassElement[] }
  if (!Array.isArray(result.elements)) throw new Error('OpenStreetMap returned an invalid place list')
  const sights: Place[] = []
  const restaurants: Place[] = []
  const parks: Place[] = []
  const recommendedByName = new Map(
    recommendedNames.map((choice) => [normalizeName(choice.name), choice]),
  )
  const formatAddress = (tags: Record<string, string>) => [
    tags['addr:housenumber'], tags['addr:street'], tags['addr:suburb'],
    tags['addr:city'] ?? city.city, tags['addr:country'],
  ].filter(Boolean).join(', ') || `${city.city}, ${city.country}`
  for (const element of result.elements) {
    const name = element.tags?.name?.trim()
    const point = element.center ?? (element.lat !== undefined && element.lon !== undefined
      ? { lat: element.lat, lon: element.lon }
      : undefined)
    if (!name || !point || !Number.isFinite(point.lat) || !Number.isFinite(point.lon)) continue
    const recommended = recommendedByName.get(normalizeName(name))
    const place = {
      name,
      description: `${name} is listed in OpenStreetMap. Description and live venue details are unavailable.`,
      address: formatAddress(element.tags ?? {}),
      lat: point.lat,
      lng: point.lon,
      price: 'Price unknown (estimate unavailable)',
      ...(recommended ? { category: recommended.category } : {}),
    }
    if (choices.food.some((choice) => normalizeName(choice.name) === normalizeName(name)) || element.tags?.amenity) {
      restaurants.push({ ...place, kind: 'Restaurant' })
    } else if (recommended?.category === 'Nature & Outdoors' || element.tags?.leisure) {
      parks.push({ ...place, kind: 'Walk' })
    } else {
      sights.push({ ...place, kind: 'Sight' })
    }
  }
  const unique = (items: Place[]) => [...new Map(items.map((item) => [normalizeName(item.name), item])).values()]
  return {
    food: unique([...restaurants, ...city.food]),
    sights: unique([...sights, ...city.sights]),
    walks: unique([...parks, ...city.walks]),
  }
}

function TripMap({ points, center }: { points: MapPoint[]; center: [number, number] }) {
  const mapElement = useRef<HTMLDivElement>(null)
  const [mapError, setMapError] = useState('')
  useEffect(() => {
    if (!mapElement.current) return
    let map: L.Map | undefined
    let basemap: L.Layer | undefined
    let usingRasterFallback = false
    let cancelled = false
    const showRasterFallback = () => {
      if (cancelled || !map || usingRasterFallback) return
      usingRasterFallback = true
      if (basemap) map.removeLayer(basemap)
      map.attributionControl.removeAttribution(
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, ' +
        '&copy; <a href="https://github.com/giggls/openstreetmap-carto-de">OpenStreetMap Carto German</a>',
      )
      const raster = L.tileLayer('https://tile.openstreetmap.de/{z}/{x}/{y}.png', {
        maxZoom: 18,
        referrerPolicy: 'strict-origin-when-cross-origin',
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, ' +
          '&copy; <a href="https://github.com/giggls/openstreetmap-carto-de">OpenStreetMap Carto German</a>',
      }).addTo(map)
      raster.on('tileerror', () => {
        if (!cancelled) setMapError('Map tiles could not be loaded. Please check your connection and try again.')
      })
      setMapError('The vector map is unavailable; showing a compatible raster map instead.')
    }
    const initializeMap = async () => {
      if (!mapElement.current) return
      const activeMap = L.map(mapElement.current, { scrollWheelZoom: false }).setView(center, 13)
      map = activeMap
      activeMap.attributionControl.setPrefix(false)
      activeMap.attributionControl.addAttribution(
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, ' +
        '&copy; <a href="https://www.openmaptiles.org/">OpenMapTiles</a>',
      )
      const markers = points.map((point) => {
        const popup = document.createElement('div')
        const name = document.createElement('strong')
        name.textContent = point.name
        popup.append(name, document.createElement('br'), document.createTextNode(point.kind))
        return L.marker([point.lat, point.lng]).addTo(activeMap).bindPopup(popup)
      })
      if (markers.length > 1) activeMap.fitBounds(L.featureGroup(markers).getBounds().pad(0.14), { maxZoom: 14 })
      else if (markers.length === 1) activeMap.setView([points[0].lat, points[0].lng], 14)

      const [maplibre, plugin, worker] = await Promise.all([
        import('maplibre-gl'),
        import('@maplibre/maplibre-gl-leaflet'),
        import('maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'),
      ])
      if (cancelled || !mapElement.current) return
      await import('maplibre-gl/dist/maplibre-gl.css')
      if (cancelled || !mapElement.current) return
      maplibre.setWorkerUrl(worker.default)
      const vectorBasemap = plugin.maplibreGL({
        style: 'https://tiles.openfreemap.org/styles/liberty',
        attributionControl: false,
      })
      basemap = vectorBasemap
      vectorBasemap.addTo(activeMap)
      const maplibreMap = vectorBasemap.getMaplibreMap()
      maplibreMap.on('load', () => {
        if (!cancelled && !usingRasterFallback) setMapError('')
      })
      maplibreMap.on('error', showRasterFallback)
    }
    void initializeMap().catch((error: unknown) => {
      if (map) showRasterFallback()
      else if (!cancelled) setMapError(error instanceof Error ? error.message : 'The map could not be loaded.')
    })
    return () => { cancelled = true; map?.remove() }
  }, [center, points])
  return <div className="map-canvas" ref={mapElement} aria-label="Map showing every itinerary place">
    {mapError && <p className="map-error" role="status">{mapError}</p>}
  </div>
}

function App() {
  const [home, setHome] = useState(true)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState(initialAnswers)
  const [submitted, setSubmitted] = useState(false)
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null)
  const [activeDay, setActiveDay] = useState(0)
  const [swaps, setSwaps] = useState<Record<string, Place>>({})
  const [resolvingChoice, setResolvingChoice] = useState<string | null>(null)
  const [recommendationErrors, setRecommendationErrors] = useState<Record<string, string>>({})
  const [catalog, setCatalog] = useState<City | null>(null)
  const [catalogLoading, setCatalogLoading] = useState(false)
  const [catalogError, setCatalogError] = useState(false)
  const city = cities.find((item) => item.city === answers.destination)
  const tripCity = catalog?.city === city?.city ? catalog : city
  const tripDays = useMemo(() => {
    if (!answers.startDate || !answers.endDate) return 1
    const difference = Math.round((new Date(`${answers.endDate}T12:00:00`).getTime() - new Date(`${answers.startDate}T12:00:00`).getTime()) / 86400000) + 1
    return Math.max(1, Math.min(difference, 14))
  }, [answers.startDate, answers.endDate])
  const update = <K extends keyof Answers>(key: K, value: Answers[K]) => setAnswers((current) => ({ ...current, [key]: value }))
  const toggle = (key: 'food' | 'activities' | 'transport', value: string) =>
    setAnswers((current) => ({ ...current, [key]: current[key].includes(value) ? current[key].filter((item) => item !== value) : [...current[key], value] }))
  const questionKeys = ['destination', 'dates', 'people', 'times', 'food', 'activities', 'age', 'budget', 'transport'] as const
  const questionTitles = [
    'Where would you like to travel?', 'When are you travelling?',
    'How many people are going on the trip?', 'What time would you like to head out and return each day?',
    'What kind of food do you enjoy?', 'Which activities interest you most?', 'What is your age group?',
    'What is your budget per person?', 'How would you prefer to get around?',
  ]
  const questionHelpers = [
    'Choose a country and its capital city.', 'Pick your arrival and departure dates.',
    'Including you.', 'Set your preferred daily schedule.',
    'Choose as many as you like.', 'Choose as many as you like.', 'Select the closest match.',
    'Your daily budget for food, activities and local transportation, excluding accommodation and travel to the city.',
    'Choose as many as you like.',
  ]
  const activeQuestion = questionKeys[step]
  useEffect(() => {
    if (!submitted || !city) return
    let active = true
    const controller = new AbortController()
    loadOpenStreetMapPlaces(city, controller.signal)
      .then((places) => {
        if (active) setCatalog({ ...city, ...places })
      })
      .catch(() => {
        if (active) setCatalogError(true)
      })
      .finally(() => {
        if (active) setCatalogLoading(false)
      })
    return () => { active = false; controller.abort() }
  }, [submitted, city])

  const canContinue = () => {
    switch (activeQuestion) {
      case 'destination': return Boolean(answers.destination)
      case 'dates': return Boolean(answers.startDate && answers.endDate && answers.endDate >= answers.startDate)
      case 'people': return answers.people > 0
      case 'times': return Boolean(answers.departureTime && answers.returnTime)
      case 'food': return answers.food.length > 0
      case 'activities': return answers.activities.length > 0
      case 'age': return Boolean(answers.age)
      case 'budget': return Boolean(answers.budget)
      case 'transport': return answers.transport.length > 0
    }
  }
  const itinerary = useMemo(() => {
    if (!tripCity) return []
    const usedNames = new Set<string>()
    const reservedNames = new Set(Object.values(swaps).map((place) => normalizeName(place.name)))
    const prioritize = (places: Place[], preferences: string[]) => [...places].sort((left, right) => {
      const leftRank = preferences.indexOf(left.category ?? '')
      const rightRank = preferences.indexOf(right.category ?? '')
      return (leftRank < 0 ? preferences.length : leftRank) - (rightRank < 0 ? preferences.length : rightRank)
    })
    const foodPlaces = prioritize(tripCity.food, answers.food)
    const sightPlaces = prioritize(tripCity.sights, answers.activities)
    const walkPlaces = prioritize(tripCity.walks, answers.activities)
    return Array.from({ length: tripDays }, (_, dayIndex) => {
      const use = (id: string, pool: Place[]) => {
        const selected = swaps[id]
        if (selected) {
          const normalized = normalizeName(selected.name)
          if (!usedNames.has(normalized)) {
            usedNames.add(normalized)
            return selected
          }
        }
        const available = pool.find((place) => {
          const normalized = normalizeName(place.name)
          return !usedNames.has(normalized) && !reservedNames.has(normalized)
        })
        if (available) usedNames.add(normalizeName(available.name))
        return available
      }
      const prefix = `day-${dayIndex}`
      const dayItems = [
        { id: `${prefix}-breakfast`, time: 'Breakfast / coffee', pool: foodPlaces },
        { id: `${prefix}-sight-am`, time: 'Morning · Sightseeing', pool: sightPlaces },
        { id: `${prefix}-lunch`, time: 'Lunch', pool: foodPlaces },
        { id: `${prefix}-sight-pm`, time: 'Afternoon · Culture', pool: sightPlaces },
        { id: `${prefix}-walk`, time: 'Late afternoon · Walk', pool: walkPlaces },
        { id: `${prefix}-dinner`, time: 'Dinner', pool: foodPlaces },
      ]
      return dayItems.map((item) => ({ id: item.id, time: item.time, place: use(item.id, item.pool) }))
        .filter((item): item is typeof item & { place: Place } => item.place !== undefined)
    })
  }, [tripCity, tripDays, swaps, answers.food, answers.activities])
  const mapPoints = useMemo(() => {
    if (!tripCity) return []
    const points: MapPoint[] = itinerary.flat().map(({ place }) => ({ name: place.name, lat: place.lat, lng: place.lng, kind: place.kind }))
    return [...new Map(points.map((point) => [`${point.name}-${point.lat}-${point.lng}`, point])).values()]
  }, [tripCity, itinerary])
  const formatDate = (value: string) => value ? new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(`${value}T12:00:00`)) : ''
  const begin = () => { setHome(false); setSubmitted(false); setStep(0) }
  const finishPlanning = () => {
    setCatalog(city ?? null)
    setCatalogLoading(Boolean(city))
    setCatalogError(false)
    setSubmitted(true)
  }
  const addRecommendedChoice = async (
    slotId: string,
    choice: { category: string; name: string },
    kind: 'Restaurant' | 'Sight' | 'Walk',
    errorKey = slotId,
  ) => {
    if (!city) return
    const key = `${slotId}:${normalizeName(choice.name)}`
    setResolvingChoice(key)
    setRecommendationErrors((current) => ({ ...current, [errorKey]: '' }))
    try {
      const location = await locateRecommendedPlace(choice.name, city)
      const alreadyScheduled = itinerary.flat().some((scheduled) =>
        scheduled.id !== slotId && normalizeName(scheduled.place.name) === normalizeName(choice.name),
      )
      if (alreadyScheduled) {
        setRecommendationErrors((current) => ({ ...current, [errorKey]: 'That place is already scheduled elsewhere in your trip.' }))
        return
      }
      const place: Place = {
        name: location.name,
        category: choice.category,
        kind,
        description: `${location.name} is listed in OpenStreetMap. Description and live venue details are unavailable.`,
        address: location.address,
        lat: location.lat,
        lng: location.lng,
        price: 'Price unknown (estimate unavailable)',
      }
      setSwaps((current) => ({ ...current, [slotId]: place }))
    } catch (error) {
      setRecommendationErrors((current) => ({
        ...current,
        [errorKey]: error instanceof Error ? error.message : 'Could not verify this place. Please try again.',
      }))
    } finally {
      setResolvingChoice(null)
    }
  }
  const goHome = () => { setHome(true); setSubmitted(false); setStep(0); setAnswers(initialAnswers); setSwaps({}); setCatalog(null); setCatalogLoading(false); setCatalogError(false) }

  if (home) return <main className="home-shell">
    <header className="home-header"><Logo onClick={goHome} /><nav><a href="#inspiration">Explore</a><a href="#how-it-works">How it works</a></nav>
      <button className="organise-button" onClick={begin}>Organise your trip <ArrowRight size={17} /></button></header>
    <section className="home-hero">
      <div className="hero-copy"><span className="hero-kicker"><span /> YOUR NEXT STORY STARTS HERE</span><h1>Go somewhere.<br /><em>Feel everything.</em></h1>
        <p>Thoughtful trip plans, shaped around you. Find your places, your pace, your kind of adventure.</p>
        <button className="hero-cta" onClick={begin}>Organise your trip <ArrowRight size={18} /></button>
        <div className="hero-note">✦ &nbsp; Made for the way you travel</div></div>
      <div className="hero-visual">
        <img src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=85" alt="Paris rooftops and the Eiffel Tower" />
        <div className="hero-photo-caption"><span className="caption-pin"><MapPin size={15} /></span><span><strong>Paris, France</strong><small>Little moments. Big memories.</small></span></div>
        <span className="hero-sticker">FIND YOUR<br />OWN WAY <Plane size={19} /></span>
        <div className="hero-side-photo"><img src="https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=500&q=80" alt="Venice canal" /></div>
      </div>
    </section>
    <section id="inspiration" className="inspiration"><div className="section-heading"><div><p className="eyebrow">A little inspiration</p><h2>Somewhere is calling</h2></div><p>Places to dream about, plans to make your own.</p></div>
      <div className="destination-cards">      {[
        { place: 'Paris', country: 'France', photo: 'photo-1502602898657-3e91760cbb34' },
        { place: 'Rome', country: 'Italy', photo: 'photo-1552832230-c0197dd311b5' },
        { place: 'London', country: 'England', photo: 'photo-1513635269975-59663e0ac1ad' },
        { place: 'Athens', country: 'Greece', photo: 'photo-1603565816030-6b389eeb23cb' },
      ].map((item) => <article className="destination-card" key={item.place}>
        <img src={`https://images.unsplash.com/${item.photo}?auto=format&fit=crop&w=700&q=80`} alt={`${item.place}, ${item.country}`} loading="lazy" />
        <div><span>{item.country}</span><h3>{item.place}</h3></div><button aria-label={`Plan a trip to ${item.place}`} onClick={() => { const match = cities.find((entry) => entry.country === item.country); if (match) update('destination', match.city); begin() }}><ArrowRight size={18} /></button>
      </article>)}</div>
    </section>
    <footer id="how-it-works"><Logo onClick={goHome} /><span>Your trip, your way. Built with care by Roamly.</span></footer>
  </main>

  if (submitted) {
    if (!city) return <main className="unknown-state"><h2>Destination unavailable</h2><button onClick={begin}>Edit trip</button></main>
    const dayItems = itinerary[activeDay] ?? []
    return <main className="results-shell">
      <aside className="results-sidebar"><Logo onClick={goHome} /><div className="trip-heading"><p className="eyebrow">Your itinerary</p><h1>{city.city}</h1>
        <div className="trip-meta"><span><CalendarDays size={14} /> {formatDate(answers.startDate)} – {formatDate(answers.endDate)}</span><span><Users size={14} /> {answers.people} travellers</span></div></div>
        <div className="day-list">{itinerary.map((_, index) => <button key={index} className={activeDay === index ? 'day-button active' : 'day-button'} onClick={() => setActiveDay(index)}><span>Day {index + 1}</span><small>{index === 0 ? formatDate(answers.startDate) : `Day ${index + 1}`}</small></button>)}</div>
        <button className="edit-button" onClick={begin}>Edit trip details</button><button className="home-link" onClick={goHome}>← Back to Roamly</button>
      </aside>
      <section className="itinerary"><div className="itinerary-header"><div><p className="eyebrow">A day made for you</p><h2>Day {activeDay + 1} in {city.city}</h2></div><div className="schedule-chip"><Clock3 size={16} /> {answers.departureTime} – {answers.returnTime}</div></div>
        <p className="budget-note"><WalletCards size={16} /> {answers.budget} USD per person / day · Covers meals, activities and local transport. Local prices shown are estimates.</p>
        {catalogLoading && <p className="catalog-status">Finding more real places from OpenStreetMap…</p>}
        {catalogError && <p className="catalog-status warning">Live place search is unavailable. Showing the curated places we have; remaining itinerary slots stay empty rather than repeating venues.</p>}
        {!catalogLoading && !catalogError && itinerary.flat().length < tripDays * 6 && <p className="catalog-status">There are not enough distinct verified places in the current catalog to fill every slot. No venue is repeated.</p>}
        {recommendedChoices[city.city] && <details className="recommendation-browser">
          <summary>Browse all pasted restaurant and activity ideas for {city.city}</summary>
          <p className="recommendation-intro">Choose a suggestion to verify its mapped location and swap it into today’s plan. Unverified places won’t be added.</p>
          {recommendationErrors.browse && <p className="recommendation-error" role="alert">{recommendationErrors.browse}</p>}
          <div className="recommendation-columns">
            {([
              { title: 'Food & Dining', choices: recommendedChoices[city.city].food, kind: 'Restaurant' as const },
              { title: 'Activities & Attractions', choices: recommendedChoices[city.city].sights, kind: undefined },
            ]).map((section) => {
              const groups = new Map<string, typeof section.choices>()
              for (const choice of section.choices) groups.set(choice.category, [...(groups.get(choice.category) ?? []), choice])
              return <section className="recommendation-section" key={section.title}>
                <h3>{section.title}</h3>
                {[...groups].map(([category, choices]) => <div className="recommendation-group" key={category}>
                  <h4>{category}</h4>
                  <div>{choices.map((choice) => {
                    const kind = section.kind ?? (choice.category === 'Nature & Outdoors' ? 'Walk' : 'Sight')
                    const alreadyPlanned = itinerary.flat().some((scheduled) => normalizeName(scheduled.place.name) === normalizeName(choice.name))
                    const target = dayItems.find((scheduled) => scheduled.place.kind === kind)
                    const requestKey = target ? `${target.id}:${normalizeName(choice.name)}` : ''
                    return <button
                      key={choice.name}
                      disabled={alreadyPlanned || !target || resolvingChoice !== null}
                      onClick={() => target && addRecommendedChoice(target.id, choice, kind, 'browse')}
                    >
                      {resolvingChoice === requestKey ? 'Checking… ' : alreadyPlanned ? 'In your trip · ' : 'Verify & swap · '}{choice.name}
                    </button>
                  })}</div>
                </div>)}
              </section>
            })}
          </div>
        </details>}
        <div className="timeline">{dayItems.map((item, index) => {
          const pools = item.place.kind === 'Sight'
            ? tripCity?.sights ?? []
            : item.place.kind === 'Walk' ? tripCity?.walks ?? [] : tripCity?.food ?? []
          const preferences = item.place.kind === 'Restaurant' ? answers.food : answers.activities
          const options = [...pools].sort((left, right) => {
            const leftRank = preferences.indexOf(left.category ?? '')
            const rightRank = preferences.indexOf(right.category ?? '')
            return (leftRank < 0 ? preferences.length : leftRank) - (rightRank < 0 ? preferences.length : rightRank)
          })
          const usedElsewhere = new Set(itinerary.flat().filter((scheduled) => scheduled.id !== item.id).map((scheduled) => normalizeName(scheduled.place.name)))
          const swappable = options.filter((option) =>
            normalizeName(option.name) !== normalizeName(item.place.name) &&
            !usedElsewhere.has(normalizeName(option.name)),
          )
          const optionGroups = new Map<string, Place[]>()
          for (const option of swappable) {
            const category = option.category ?? 'Other verified places'
            optionGroups.set(category, [...(optionGroups.get(category) ?? []), option])
          }
          const recommended = recommendedChoices[city.city]
          const suggestedChoices = item.place.kind === 'Restaurant'
            ? recommended?.food ?? []
            : item.place.kind === 'Walk'
              ? (recommended?.sights ?? []).filter((choice) => choice.category === 'Nature & Outdoors')
              : (recommended?.sights ?? []).filter((choice) => choice.category !== 'Nature & Outdoors')
          const knownNames = new Set(options.map((option) => normalizeName(option.name)))
          const recommendationGroups = new Map<string, typeof suggestedChoices>()
          for (const choice of suggestedChoices) {
            if (knownNames.has(normalizeName(choice.name)) || usedElsewhere.has(normalizeName(choice.name))) continue
            recommendationGroups.set(choice.category, [...(recommendationGroups.get(choice.category) ?? []), choice])
          }
          return <article className="place-card" key={item.id}><div className="place-number">{index + 1}</div>
            <div className={`place-image ${item.place.kind === 'Restaurant' ? 'restaurant-image' : item.place.kind === 'Walk' ? 'walk-image' : 'activity-image'}`}>
              {item.place.kind === 'Restaurant' ? <UtensilsCrossed size={22} /> : item.place.kind === 'Walk' ? <Footprints size={22} /> : <MapPin size={22} />}
            </div><div className="place-content">
              <p className="place-kind">{item.place.category ?? item.time}</p>
              {item.place.category && <p className="place-time">{item.time}</p>}
              <button className="place-title" onClick={() => setSelectedPlace(item.place)}>{item.place.name}</button>
              <p className="place-address">{item.place.address}</p><span className="price">{item.place.price}</span>
            </div>
            <div className="swap-menu"><span>Swap for</span>{[...optionGroups].map(([category, group]) =>
              <section className="swap-category" key={category}><h4>{category}</h4>{group.map((option) =>
                <button key={option.name} onClick={() => setSwaps((current) => {
                  const isUsed = itinerary.flat().some((scheduled) => scheduled.id !== item.id && normalizeName(scheduled.place.name) === normalizeName(option.name))
                  return isUsed ? current : { ...current, [item.id]: option }
                })}>{option.name}</button>)}</section>)}
              {recommendationGroups.size > 0 && <p className="recommendation-help">From your pasted ideas · verify the mapped place before swapping</p>}
              {[...recommendationGroups].map(([category, group]) =>
                <section className="swap-category recommendation-category" key={`recommended-${category}`}><h4>{category} · ideas</h4>{group.map((choice) => {
                  const key = `${item.id}:${normalizeName(choice.name)}`
                  const choiceKind = item.place.kind === 'Restaurant' ? 'Restaurant' : choice.category === 'Nature & Outdoors' ? 'Walk' : 'Sight'
                  return <button key={choice.name} disabled={resolvingChoice !== null} onClick={() => addRecommendedChoice(item.id, choice, choiceKind)}>
                    {resolvingChoice === key ? 'Checking map… ' : ''}{choice.name}
                  </button>
                })}</section>)}
              {recommendationErrors[item.id] && <p className="recommendation-error" role="alert">{recommendationErrors[item.id]}</p>}
            </div>
          </article>
        })}</div>
        <p className="verification-note">Venue details and prices are indicative, not live availability. Map pins are approximate. Confirm exact addresses, opening hours and prices with each venue before you go.</p>
      </section>
      <aside className="map-panel"><div className="map-top"><div><p className="eyebrow">Your places</p><h3>{mapPoints.length} mapped locations</h3></div></div>
        <TripMap points={mapPoints} center={city.center} />
      </aside>
      {selectedPlace && <div className="modal-backdrop" onClick={() => setSelectedPlace(null)}><div className="place-modal" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={() => setSelectedPlace(null)} aria-label="Close"><X size={18} /></button><p className="place-kind">{selectedPlace.category ?? selectedPlace.kind}</p><h2>{selectedPlace.name}</h2><p>{selectedPlace.description}</p>
        <div className="modal-details"><span><MapPin size={15} /> {selectedPlace.address}</span><span><WalletCards size={15} /> {selectedPlace.price}</span></div>
        <a href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(`${selectedPlace.name} ${selectedPlace.address}`)}`} target="_blank" rel="noreferrer" className="directions-button">Open map location</a>
      </div></div>}
    </main>
  }

  return <main className="wizard-shell"><header className="wizard-header"><Logo onClick={goHome} /><button className="close-button" aria-label="Back home" onClick={goHome}><X size={19} /></button></header>
    <section className="question-panel"><div className="progress-area"><div className="progress-copy"><span>Let’s plan your trip</span><span>{step + 1} / {questionKeys.length}</span></div><div className="progress-track"><div style={{ width: `${((step + 1) / questionKeys.length) * 100}%` }} /></div></div>
      <div className="question-content"><p className="eyebrow">Question {step + 1}</p><h1>{questionTitles[step]}</h1><p className="helper">{questionHelpers[step]}</p>
        {activeQuestion === 'destination' && <div className="city-grid">{selectableCities.map((item) => <button key={item.city} className={answers.destination === item.city ? 'city-option selected' : 'city-option'} onClick={() => update('destination', item.city)}><span>{item.country}</span><strong>{item.city}</strong>{answers.destination === item.city && <Check size={17} />}</button>)}</div>}
        {activeQuestion === 'dates' && <div className="date-grid"><label><span>Arrival</span><input type="date" value={answers.startDate} onChange={(event) => update('startDate', event.target.value)} /></label><label><span>Departure</span><input type="date" min={answers.startDate} value={answers.endDate} onChange={(event) => update('endDate', event.target.value)} /></label></div>}
        {activeQuestion === 'people' && <div className="counter-choice"><button onClick={() => update('people', Math.max(1, answers.people - 1))}>−</button><div><strong>{answers.people}</strong><span>{answers.people === 1 ? 'person' : 'people'}</span></div><button onClick={() => update('people', Math.min(12, answers.people + 1))}>+</button></div>}
        {activeQuestion === 'times' && <div className="time-choice-grid">
          {([{ label: 'Head out', key: 'departureTime', values: hourlyChoices }, { label: 'Head back', key: 'returnTime', values: hourlyChoices }] as const).map((group) =>
            <section className="time-choice" key={group.key}><h3>{group.label}</h3><div>{group.values.map((value) =>
              <button key={value} className={answers[group.key] === value ? 'time-option selected' : 'time-option'} onClick={() => update(group.key, value)}>{value}</button>)}</div></section>)}
        </div>}
        {activeQuestion === 'food' && <><p className="choice-examples-note">Ideas from your list appear under matching categories. We check their map locations before adding them to a plan.</p><div className="option-grid">{foodChoices.map((item) => {
          const examples = (recommendedChoices[answers.destination]?.food ?? [])
            .filter((choice) => choice.category === item)
            .map((choice) => choice.name)
          return <button key={item} className={answers.food.includes(item) ? 'option-card selected' : 'option-card'} onClick={() => toggle('food', item)}>
            <span className="option-copy"><span>{item}</span>{examples.length > 0 && <small>From your list: {examples.join(' · ')}</small>}</span>
            {answers.food.includes(item) && <Check size={17} />}
          </button>
        })}</div></>}
        {activeQuestion === 'activities' && <><p className="choice-examples-note">Ideas from your list appear under matching categories. We check their map locations before adding them to a plan.</p><div className="option-grid">{activityChoices.map((item) => {
          const examples = (recommendedChoices[answers.destination]?.sights ?? [])
            .filter((choice) => choice.category === item)
            .map((choice) => choice.name)
          return <button key={item} className={answers.activities.includes(item) ? 'option-card selected' : 'option-card'} onClick={() => toggle('activities', item)}>
            <span className="option-copy"><span>{item}</span>{examples.length > 0 && <small>From your list: {examples.join(' · ')}</small>}</span>
            {answers.activities.includes(item) && <Check size={17} />}
          </button>
        })}</div></>}
        {activeQuestion === 'age' && <div className="option-grid">{['Under 18', '18–24', '25–34', '35–44', '45–54', '55+'].map((item) => <button key={item} className={answers.age === item ? 'option-card selected' : 'option-card'} onClick={() => update('age', item)}><span>{item}</span>{answers.age === item && <Check size={17} />}</button>)}</div>}
        {activeQuestion === 'budget' && <div className="option-grid">{['Under $50', '$50–100', '$100–200', '$200–300', '$300+'].map((item) => <button key={item} className={answers.budget === item ? 'option-card selected' : 'option-card'} onClick={() => update('budget', item)}><span>{item} / day</span>{answers.budget === item && <Check size={17} />}</button>)}</div>}
        {activeQuestion === 'transport' && <div className="option-grid">{transportChoices.map((item) => <button key={item} className={answers.transport.includes(item) ? 'option-card selected' : 'option-card'} onClick={() => toggle('transport', item)}><span>{item}</span>{answers.transport.includes(item) && <Check size={17} />}</button>)}</div>}
      </div>
      <div className="wizard-footer"><button className="back-button" disabled={step === 0} onClick={() => setStep(step - 1)}><ArrowLeft size={18} /> Back</button>
        <button className="continue-button" disabled={!canContinue()} onClick={() => step === questionKeys.length - 1 ? finishPlanning() : setStep(step + 1)}>{step === questionKeys.length - 1 ? 'Create my itinerary' : 'Continue'} <ArrowRight size={18} /></button></div>
    </section>
  </main>
}

export default App
