// Mock data store - simulates a backend database
// All state is kept in memory; replace with real API calls via service layer

export const MOCK_USERS = [
  { id: 'p1', email: 'principal@school.edu', password: 'password123', role: 'principal', name: 'Dr. Sarah Mitchell' },
  { id: 't1', email: 'teacher@school.edu',   password: 'password123', role: 'teacher',   name: 'Mr. James Carter',   subject: 'Mathematics' },
  { id: 't2', email: 'teacher2@school.edu',  password: 'password123', role: 'teacher',   name: 'Ms. Priya Sharma',   subject: 'Science' },
  { id: 't3', email: 'teacher3@school.edu',  password: 'password123', role: 'teacher',   name: 'Mr. David Okafor',   subject: 'History' },
  { id: 't4', email: 'teacher4@school.edu',  password: 'password123', role: 'teacher',   name: 'Ms. Linda Nguyen',   subject: 'English' },
  { id: 't5', email: 'teacher5@school.edu',  password: 'password123', role: 'teacher',   name: 'Mr. Arjun Mehta',    subject: 'Computer Science' },
  { id: 't6', email: 'teacher6@school.edu',  password: 'password123', role: 'teacher',   name: 'Ms. Clara Osei',     subject: 'Geography' },
  { id: 't7', email: 'teacher7@school.edu',  password: 'password123', role: 'teacher',   name: 'Mr. Luca Ferretti',  subject: 'Art' },
  { id: 't8', email: 'teacher8@school.edu',  password: 'password123', role: 'teacher',   name: 'Ms. Aisha Patel',    subject: 'Physical Education' },
];

const now = new Date();
const past   = (h) => new Date(now.getTime() - h * 3600000).toISOString();
const future = (h) => new Date(now.getTime() + h * 3600000).toISOString();

const make = (id, teacherId, teacherName, title, subject, description, seed, status, startH, endH, createdH, rotationDuration = 30, rejectionReason = null) => ({
  id,
  teacherId,
  teacherName,
  title,
  subject,
  description,
  fileUrl: `https://picsum.photos/seed/${seed}/800/500`,
  fileType: 'image/jpeg',
  fileName: `${seed}.jpg`,
  fileSize: Math.floor(Math.random() * 3000000) + 500000,
  status,
  startTime:  startH >= 0 ? future(startH)  : past(-startH),
  endTime:    endH   >= 0 ? future(endH)    : past(-endH),
  createdAt:  past(createdH),
  approvedAt: status === 'approved' ? past(createdH - 2) : null,
  rejectionReason: status === 'rejected' ? (rejectionReason || 'Does not meet quality standards.') : null,
  rotationDuration,
});

export let MOCK_CONTENT = [
  // ── Mr. James Carter (t1) — Mathematics ──────────────────────────────────
  make('c01','t1','Mr. James Carter','Quadratic Equations - Chapter 5','Mathematics','Visual explanation of quadratic formula with real-world examples.','math_quad','approved',-1,2,24,30),
  make('c02','t1','Mr. James Carter','Trigonometry Ratios','Mathematics','Sin, Cos, Tan explained with unit circle.','math_trig','rejected',-10,-8,48,20,'Image quality is too low. Please re-upload a higher resolution version.'),
  make('c03','t1','Mr. James Carter','Probability & Statistics','Mathematics','Visual guide to basic probability concepts.','math_prob','approved',-3,-1,72,30),
  make('c04','t1','Mr. James Carter','Matrices & Determinants','Mathematics','Step-by-step guide to matrix operations.','math_matrix','pending',1,5,3,45),
  make('c05','t1','Mr. James Carter','Calculus - Limits & Derivatives','Mathematics','Introduction to differential calculus with graphs.','math_calc','approved',-2,4,96,60),
  make('c06','t1','Mr. James Carter','Number Theory Basics','Mathematics','Prime numbers, GCD, LCM explained visually.','math_numth','pending',2,8,6,30),
  make('c07','t1','Mr. James Carter','Coordinate Geometry','Mathematics','Plotting lines and curves on the Cartesian plane.','math_coord','approved',-5,1,120,40),
  make('c08','t1','Mr. James Carter','Binomial Theorem','Mathematics','Expansion and applications of binomial expressions.','math_binom','rejected',-20,-18,144,25,'Content is incomplete. Missing worked examples.'),
  make('c09','t1','Mr. James Carter','Vectors in 3D Space','Mathematics','Direction cosines and vector algebra.','math_vec','pending',3,9,1,50),
  make('c10','t1','Mr. James Carter','Complex Numbers','Mathematics','Argand plane, modulus, and argument explained.','math_complex','approved',-6,2,168,35),

  // ── Ms. Priya Sharma (t2) — Science ──────────────────────────────────────
  make('c11','t2','Ms. Priya Sharma','Cell Division - Mitosis & Meiosis','Science','Detailed diagram showing stages of cell division.','sci_cell','pending',1,5,2,45),
  make('c12','t2','Ms. Priya Sharma','Newton\'s Laws of Motion','Physics','Infographic covering all three laws with examples.','sci_newton','pending',2,6,5,60),
  make('c13','t2','Ms. Priya Sharma','Chemical Bonding - Ionic & Covalent','Chemistry','Animated diagram of different types of chemical bonds.','sci_chem','approved',-0.5,1.5,96,40),
  make('c14','t2','Ms. Priya Sharma','Photosynthesis Process','Biology','Light and dark reactions explained with diagrams.','sci_photo','approved',-4,2,80,30),
  make('c15','t2','Ms. Priya Sharma','Periodic Table Overview','Chemistry','Groups, periods, and element properties.','sci_periodic','rejected',-15,-13,200,35,'Outdated IUPAC naming conventions used.'),
  make('c16','t2','Ms. Priya Sharma','Human Digestive System','Biology','Anatomy and function of digestive organs.','sci_digest','approved',-2,3,60,45),
  make('c17','t2','Ms. Priya Sharma','Electromagnetic Spectrum','Physics','Wavelengths from radio waves to gamma rays.','sci_em','pending',4,10,8,50),
  make('c18','t2','Ms. Priya Sharma','Acids, Bases & pH Scale','Chemistry','pH indicators and neutralisation reactions.','sci_acid','approved',-7,1,110,30),
  make('c19','t2','Ms. Priya Sharma','Genetics & DNA Structure','Biology','Double helix, base pairing, and gene expression.','sci_dna','pending',1,6,2,60),
  make('c20','t2','Ms. Priya Sharma','Thermodynamics Laws','Physics','First and second laws with entropy explained.','sci_thermo','approved',-9,3,130,40),

  // ── Mr. David Okafor (t3) — History ──────────────────────────────────────
  make('c21','t3','Mr. David Okafor','World War I - Causes & Effects','History','Timeline and key events of the Great War.','hist_ww1','approved',-3,5,72,45),
  make('c22','t3','Mr. David Okafor','The French Revolution','History','Causes, phases, and legacy of the revolution.','hist_french','pending',2,7,4,30),
  make('c23','t3','Mr. David Okafor','Ancient Egyptian Civilisation','History','Pharaohs, pyramids, and hieroglyphics.','hist_egypt','approved',-8,2,100,50),
  make('c24','t3','Mr. David Okafor','The Cold War Era','History','US-Soviet tensions from 1947 to 1991.','hist_cold','rejected',-12,-10,150,30,'Needs more primary source references.'),
  make('c25','t3','Mr. David Okafor','Industrial Revolution','History','Impact of mechanisation on society and economy.','hist_indus','approved',-1,4,48,35),
  make('c26','t3','Mr. David Okafor','Colonialism in Africa','History','European partition and its lasting effects.','hist_africa','pending',3,8,6,40),
  make('c27','t3','Mr. David Okafor','The Renaissance Period','History','Art, science, and humanism in 14th–17th century Europe.','hist_rena','approved',-5,3,90,30),
  make('c28','t3','Mr. David Okafor','World War II - Key Battles','History','Stalingrad, Normandy, and Pacific theatre.','hist_ww2','pending',1,5,2,55),
  make('c29','t3','Mr. David Okafor','Ancient Rome & Republic','History','Senate, legions, and the fall of the republic.','hist_rome','approved',-10,2,120,40),
  make('c30','t3','Mr. David Okafor','The Silk Road Trade Routes','History','Cultural and economic exchange across Asia.','hist_silk','rejected',-18,-16,200,30,'Images are not historically accurate.'),

  // ── Ms. Linda Nguyen (t4) — English ──────────────────────────────────────
  make('c31','t4','Ms. Linda Nguyen','Shakespeare - Hamlet Analysis','English','Themes of revenge, madness, and mortality.','eng_hamlet','approved',-2,4,50,40),
  make('c32','t4','Ms. Linda Nguyen','Essay Writing Structure','English','Introduction, body paragraphs, and conclusion tips.','eng_essay','pending',1,6,3,30),
  make('c33','t4','Ms. Linda Nguyen','Poetry - Figurative Language','English','Metaphor, simile, personification with examples.','eng_poetry','approved',-6,2,80,35),
  make('c34','t4','Ms. Linda Nguyen','Grammar - Tenses Overview','English','Present, past, future and perfect tenses.','eng_grammar','rejected',-14,-12,180,30,'Examples contain grammatical errors.'),
  make('c35','t4','Ms. Linda Nguyen','Novel Study - To Kill a Mockingbird','English','Themes of justice, race, and childhood.','eng_mockingbird','approved',-3,5,70,50),
  make('c36','t4','Ms. Linda Nguyen','Persuasive Writing Techniques','English','Ethos, pathos, logos in argumentative writing.','eng_persuade','pending',2,7,5,45),
  make('c37','t4','Ms. Linda Nguyen','Vocabulary Building Strategies','English','Root words, prefixes, and suffixes.','eng_vocab','approved',-7,3,95,30),
  make('c38','t4','Ms. Linda Nguyen','Short Story Analysis','English','Plot, character, setting, and theme breakdown.','eng_story','pending',4,9,7,40),
  make('c39','t4','Ms. Linda Nguyen','Public Speaking Tips','English','Structure, delivery, and audience engagement.','eng_speech','approved',-4,2,60,35),
  make('c40','t4','Ms. Linda Nguyen','Reading Comprehension Skills','English','Inference, summarising, and critical reading.','eng_reading','rejected',-22,-20,250,30,'Content level is too advanced for target grade.'),

  // ── Mr. Arjun Mehta (t5) — Computer Science ──────────────────────────────
  make('c41','t5','Mr. Arjun Mehta','Introduction to Algorithms','Computer Science','Big-O notation and sorting algorithms visualised.','cs_algo','approved',-1,3,36,45),
  make('c42','t5','Mr. Arjun Mehta','Data Structures - Arrays & Lists','Computer Science','Memory layout and operations comparison.','cs_ds','pending',2,6,4,30),
  make('c43','t5','Mr. Arjun Mehta','Object-Oriented Programming','Computer Science','Classes, inheritance, and polymorphism.','cs_oop','approved',-5,2,72,50),
  make('c44','t5','Mr. Arjun Mehta','Database Design & SQL','Computer Science','ER diagrams, normalisation, and basic queries.','cs_sql','rejected',-16,-14,190,30,'SQL examples have syntax errors.'),
  make('c45','t5','Mr. Arjun Mehta','Networking Fundamentals','Computer Science','OSI model, TCP/IP, and HTTP explained.','cs_net','approved',-3,4,55,40),
  make('c46','t5','Mr. Arjun Mehta','Binary & Hexadecimal Systems','Computer Science','Number base conversions with worked examples.','cs_binary','pending',1,5,2,35),
  make('c47','t5','Mr. Arjun Mehta','Cybersecurity Basics','Computer Science','Encryption, firewalls, and common attack types.','cs_cyber','approved',-8,2,100,45),
  make('c48','t5','Mr. Arjun Mehta','Web Development - HTML & CSS','Computer Science','Structure, styling, and responsive design.','cs_web','pending',3,8,6,30),
  make('c49','t5','Mr. Arjun Mehta','Machine Learning Overview','Computer Science','Supervised vs unsupervised learning concepts.','cs_ml','approved',-2,5,48,60),
  make('c50','t5','Mr. Arjun Mehta','Operating Systems Concepts','Computer Science','Processes, threads, memory management.','cs_os','rejected',-25,-23,280,30,'Diagrams are too small to read clearly.'),

  // ── Ms. Clara Osei (t6) — Geography ──────────────────────────────────────
  make('c51','t6','Ms. Clara Osei','Plate Tectonics & Earthquakes','Geography','Continental drift, fault lines, and seismic activity.','geo_tect','approved',-2,4,40,35),
  make('c52','t6','Ms. Clara Osei','Climate Zones of the World','Geography','Tropical, temperate, polar and arid zones explained.','geo_climate','pending',1,6,3,30),
  make('c53','t6','Ms. Clara Osei','River Systems & Erosion','Geography','Drainage basins, meanders, and floodplains.','geo_river','approved',-6,2,85,40),
  make('c54','t6','Ms. Clara Osei','Population Distribution','Geography','Factors affecting where people live globally.','geo_pop','rejected',-11,-9,140,30,'Statistics are outdated. Please use 2020 census data.'),
  make('c55','t6','Ms. Clara Osei','Deforestation & Its Impact','Geography','Causes and consequences of global deforestation.','geo_defor','approved',-1,5,30,45),
  make('c56','t6','Ms. Clara Osei','Urban vs Rural Landscapes','Geography','Comparing land use, infrastructure, and demographics.','geo_urban','pending',2,7,5,35),
  make('c57','t6','Ms. Clara Osei','Ocean Currents & Climate','Geography','How ocean circulation affects global weather patterns.','geo_ocean','approved',-4,3,65,30),
  make('c58','t6','Ms. Clara Osei','Natural Disasters Overview','Geography','Hurricanes, tsunamis, and volcanic eruptions.','geo_disaster','pending',3,9,7,50),
  make('c59','t6','Ms. Clara Osei','Globalisation & Trade','Geography','Supply chains, trade blocs, and economic interdependence.','geo_trade','approved',-8,2,105,40),
  make('c60','t6','Ms. Clara Osei','Sustainable Development Goals','Geography','UN SDGs and their geographic implications.','geo_sdg','rejected',-19,-17,220,30,'Content lacks local case studies.'),

  // ── Mr. Luca Ferretti (t7) — Art ─────────────────────────────────────────
  make('c61','t7','Mr. Luca Ferretti','Colour Theory & Mixing','Art','Primary, secondary, complementary colours and mixing.','art_colour','approved',-1,4,28,30),
  make('c62','t7','Mr. Luca Ferretti','Perspective Drawing Basics','Art','One-point and two-point perspective techniques.','art_persp','pending',2,6,4,40),
  make('c63','t7','Mr. Luca Ferretti','Impressionism Movement','Art','Monet, Renoir, and the birth of modern painting.','art_impress','approved',-5,3,75,35),
  make('c64','t7','Mr. Luca Ferretti','Sculpture Techniques','Art','Carving, modelling, and casting methods.','art_sculpt','rejected',-13,-11,160,30,'Images do not clearly show the techniques described.'),
  make('c65','t7','Mr. Luca Ferretti','Typography & Design','Art','Font families, hierarchy, and layout principles.','art_typo','approved',-3,2,55,45),
  make('c66','t7','Mr. Luca Ferretti','Abstract Art Explained','Art','Kandinsky, Mondrian, and non-representational art.','art_abstract','pending',1,5,2,30),
  make('c67','t7','Mr. Luca Ferretti','Photography Composition','Art','Rule of thirds, leading lines, and framing.','art_photo','approved',-7,1,90,40),
  make('c68','t7','Mr. Luca Ferretti','Digital Illustration Tools','Art','Introduction to vector and raster graphics software.','art_digital','pending',4,8,6,35),
  make('c69','t7','Mr. Luca Ferretti','Art History - Baroque Period','Art','Caravaggio, Rembrandt, and dramatic chiaroscuro.','art_baroque','approved',-9,2,115,30),
  make('c70','t7','Mr. Luca Ferretti','Printmaking Techniques','Art','Etching, lithography, and screen printing.','art_print','rejected',-21,-19,260,30,'Resolution too low for classroom display.'),

  // ── Ms. Aisha Patel (t8) — Physical Education ────────────────────────────
  make('c71','t8','Ms. Aisha Patel','Cardiovascular Fitness Training','Physical Education','Heart rate zones, aerobic vs anaerobic exercise.','pe_cardio','approved',-2,4,45,35),
  make('c72','t8','Ms. Aisha Patel','Nutrition & Sports Performance','Physical Education','Macronutrients, hydration, and pre-game meals.','pe_nutrition','pending',1,6,3,30),
  make('c73','t8','Ms. Aisha Patel','Injury Prevention & First Aid','Physical Education','Warm-up routines, RICE method, and common sports injuries.','pe_injury','approved',-4,3,70,40),
  make('c74','t8','Ms. Aisha Patel','Team Sports Tactics - Football','Physical Education','Formations, set pieces, and defensive strategies.','pe_football','rejected',-10,-8,130,30,'Diagrams are unclear. Please redraw with labels.'),
  make('c75','t8','Ms. Aisha Patel','Flexibility & Stretching Guide','Physical Education','Static, dynamic, and PNF stretching techniques.','pe_flex','approved',-1,5,25,45),
  make('c76','t8','Ms. Aisha Patel','Mental Health & Exercise','Physical Education','How physical activity reduces stress and anxiety.','pe_mental','pending',2,7,5,35),
  make('c77','t8','Ms. Aisha Patel','Swimming Strokes Breakdown','Physical Education','Freestyle, breaststroke, backstroke, and butterfly.','pe_swim','approved',-6,2,88,30),
  make('c78','t8','Ms. Aisha Patel','Athletics - Track & Field Events','Physical Education','Sprints, hurdles, long jump, and shot put techniques.','pe_athletics','pending',3,9,7,50),
  make('c79','t8','Ms. Aisha Patel','Strength Training for Teens','Physical Education','Safe resistance training principles and progressions.','pe_strength','approved',-8,3,110,40),
  make('c80','t8','Ms. Aisha Patel','Sports Psychology Basics','Physical Education','Motivation, focus, and performance under pressure.','pe_psych','rejected',-24,-22,290,30,'Content needs peer-reviewed citations.'),
];

export const addContent = (item) => {
  MOCK_CONTENT = [item, ...MOCK_CONTENT];
};

export const updateContent = (id, updates) => {
  MOCK_CONTENT = MOCK_CONTENT.map(c => c.id === id ? { ...c, ...updates } : c);
};

// Simulate API latency
export const delay = (ms = 600) => new Promise(res => setTimeout(res, ms));
