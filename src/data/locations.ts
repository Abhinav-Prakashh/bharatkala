export type Region = 'North' | 'South' | 'East' | 'West';

export type HistoricalPeriod =
  | 'Ancient'
  | 'Classical'
  | 'Medieval'
  | 'Colonial'
  | 'Modern & Contemporary';

export interface ArtLocation {
  id: string;
  name: string;
  state: string;
  region: Region;
  period: HistoricalPeriod;
  artStyle: string;
  coordinates: [number, number];
  image: string;
  gallery: string[];
  overview: string;
  significance: string;
  artists: string[];
  notableArtworks: string[];
}

export const artLocations: ArtLocation[] = [
  {
    id: 'ajanta-ellora',
    name: 'Ajanta & Ellora Caves',
    state: 'Maharashtra',
    region: 'West',
    period: 'Classical',
    coordinates: [19.965, 75.1797],
    artStyle: 'Rock-Cut Cave Architecture & Murals',
    image: 'https://i.pinimg.com/736x/20/e9/e5/20e9e5115a8ed1fed84542f4923d393e.jpg',
    gallery: ['https://i.pinimg.com/736x/20/e9/e5/20e9e5115a8ed1fed84542f4923d393e.jpg'],
    overview:
      'Ajanta and Ellora are twin UNESCO cave complexes in Maharashtra, together representing one of India\'s greatest rock-cut art traditions. Ajanta\'s 29 caves (2nd century BCE to 5th century CE) are celebrated for Buddhist mural painting, while Ellora\'s 34 caves (6th to 10th centuries CE) showcase monumental Buddhist, Hindu, and Jain architecture.',
    significance:
      'Ajanta and Ellora trace the evolution of Indian cave art from narrative murals to large-scale monolithic temples. They preserve extraordinary craftsmanship, patronage history, and religious pluralism, and remain essential landmarks of global heritage.',
    artists: [
      'Vakataka court artisans',
      'Monastic painter-monks',
      'Krishna I (Rashtrakuta patron)',
      'Kalachuri dynasty sculptors',
    ],
    notableArtworks: [
      'The Bodhisattva Padmapani (Ajanta, Cave 1)',
      'The Dying Princess (Ajanta, Cave 16)',
      'Kailasa Temple (Cave 16)',
      'Ravana shaking Mount Kailash (Cave 16)',
      'Buddhist vihara ceilings (Ellora, Cave 10)',
    ],
  },
  {
    id: 'khajuraho',
    name: 'Khajuraho',
    state: 'Madhya Pradesh',
    region: 'West',
    period: 'Medieval',
    coordinates: [24.8318, 79.9199],
    artStyle: 'Nagara Temple Sculpture',
    image: 'https://images.pexels.com/photos/34745902/pexels-photo-34745902.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://i.pinimg.com/1200x/a4/3c/6d/a43c6d732a8c73caa24c0da3fb639146.jpg'],
    overview:
      'Built between 950 and 1050 CE by the Chandela dynasty, the Khajuraho Group of Monuments originally comprised 85 Hindu and Jain temples, of which 25 survive. The temples are renowned for their Nagara-style architecture and intricate sculptural bands depicting secular life, courtship, and spiritual pursuits.',
    significance:
      'Khajuraho\'s sculptures form a vast encyclopedia of medieval Indian life — from music and dance to warfare and meditation — celebrating the full spectrum of human experience. The temples are a UNESCO World Heritage Site and a masterpiece of tantric-influenced temple art.',
    artists: ['Chandela dynasty sculptors', 'Chandel Rajput patrons'],
    notableArtworks: [
      'Lakshmana Temple',
      'Kandariya Mahadeva Temple',
      'Mithuna couples sculptural panels',
      'Surasundaris (celestial nymphs)',
    ],
  },
  {
    id: 'amer-fort',
    name: 'Amer Fort',
    state: 'Rajasthan',
    region: 'North',
    period: 'Medieval',
    coordinates: [26.9855, 75.8513],
    artStyle: 'Rajput Fort Architecture & Fresco Art',
    image: 'https://i.pinimg.com/736x/8a/22/0b/8a220b63c3d4e8cf9af9b80c9b9f5f44.jpg',
    gallery: ['https://i.pinimg.com/736x/8a/22/0b/8a220b63c3d4e8cf9af9b80c9b9f5f44.jpg'],
    overview:
      'Amer Fort rises above Jaipur as a Rajput palace-fort complex known for its courtyards, mirror work, painted chambers, and defensive grandeur.',
    significance:
      'It is one of the defining monuments of Rajput architecture and courtly decorative art in Rajasthan.',
    artists: ['Kachwaha Rajput patrons', 'Amber court artisans'],
    notableArtworks: [
      'Sheesh Mahal',
      'Diwan-e-Aam',
      'Ganesh Pol',
      'Painted palace chambers',
    ],
  },
  {
    id: 'shantiniketan',
    name: 'Shantiniketan',
    state: 'West Bengal',
    region: 'East',
    period: 'Modern & Contemporary',
    coordinates: [23.685, 87.684],
    artStyle: 'Bengal School of Art',
    image: 'https://i.pinimg.com/736x/a8/85/33/a88533ea3a6202e57e7a00d14183c010.jpg',
    gallery: ['https://i.pinimg.com/736x/a8/85/33/a88533ea3a6202e57e7a00d14183c010.jpg'],
    overview:
      'Established by Rabindranath Tagore in 1901 as an experimental school, Shantiniketan grew into Visva-Bharati University — a residential school and center for the arts rooted in nature and Indian traditions. It became the cradle of the Bengal School, a movement that consciously rejected colonial academic art in favor of a revived Indian aesthetic.',
    significance:
      'Shantiniketan redefined modern Indian art by blending indigenous techniques with pan-Asian and modernist ideas. Its open-air classes under the trees and emphasis on murals, alpana, and craft shaped generations of artists. UNESCO World Heritage Site since 2023.',
    artists: ['Rabindranath Tagore', 'Nandalal Bose', 'Abanindranath Tagore', 'Benode Behari Mukherjee', 'Ramkinkar Baij'],
    notableArtworks: [
      'Bharat Mata by Abanindranath Tagore',
      'Sujata by Nandalal Bose',
      'Santhal Family by Ramkinkar Baij',
      'Tagore\'s murals at Hindi Bhavana',
    ],
  },
  {
    id: 'somnathpur-temple',
    name: 'Chennakesava Temple, Somnathpur',
    state: 'Karnataka',
    region: 'South',
    period: 'Medieval',
    coordinates: [12.3017, 76.9002],
    artStyle: 'Hoysala Temple Sculpture',
    image: 'https://i.pinimg.com/1200x/1b/eb/68/1beb68173ec3f5066ef3987c254bd43a.jpg',
    gallery: ['https://i.pinimg.com/1200x/1b/eb/68/1beb68173ec3f5066ef3987c254bd43a.jpg'],
    overview:
      'The Chennakesava Temple at Somnathpur is a finely carved Hoysala monument near Mysore, famed for its star-shaped plan and intricate soapstone sculpture.',
    significance:
      'It is one of the finest surviving expressions of Hoysala stone carving and temple iconography in southern India.',
    artists: ['Hoysala temple artisans', 'Narasimha III (patron)'],
    notableArtworks: [
      'Star-shaped sanctum plan',
      'Narrative friezes',
      'Madanikas and deity panels',
      'Lathe-turned pillars',
    ],
  },
  {
    id: 'thanjavur',
    name: 'Thanjavur',
    state: 'Tamil Nadu',
    region: 'South',
    period: 'Medieval',
    coordinates: [10.787, 79.1379],
    artStyle: 'Tanjore Painting',
    image: 'https://i.pinimg.com/1200x/12/e6/4b/12e64bb342d54fd846574d0ce3abefe9.jpg',
    gallery: ['https://i.pinimg.com/1200x/12/e6/4b/12e64bb342d54fd846574d0ce3abefe9.jpg'],
    overview:
      'The Chola capital from the 9th to 11th centuries, Thanjavur gave its name to a unique painting style characterized by richly decorated surfaces, gold-leaf overlays, semi-precious stones, and vivid depictions of Hindu deities. The Brihadeshwara Temple, built by Raja Raja Chola I, is a masterpiece of Dravidian architecture.',
    significance:
      'Tanjore painting represents the devotional heart of South Indian art, fusing sculpture, painting, and jewelry craft into a single devotional object. The Brihadeshwara Temple is a UNESCO World Heritage Site and the tallest temple tower in the world at its time.',
    artists: ['Raja Raja Chola I (patron)', 'Maratha court artists', 'Nayak dynasty painters'],
    notableArtworks: [
      'Brihadeshwara Temple frescoes',
      'Coronation of Rama (Tanjore panel)',
      'Krishna with Gopis',
      'Serpent Vishnu reclining',
    ],
  },
  {
    id: 'charminar',
    name: 'Charminar',
    state: 'Telangana',
    region: 'South',
    period: 'Medieval',
    coordinates: [17.3616, 78.4747],
    artStyle: 'Deccani Indo-Islamic Architecture',
    image: 'https://i.pinimg.com/736x/03/32/f2/0332f29360b59cd0dac5fc42137b7233.jpg',
    gallery: ['https://i.pinimg.com/736x/03/32/f2/0332f29360b59cd0dac5fc42137b7233.jpg'],
    overview:
      'Charminar is Hyderabad’s iconic 16th-century monument, built as the city’s ceremonial centerpiece and surrounded by richly layered urban craft traditions.',
    significance:
      'It embodies the architectural and cultural identity of the Deccan capital, linking market streets, mosque architecture, and Indo-Islamic ornament.',
    artists: ['Qutb Shahi patronage', 'Deccan builders'],
    notableArtworks: [
      'Four minarets and arches',
      'Mecca Masjid proximity',
      'Stucco and plaster ornament',
      'Old city streetscape',
    ],
  },
  {
    id: 'sanchi',
    name: 'Sanchi',
    state: 'Madhya Pradesh',
    region: 'West',
    period: 'Ancient',
    coordinates: [23.4793, 77.7392],
    artStyle: 'Buddhist Stupa Art & Relief Sculpture',
    image: 'https://images.pexels.com/photos/210186/pexels-photo-210186.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://i.pinimg.com/736x/a3/fe/ca/a3feca36c9fff2f542d8948e8ec30282.jpg'],
    overview:
      'Sanchi preserves some of India’s oldest surviving Buddhist monuments, especially the Great Stupa and carved toranas built and expanded from the Mauryan period onward.',
    significance:
      'Its narrative reliefs are foundational to early Indian visual storytelling, documenting Jataka themes, symbols of the Buddha, and ritual movement around sacred architecture.',
    artists: ['Mauryan and Shunga artisans', 'Buddhist monastic patrons'],
    notableArtworks: [
      'Great Stupa No. 1',
      'North and East torana carvings',
      'Ashokan pillar fragments',
      'Stone rail medallions',
    ],
  },
  {
    id: 'jagannath-temple-puri',
    name: 'Jagannath Temple',
    state: 'Odisha',
    region: 'East',
    period: 'Medieval',
    coordinates: [19.8048, 85.8158],
    artStyle: 'Kalinga Temple Architecture',
    image: 'https://i.pinimg.com/736x/8c/6e/e4/8c6ee47784a950cc2238b368b316ab74.jpg',
    gallery: ['https://i.pinimg.com/736x/8c/6e/e4/8c6ee47784a950cc2238b368b316ab74.jpg'],
    overview:
      'The Jagannath Temple in Puri is one of the most important Hindu pilgrimage monuments in eastern India, known for its towering spire and ritual traditions.',
    significance:
      'It anchors the sacred geography of Odisha and influences regional temple art, festival imagery, and devotional culture.',
    artists: ['Ganga dynasty patrons', 'Odishan temple builders'],
    notableArtworks: [
      'Temple spire and gateways',
      'Ritual chariot iconography',
      'Wooden deity traditions',
      'Temple festival sculpture',
    ],
  },
  {
    id: 'alchi-monastery',
    name: 'Alchi Monastery',
    state: 'Ladakh',
    region: 'North',
    period: 'Classical',
    coordinates: [34.2167, 77.1833],
    artStyle: 'Buddhist Murals & Sculpture',
    image: 'https://i.pinimg.com/736x/29/8f/b3/298fb3d0c997ec23b4e54c4ff645585b.jpg',
    gallery: ['https://i.pinimg.com/736x/29/8f/b3/298fb3d0c997ec23b4e54c4ff645585b.jpg'],
    overview:
      'Alchi Monastery is one of Ladakh’s oldest Buddhist complexes, renowned for its early mural cycles and Indo-Tibetan artistic synthesis.',
    significance:
      'It is among the most important surviving examples of Himalayan Buddhist painting and monastic art.',
    artists: ['Kashmiri and Tibetan artisans', 'Buddhist monastic patrons'],
    notableArtworks: [
      'Lotus and deity murals',
      'Wooden temple carvings',
      'Buddhist icon panels',
      'Mandala compositions',
    ],
  },
  {
    id: 'patan',
    name: 'Patan',
    state: 'Gujarat',
    region: 'West',
    period: 'Medieval',
    coordinates: [23.8493, 72.1266],
    artStyle: 'Patola Double-Ikat Weaving',
    image: 'https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://i.pinimg.com/736x/b8/d0/85/b8d0852c2a9f02938c646bce5c33e961.jpg'],
    overview:
      'Patan is the historic center of India’s double-ikat patola weaving tradition, requiring complex dye-and-loom precision.',
    significance:
      'Its textile practice is among the subcontinent’s most technically sophisticated surviving craft systems.',
    artists: ['Salvi weaving families', 'Gujarati textile artisans'],
    notableArtworks: [
      'Navratna motifs',
      'Nari-kunjar compositions',
      'Double-ikat sari sets',
      'Traditional natural-dye palettes',
    ],
  },
  {
    id: 'lucknow',
    name: 'Lucknow',
    state: 'Uttar Pradesh',
    region: 'North',
    period: 'Colonial',
    coordinates: [26.8467, 80.9462],
    artStyle: 'Chikankari, Zardozi & Nawabi Decorative Arts',
    image: 'https://i.pinimg.com/1200x/e2/9e/78/e29e78c6ae95638004721954dd13f8f2.jpg',
    gallery: ['https://i.pinimg.com/1200x/e2/9e/78/e29e78c6ae95638004721954dd13f8f2.jpg'],
    overview:
      'Lucknow developed as a major Nawabi arts center, celebrated for fine embroidery, courtly craft, music, and architecture.',
    significance:
      'Its living craft traditions—especially chikankari and zardozi—remain influential in contemporary Indian design and fashion.',
    artists: ['Lucknow chikankari karigars', 'Awadhi zardozi ateliers'],
    notableArtworks: [
      'Chikankari textile panels',
      'Zardozi ceremonial garments',
      'Awadhi court craft objects',
      'Nawabi interior ornament motifs',
    ],
  },
  {
    id: 'qutub-minar',
    name: 'Qutub Minar',
    state: 'Delhi',
    region: 'North',
    period: 'Medieval',
    coordinates: [28.5245, 77.1855],
    artStyle: 'Early Indo-Islamic Architecture',
    image: 'https://i.pinimg.com/736x/8e/2a/79/8e2a797f1698bb52acb65703737de973.jpg',
    gallery: ['https://i.pinimg.com/736x/8e/2a/79/8e2a797f1698bb52acb65703737de973.jpg'],
    overview:
      'Qutub Minar is Delhi’s iconic 12th-century victory tower, part of a monumental complex that marks the rise of Indo-Islamic architecture in North India.',
    significance:
      'It is one of the most important medieval monuments in India and a key landmark in the architectural history of Delhi.',
    artists: ['Qutb-ud-din Aibak (patron)', 'Early Delhi Sultanate builders'],
    notableArtworks: [
      'Qutub Minar tower',
      'Quwwat-ul-Islam mosque',
      'Iron Pillar of Delhi',
      'Carved stone screens',
    ],
  },
  {
    id: 'elephanta',
    name: 'Elephanta Caves',
    state: 'Maharashtra',
    region: 'West',
    period: 'Classical',
    coordinates: [18.9633, 72.9312],
    artStyle: 'Rock-Cut Shiva Temple Sculpture',
    image: 'https://i.pinimg.com/1200x/6d/45/0e/6d450ef975a7fd448a4a30dfff0d2694.jpg',
    gallery: ['https://i.pinimg.com/1200x/6d/45/0e/6d450ef975a7fd448a4a30dfff0d2694.jpg'],
    overview:
      'Elephanta Caves are a UNESCO-listed rock-cut complex near Mumbai, centered on a grand Shaivite shrine and monumental sculptural program.',
    significance:
      'The site is best known for the Trimurti Shiva relief and for its role in early medieval Hindu cave sculpture.',
    artists: ['Kalachuri-era sculptors', 'Shaiva patrons'],
    notableArtworks: [
      'Trimurti Shiva',
      'Gangadhara relief',
      'Ardhanarishvara panel',
      'Shaiva cave sanctums',
    ],
  },
  {
    id: 'bhimbetka',
    name: 'Bhimbetka Rock Shelters',
    state: 'Madhya Pradesh',
    region: 'West',
    period: 'Ancient',
    coordinates: [22.9392, 77.6119],
    artStyle: 'Prehistoric Rock Paintings',
    image: 'https://i.pinimg.com/1200x/ed/17/2a/ed172afdd1a9a9da4aff9d307a641a50.jpg',
    gallery: ['https://i.pinimg.com/1200x/ed/17/2a/ed172afdd1a9a9da4aff9d307a641a50.jpg'],
    overview:
      'Bhimbetka preserves a vast sequence of prehistoric rock shelters with paintings spanning from the Paleolithic to historic periods.',
    significance:
      'The shelters provide some of the oldest evidence of human artistic expression in India.',
    artists: ['Prehistoric hunter-gatherer communities'],
    notableArtworks: [
      'Hunting scene paintings',
      'Dancing figures',
      'Wildlife depictions',
      'Cave shelter hand motifs',
    ],
  },
  {
    id: 'udayagiri-khandagiri',
    name: 'Udayagiri & Khandagiri Caves',
    state: 'Odisha',
    region: 'East',
    period: 'Ancient',
    coordinates: [20.2686, 85.7931],
    artStyle: 'Jain Rock-Cut Caves & Relief Sculpture',
    image: 'https://i.pinimg.com/736x/cb/0d/ef/cb0defbfac2c62b5a30851963461ee31.jpg',
    gallery: ['https://i.pinimg.com/736x/cb/0d/ef/cb0defbfac2c62b5a30851963461ee31.jpg'],
    overview:
      'These twin hill caves near Bhubaneswar are among India’s earliest Jain rock-cut monuments, with inscriptions and carved shelters.',
    significance:
      'They are important for understanding early Jain patronage and monastic life in eastern India.',
    artists: ['Jain monastic patrons', 'Kalinga-era craftsmen'],
    notableArtworks: [
      'Rani Gumpha reliefs',
      'Hathi Gumpha inscription',
      'Jain cave façades',
      'Monastic living chambers',
    ],
  },
  {
    id: 'konark',
    name: 'Konark Sun Temple',
    state: 'Odisha',
    region: 'East',
    period: 'Medieval',
    coordinates: [19.8876, 86.0945],
    artStyle: 'Kalinga Temple Architecture',
    image: 'https://i.pinimg.com/736x/d7/69/35/d7693575afa421aaa8a437b4fe79f7b6.jpg',
    gallery: ['https://i.pinimg.com/736x/d7/69/35/d7693575afa421aaa8a437b4fe79f7b6.jpg'],
    overview:
      'The 13th-century Konark Sun Temple is conceived as a colossal chariot of Surya, covered in sculpted wheels, horses, and narrative panels.',
    significance:
      'Konark is one of the most iconic achievements of medieval Indian temple art.',
    artists: ['Narasimhadeva I (patron)', 'Odishan sculptor guilds'],
    notableArtworks: [
      'Stone chariot wheels',
      'Nata Mandira sculptures',
      'Sun god reliefs',
      'Lion-elephant motifs',
    ],
  },
  {
    id: 'modhera',
    name: 'Modhera Sun Temple',
    state: 'Gujarat',
    region: 'West',
    period: 'Medieval',
    coordinates: [23.5875, 72.1339],
    artStyle: 'Solanki Temple Architecture',
    image: 'https://images.pexels.com/photos/2866073/pexels-photo-2866073.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://i.pinimg.com/1200x/72/24/b2/7224b21336810dbf881d06b20191612b.jpg'],
    overview:
      'Modhera’s Sun Temple and stepped tank are celebrated for their sculptural refinement and solar alignment.',
    significance:
      'The temple is a hallmark of Solanki-era craftsmanship.',
    artists: ['Solanki dynasty artisans', 'Sun temple builders'],
    notableArtworks: [
      'Sabha Mandapa pillars',
      'Surya idol niche',
      'Stepwell tank layout',
      'Carved relief panels',
    ],
  },
  {
    id: 'sarnath',
    name: 'Sarnath',
    state: 'Uttar Pradesh',
    region: 'North',
    period: 'Ancient',
    coordinates: [25.3764, 83.0266],
    artStyle: 'Buddhist Sculpture & Stupa Remains',
    image: 'https://i.pinimg.com/736x/1f/b1/86/1fb186c9be3b5a3322f434f4d3dc8c70.jpg',
    gallery: ['https://i.pinimg.com/736x/1f/b1/86/1fb186c9be3b5a3322f434f4d3dc8c70.jpg'],
    overview:
      'Sarnath is where the Buddha delivered his first sermon and where Ashokan and later Buddhist monuments produced major sculptural traditions.',
    significance:
      'It is central to Buddhist history and art, especially for the iconic Lion Capital associated with Ashoka.',
    artists: ['Mauryan sculptors', 'Buddhist monastic patrons'],
    notableArtworks: [
      'Ashokan Lion Capital',
      'Dhamek Stupa',
      'Chaukhandi Stupa',
      'Buddhist sandstone sculpture',
    ],
  },
  {
    id: 'calico-museum',
    name: 'Calico Museum of Textiles',
    state: 'Gujarat',
    region: 'West',
    period: 'Modern & Contemporary',
    coordinates: [23.039, 72.5455],
    artStyle: 'Textile History & Conservation',
    image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: ['https://i.pinimg.com/1200x/e7/51/17/e751178dbf80a4d03f9f52eb378a3f9b.jpg'],
    overview:
      'The Calico Museum is among the world’s foremost repositories of Indian textiles, with historic cloth, weaving, dyeing, and costume collections.',
    significance:
      'It is a major reference point for the study and preservation of Indian textile heritage.',
    artists: ['Textile conservators', 'Historic weaving communities'],
    notableArtworks: [
      'Patola textiles',
      'Printed and dyed fabrics',
      'Religious textile hangings',
      'Historic costume collections',
    ],
  },
  {
    id: 'city-palace-udaipur',
    name: 'City Palace, Udaipur',
    state: 'Rajasthan',
    region: 'North',
    period: 'Medieval',
    coordinates: [24.5764, 73.6834],
    artStyle: 'Mewar Court Painting & Palace Ornament',
    image: 'https://i.pinimg.com/736x/4a/97/71/4a9771ee7bc910cea15d3626155b3a10.jpg',
    gallery: ['https://i.pinimg.com/736x/4a/97/71/4a9771ee7bc910cea15d3626155b3a10.jpg'],
    overview:
      'Udaipur’s City Palace complex is a major repository of Mewar paintings, decorative surfaces, and royal artifacts.',
    significance:
      'It anchors the visual identity of the Mewar school and reflects centuries of royal patronage.',
    artists: ['Mewar palace ateliers', 'Rajput court patrons'],
    notableArtworks: [
      'Mewar mural cycles',
      'Court portrait miniatures',
      'Royal ceremonial rooms',
      'Painted palace interiors',
    ],
  },
  {
    id: 'baijnath-temple',
    name: 'Baijnath Temple',
    state: 'Himachal Pradesh',
    region: 'North',
    period: 'Medieval',
    coordinates: [32.0488, 76.6516],
    artStyle: 'Nagara Temple Architecture',
    image: 'https://i.pinimg.com/736x/26/14/dc/2614dc2583e6efb3b430b1bbd9a726d4.jpg',
    gallery: ['https://i.pinimg.com/736x/26/14/dc/2614dc2583e6efb3b430b1bbd9a726d4.jpg'],
    overview:
      'Baijnath Temple is a 13th-century Shiva temple in the Kangra Valley, known for its elegant stone architecture and Himalayan setting.',
    significance:
      'It is an important surviving monument of northwestern Indian temple architecture and a landmark of the Kangra region.',
    artists: ['Kangra temple builders', 'Local Shaiva patrons'],
    notableArtworks: [
      'Garbhagriha and shikhara',
      'Stone lintel carvings',
      'Mandapa pillars',
      'Temple sacred iconography',
    ],
  },
  {
    id: 'mattancherry-palace',
    name: 'Mattancherry Palace',
    state: 'Kerala',
    region: 'South',
    period: 'Colonial',
    coordinates: [9.9634, 76.2597],
    artStyle: 'Kerala Mural Painting',
    image: 'https://i.pinimg.com/1200x/af/0a/f1/af0af1ee6ea48f43937dac6799f8e241.jpg',
    gallery: ['https://i.pinimg.com/1200x/af/0a/f1/af0af1ee6ea48f43937dac6799f8e241.jpg'],
    overview:
      'Mattancherry Palace in Kochi is famed for its 16th-century Kerala murals depicting Hindu epics and royal iconography.',
    significance:
      'It is one of the most important surviving examples of traditional mural art in Kerala and a key site for Indo-Portuguese cultural exchange.',
    artists: ['Kerala mural painters', 'Cochin royal patrons'],
    notableArtworks: [
      'Ramayana mural cycles',
      'Krishna and Shiva murals',
      'Royal portrait halls',
      'Temple-style decorative wall paintings',
    ],
  },
];

export const regions: Region[] = ['North', 'South', 'East', 'West'];

export const periods: HistoricalPeriod[] = [
  'Ancient',
  'Classical',
  'Medieval',
  'Colonial',
  'Modern & Contemporary',
];

export const artStyles = Array.from(
  new Set(artLocations.map((l) => l.artStyle))
).sort();
