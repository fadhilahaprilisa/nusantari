const ISLANDS = {
  sumatera:   { id: 'sumatera',   name: 'Sumatra',              nameEn: 'Sumatra' },
  jawa:       { id: 'jawa',       name: 'Jawa',                 nameEn: 'Java' },
  nusra:      { id: 'nusra',      name: 'Bali & Nusa Tenggara', nameEn: 'Bali & Nusa Tenggara' },
  kalimantan: { id: 'kalimantan', name: 'Kalimantan',           nameEn: 'Kalimantan' },
  sulawesi:   { id: 'sulawesi',   name: 'Sulawesi',             nameEn: 'Sulawesi' },
  maluku:     { id: 'maluku',     name: 'Maluku',               nameEn: 'Maluku' },
  papua:      { id: 'papua',      name: 'Papua',                nameEn: 'Papua' }
};

const DANCES = [
  // ================= 9 TARIAN LAMA (DENGAN GAMBAR) =================
  {
    id: 'saman', name: 'Tari Saman', island: 'sumatera', origin: 'Aceh', originEn: 'Aceh',
    tagline: 'Kebersamaan dalam Gerak', taglineEn: 'Unity in Motion',
    description: 'Tarian kompak dan bertenaga dari suku Gayo, dikenal lewat lantunan syair dan gerakan tangan yang cepat dan serempak.',
    descriptionEn: 'A powerful and synchronized dance from the Gayo people, known for its unique chanting and rapid hand movements.',
    history: 'Tari Saman dikembangkan oleh Syekh Saman pada abad ke-16 di dataran tinggi Gayo, Aceh. Awalnya merupakan bagian dari dakwah Islam melalui media seni. UNESCO menetapkannya sebagai Warisan Budaya Takbenda Manusia pada 2011.',
    historyEn: 'Saman was developed by Sheikh Saman in the 16th century in the Gayo highlands, Aceh. It began as part of Islamic outreach through art. UNESCO inscribed it as Intangible Cultural Heritage of Humanity in 2011.',
    costume: {
      head:   'Bulang teleng — hiasan kepala dari kain songket dengan motif Gayo.', headEn: 'Bulang teleng — a headpiece made of Gayo-motif songket cloth.',
      body:   'Baju kantong hitam dengan sulaman benang emas dan kerah tinggi.', bodyEn: 'Black kantong shirt with gold-thread embroidery and a high collar.',
      lower:  'Kain sarung songket dan celana panjang hitam.', lowerEn:'Songket sarong and black trousers.'
    },
    music: 'Tidak menggunakan alat musik. Irama dihasilkan dari tepukan tangan, dada, paha, dan lantunan syair para penari (rateb).',
    musicEn: 'No instruments. The rhythm comes from clapping hands, chest, thighs, and the dancers\' chanting (rateb).',
    video: 'videos/saman.mp4', youtube: 'https://youtu.be/q-8tMZKBgrA?si=liVV2xmjOBAfRS0J', sources: [ { label: 'UNESCO Intangible Heritage', url: 'https://ich.unesco.org/' } ], image: 'images/saman.jpeg'
  },
  {
    id: 'piring', name: 'Tari Piring', island: 'sumatera', origin: 'Sumatra Barat', originEn: 'West Sumatra',
    tagline: 'Anggun dalam Keseimbangan', taglineEn: 'Grace in Balance',
    description: 'Tarian dinamis dengan piring di telapak tangan, melambangkan kelincahan, kekuatan, dan keselarasan dengan alam.',
    descriptionEn: 'A dynamic dance with plates in the palms, symbolizing agility, strength, and harmony with nature.',
    history: 'Tari Piring berasal dari Solok, Sumatra Barat, dan awalnya merupakan ritual syukur kepada dewi padi setelah panen. Penari membawa piring berisi sesajen, lalu menari di atas pecahan kaca sebagai bentuk syukur.',
    historyEn: 'Piring originates from Solok, West Sumatra, originally a thanksgiving ritual to the rice goddess after harvest. Dancers carried plates with offerings and danced on broken glass as gratitude.',
    costume: {
      head:   'Suntiang — hiasan kepala bertingkat dari logam berlapis emas yang megah.', headEn: 'Suntiang — a majestic tiered gold-plated metal headpiece.',
      body:   'Baju kurung dengan bordir emas dan selendang songket yang menawan.', bodyEn: 'Kurung blouse with gold embroidery and a stunning songket shawl.',
      lower:  'Kain songket dan kain samping berlapis dengan motif khas Minangkabau.', lowerEn:'Songket and layered samping cloth with typical Minangkabau motifs.'
    },
    music: 'Talempong dan gendang Minangkabau mengiringi irama tari dengan tempo yang cepat dan dinamis.',
    musicEn: 'Minangkabau talempong and drums accompany the rhythm with a fast and dynamic tempo.',
    video: 'videos/tari-piring.mp4', youtube: 'https://youtu.be/HScX3YKzbvY?si=irUUIovzA5N5k1UW',
    sources: [ { label: 'Kemendikbud — Warisan Budaya', url: 'https://warisanbudaya.kemdikbud.go.id/' } ], image: 'images/piring.jpg'
  },
  {
    id: 'jaipong', name: 'Tari Jaipong', island: 'jawa', origin: 'Jawa Barat', originEn: 'West Java',
    tagline: 'Irama Kehidupan Sunda', taglineEn: 'Rhythm of Sundanese Life',
    description: 'Tarian enerjik perpaduan seni rakyat, bela diri, dan irama kendang Sunda.',
    descriptionEn: 'An energetic dance blending folk art, martial arts, and Sundanese drum rhythms.',
    history: 'Tari Jaipong diciptakan oleh Gugum Gumbira pada 1970-an di Bandung. Ia menggabungkan unsur ketuk tilu, pencak silat, dan wayang golek menjadi tari baru yang lincah dan komunikatif.',
    historyEn: 'Jaipong was created by Gugum Gumbira in the 1970s in Bandung. He combined ketuk tilu, pencak silat, and wayang golek into a lively new dance.',
    costume: {
      head:   'Siger — mahkota Sunda bertingkat dari logam berlapis emas.', headEn: 'Siger — a tiered Sundanese gold-plated crown.',
      body:   'Kebaya dengan aksen bordir dan selendang.', bodyEn: 'Kebaya with embroidered accents and a shawl.',
      lower:  'Sinjang/samping batik dan kain panjang.', lowerEn:'Batik sinjang/samping and a long cloth.'
    },
    music: 'Kendang, goong, dan rebab mengiringi dengan tempo cepat dan dinamis.', musicEn: 'Kendang, gong, and rebab drive a fast and dynamic tempo.',
    video: 'videos/jaipong.mp4', youtube: 'https://youtu.be/tkFntI7osMA?si=toenZdiRxBvco2o6', sources: [ { label: 'Kemendikbud', url: 'https://warisanbudaya.kemdikbud.go.id/' } ], image: 'images/jaipong.jpeg'
  },
  {
    id: 'bedhaya', name: 'Tari Bedhaya', island: 'jawa', origin: 'Yogyakarta / Surakarta', originEn: 'Yogyakarta / Surakarta',
    tagline: 'Keanggunan Keraton', taglineEn: 'Courtly Elegance',
    description: 'Tarian sakral keraton yang dibawakan sembilan penari dengan gerakan lambat dan penuh makna.',
    descriptionEn: 'A sacred court dance performed by nine dancers with slow and meaningful movements.',
    history: 'Bedhaya adalah tari pusaka keraton Jawa yang dianggap sakral. Versi paling terkenal adalah Bedhaya Ketawang dari Surakarta yang hanya dipentaskan pada upacara penobatan raja.',
    historyEn: 'Bedhaya is a sacred Javanese court heirloom dance. The most famous is Bedhaya Ketawang of Surakarta, performed only at royal coronations.',
    costume: {
      head:   'Gelung bokor dan hiasan cunduk mentul berlapis emas.', headEn: 'Bokor hair bun and gold-plated cunduk mentul ornaments.',
      body:   'Kebaya beludru hitam dengan aksen emas.', bodyEn: 'Black velvet kebaya with gold accents.',
      lower:  'Kain batik parang dan selendang sinjang.', lowerEn:'Parang batik cloth and sinjang shawl.'
    },
    music: 'Gamelan Jawa lengkap dengan sinden dan tembang macapat.', musicEn: 'Full Javanese gamelan with sinden and macapat singing.',
    video: 'videos/Bedhaya.mp4', youtube: 'https://youtu.be/kAWGMvcQmaE?si=szdBsx7WM4KLsCmx', sources: [ { label: 'Kraton Yogyakarta', url: 'https://kratonjogja.id/' } ], image: 'images/bedhaya.jpg'
  },
  {
    id: 'kecak', name: 'Tari Kecak', island: 'nusra', origin: 'Bali', originEn: 'Bali',
    tagline: 'Tari Seribu Suara', taglineEn: 'The Dance of a Thousand Voices',
    description: 'Tarian memukau dengan nyanyian berirama yang menuturkan kisah Ramayana.',
    descriptionEn: 'A mesmerizing dance with rhythmic chanting telling the Ramayana epic.',
    history: 'Kecak diciptakan pada 1930-an oleh Wayan Limbak bersama Walter Spies. Berakar dari ritual sanghyang (trance), Kecak mengubah nyanyian "cak" berirama menjadi pertunjukan dramatik Ramayana.',
    historyEn: 'Kecak was created in the 1930s by Wayan Limbak with Walter Spies. Rooted in the sanghyang trance ritual, it turns rhythmic "cak" chanting into a dramatic Ramayana performance.',
    costume: {
      head:   'Tanpa hiasan kepala berat; penari pria bertelanjang dada dengan kain kotak-kotak.', headEn: 'No heavy headpiece; male dancers are bare-chested with checkered cloth.',
      body:   'Telanjang dada dengan kalung dan gelang.', bodyEn: 'Bare-chested with necklaces and bracelets.',
      lower:  'Kain poleng (kotak hitam-putih) dan sarung.', lowerEn:'Poleng (black-white checkered) cloth and sarong.'
    },
    music: 'Nyanyian "cak" berkelompok tanpa alat musik.', musicEn: 'Group "cak" chanting without instruments.',
    video: 'videos/Kecak.mp4', youtube: 'https://youtu.be/-dORkpaQNss?si=zpb359L2qfDUwMLG', sources: [ { label: 'Kemendikbud', url: 'https://warisanbudaya.kemdikbud.go.id/' } ], image: 'images/kecak.jpg'
  },
  {
    id: 'legong', name: 'Tari Legong', island: 'nusra', origin: 'Bali', originEn: 'Bali',
    tagline: 'Keanggunan Istana', taglineEn: 'Court Elegance',
    description: 'Tarian istana yang halus dengan gerak tangan dan mata yang presisi.',
    descriptionEn: 'A refined palace dance with precise hand and eye movements.',
    history: 'Legong berasal dari istana-istana Bali pada abad ke-19. Awalnya ditarikan oleh gadis-gadis muda di lingkungan puri.',
    historyEn: 'Legong originated in Balinese palaces in the 19th century, danced by young girls in palace compounds.',
    costume: {
      head:   'Gelungan dan hiasan bunga emas.', headEn: 'Gelungan and gold floral ornaments.',
      body:   'Kemben dan sabuk berlapis emas.', bodyEn: 'Kemben and gold-layered sash.',
      lower:  'Kain songket dan kampuh.', lowerEn:'Songket cloth and kampuh.'
    },
    music: 'Gamelan Bali dengan tempo cepat dan dinamika tinggi.', musicEn: 'Balinese gamelan with fast tempo and high dynamics.',
    video: 'videos/legong.mp4', youtube: 'https://youtu.be/P150KJJLWlo?si=55gJ3MBY2b6Lhmbe', sources: [ { label: 'Kemendikbud', url: 'https://warisanbudaya.kemdikbud.go.id/' } ], image: 'images/legong.jpg'
  },
  {
    id: 'enggang', name: 'Tari Enggang', island: 'kalimantan', origin: 'Kalimantan Timur', originEn: 'East Kalimantan',
    tagline: 'Semangat Burung Enggang', taglineEn: 'Spirit of the Hornbill',
    description: 'Tarian Dayak untuk menghormati burung enggang yang dianggap sakral.',
    descriptionEn: 'A Dayak dance honoring the sacred hornbill bird.',
    history: 'Tari Enggang berasal dari suku Dayak Kenyah di Kalimantan Timur. Burung enggang (tingang) dianggap suci dan melambangkan kepemimpinan.',
    historyEn: 'Enggang comes from the Dayak Kenyah of East Kalimantan. The hornbill (tingang) is sacred, symbolizing leadership.',
    costume: {
      head:   'Hiasan bulu enggang dan manik-manik.', headEn: 'Hornbill feather ornaments and beads.',
      body:   'Baju dari kulit kayu atau kain dengan motif Dayak.', bodyEn: 'Bark-cloth or fabric top with Dayak motifs.',
      lower:  'Kain dan ikat pinggang manik-manik.', lowerEn:'Cloth and beaded waistband.'
    },
    music: 'Gendang Dayak dan sape (kecapi tradisional).', musicEn: 'Dayak drums and sape (traditional lute).',
    video: 'videos/Burung-Enggang.mp4', youtube: 'https://youtu.be/QZO20-KavyA?si=LWcT3fEBZG1JPq08', sources: [ { label: 'Kemendikbud', url: 'https://warisanbudaya.kemdikbud.go.id/' } ], image: 'images/enggang.jpg'
  },
  {
    id: 'pakarena', name: 'Tari Pakarena', island: 'sulawesi', origin: 'Sulawesi Selatan', originEn: 'South Sulawesi',
    tagline: 'Alunan yang Lembut', taglineEn: 'Gentle Flow',
    description: 'Tarian Makassar yang lembut dan mengalir, diiringi gendang dan pui-pui.',
    descriptionEn: 'A soft, flowing Makassar dance accompanied by drums and pui-pui.',
    history: 'Pakarena berasal dari Gowa, Sulawesi Selatan, dan dipercaya sebagai tari dari kayangan yang mengajarkan tata krama kepada manusia.',
    historyEn: 'Pakarena comes from Gowa, South Sulawesi, and is believed to be a heavenly dance that taught etiquette to humans.',
    costume: {
      head:   'Hiasan sanggul dan bunga.', headEn: 'Bun ornaments and flowers.',
      body:   'Baju bodo (blus tradisional Bugis-Makassar).', bodyEn: 'Bodo blouse (traditional Bugis-Makassar top).',
      lower:  'Sarung sutra dan selendang.', lowerEn:'Silk sarong and shawl.'
    },
    music: 'Gendang, pui-pui, dan gong.', musicEn: 'Drums, pui-pui, and gong.',
    video: 'videos/Pakarena.mp4', youtube: 'https://youtu.be/vdf28S8mG0k?si=-qNfoWoEp5hc295W', sources: [ { label: 'Kemendikbud', url: 'https://warisanbudaya.kemdikbud.go.id/' } ], image: 'images/pakarena.jpg'
  },
  {
    id: 'yospan', name: 'Tari Yospan', island: 'papua', origin: 'Papua', originEn: 'Papua',
    tagline: 'Keceriaan Persahabatan', taglineEn: 'Joy of Friendship',
    description: 'Tarian meriah masyarakat Yapen dan Waropen, penuh energi dan persahabatan.',
    descriptionEn: 'A lively dance of the Yapen and Waropen peoples, full of energy and friendship.',
    history: 'Yospan adalah gabungan dari Yosim (Yosim Pancar) dan Pancar. Gabungannya menjadi tari pergaulan yang populer di seluruh Papua.',
    historyEn: 'Yospan combines Yosim and Pancar. Their merger became a popular social dance across Papua.',
    costume: {
      head:   'Hiasan kepala dari bulu burung cenderawasih.', headEn: 'Headpiece of bird-of-paradise feathers.',
      body:   'Telanjang dada dengan lukisan tubuh (tato).', bodyEn: 'Bare-chested with body painting (tattoo).',
      lower:  'Rok rumput atau kain rumbai.', lowerEn:'Grass skirt or fringed cloth.'
    },
    music: 'Tifa (gendang Papua) dan ukulele.', musicEn: 'Tifa (Papuan drum) and ukulele.',
    video: 'videos/yospan.mp4', youtube: 'https://youtu.be/OWbwagcHYPA?si=UjYWB_EYZPG1Mi6Q', sources: [ { label: 'Kemendikbud', url: 'https://warisanbudaya.kemdikbud.go.id/' } ], image: 'images/yospan.jpg'
  },

  // ================= 19 TARIAN BARU (DARI RISET PDF) =================
  {
    id: 'tortor', name: 'Tari Tor-Tor', island: 'sumatera', origin: 'Batak, Sumatera Utara', originEn: 'Batak, North Sumatra',
    tagline: 'Penghormatan dan Kekerabatan', taglineEn: 'Honor and Kinship',
    description: 'Tari tradisional masyarakat Batak dengan gerak tangan, lengan, dan tubuh yang terukur, diiringi gondang.',
    descriptionEn: 'A traditional Batak dance with measured hand, arm, and body movements, accompanied by gondang.',
    history: 'WBTb mencatat Tor-Tor dari kawasan Samosir dan menguraikan dugaan kaitannya dengan persembahan kepada leluhur pada masa lampau. Tor-Tor berhubungan erat dengan gondang dan tata hubungan sosial.',
    historyEn: 'WBTb records Tor-Tor from the Samosir area and describes its possible connection to ancestral offerings in the past. Tor-Tor is closely related to gondang and social relationships.',
    costume: {
      head: 'Ulos atau penutup kepala yang dililitkan, dengan variasi menurut subkelompok dan acara.', headEn: 'Ulos or wrapped head covering, varying by subgroup and event.',
      body: 'Pakaian adat dengan ulos disampirkan di bahu/dada; ulos juga memiliki makna sosial dalam adat Batak.', bodyEn: 'Traditional clothing with ulos draped over the shoulder/chest; ulos also has social meaning in Batak customs.',
      lower: 'Kain ulos/sarung atau kain adat sebagai bawahan, dipadukan pakaian dasar sesuai busana.', lowerEn: 'Ulos/sarong or traditional cloth as lower garment, combined with basic clothing.'
    },
    music: 'Gondang sabangunan atau ansambel gondang, yang dapat mencakup gendang, gong, sarune, dan instrumen lain sesuai konteks.', musicEn: 'Gondang sabangunan or gondang ensemble, which may include drums, gongs, sarune, and other instruments depending on context.',
    video: 'videos/tortor.mp4', youtube: 'https://youtu.be/eOqAaWMwHS8?si=SacZ2CAUvvPxFmNZ', sources: [ { label: 'WBTb', url: 'https://budaya.data.kemdikbud.go.id/wbtb/objek/AA000239' } ], image: 'images/tortor.jpeg'
  },
  {
    id: 'serampang', name: 'Tari Serampang Dua Belas', island: 'sumatera', origin: 'Melayu, Sumatera Utara', originEn: 'Malay, North Sumatra',
    tagline: 'Tahapan Hubungan Muda-Mudi', taglineEn: 'Stages of Youth Relationship',
    description: 'Tari pergaulan Melayu yang menggambarkan tahapan hubungan muda-mudi, dari perkenalan hingga perkawinan.',
    descriptionEn: 'A Malay social dance depicting the stages of youth relationships, from introduction to marriage.',
    history: 'Tarian ini berkembang di wilayah Melayu Sumatera Timur dan umumnya dikaitkan dengan seniman Sauti pada abad ke-20. Nama “dua belas” merujuk pada rangkaian dua belas bagian gerak.',
    historyEn: 'This dance developed in the East Sumatra Malay region and is generally associated with the artist Sauti in the 20th century. The name "twelve" refers to a series of twelve movement parts.',
    costume: {
      head: 'Penari perempuan memakai sanggul dan aksesori rambut; penari laki-laki dapat memakai tanjak.', headEn: 'Female dancers wear buns and hair accessories; male dancers may wear tanjak.',
      body: 'Perempuan memakai baju kurung/kebaya Melayu dan selendang; laki-laki memakai baju Melayu/teluk belanga.', bodyEn: 'Women wear Malay kurung/kebaya and shawl; men wear Malay clothes/teluk belanga.',
      lower: 'Kain panjang/sarung untuk perempuan; celana panjang dan kain samping untuk laki-laki.', lowerEn: 'Long cloth/sarong for women; long pants and side cloth for men.'
    },
    music: 'Musik Melayu dengan biola, akordeon, gendang, gong atau instrumen ritmis setempat; susunan berbeda menurut aransemen.', musicEn: 'Malay music with violin, accordion, drums, gongs or local rhythmic instruments; arrangement varies by arrangement.',
    video: 'videos/Serampang12.mp4', youtube: 'https://youtu.be/kocfRMTlssk?feature=shared', sources: [ { label: 'Indonesia Kaya', url: 'https://indonesiakaya.com/' } ], image: 'images/serampang12.jpg'
  },
  {
    id: 'topeng-tunggal', name: 'Tari Topeng Tunggal', island: 'jawa', origin: 'Betawi, Jakarta', originEn: 'Betawi, Jakarta',
    tagline: 'Karakter dalam Topeng', taglineEn: 'Character in a Mask',
    description: 'Tari Betawi yang menggunakan topeng dan dikenal sebagai bagian pembuka pertunjukan Topeng Betawi.',
    descriptionEn: 'A Betawi dance using masks, known as the opening part of the Topeng Betawi performance.',
    history: 'WBTb mencatat Topeng Tunggal sebagai seni pertunjukan Betawi dari Jakarta Timur. Tradisi Topeng Betawi tumbuh di masyarakat Betawi dan sering berkaitan dengan hajatan serta hiburan komunitas.',
    historyEn: 'WBTb records Topeng Tunggal as a Betawi performing art from East Jakarta. The Topeng Betawi tradition grew in the Betawi community and is often associated with celebrations and community entertainment.',
    costume: {
      head: 'Topeng sebagai unsur utama; aksesori kepala mengikuti karakter dan versi pertunjukan.', headEn: 'Mask as the main element; head accessories follow the character and performance version.',
      body: 'Busana tari Betawi berwarna cerah, dapat berupa atasan/kebaya tari, aksesori, dan selendang.', bodyEn: 'Brightly colored Betawi dance attire, which can be a dance top/kebaya, accessories, and shawl.',
      lower: 'Kain/rok panjang dengan celana dasar yang memungkinkan gerak.', lowerEn: 'Long cloth/skirt with basic pants that allow movement.'
    },
    music: 'Ansambel Topeng Betawi dapat melibatkan kendang, rebab, gong, kecrek, kromong, dan instrumen lain sesuai kelompok.', musicEn: 'The Topeng Betawi ensemble may involve kendang, rebab, gong, kecrek, kromong, and other instruments depending on the group.',
    video: 'videos/Topeng-Tunggal.mp4', youtube: 'https://youtu.be/5jOELuHlDF4?si=E9ttyD50vRQ4usC7', sources: [ { label: 'WBTb', url: 'https://budaya.data.kemdikbud.go.id/wbtb/objek/AA000215' } ], image: 'images/topengtunggal.jpg'
  },
  {
    id: 'yapong', name: 'Tari Yapong', island: 'jawa', origin: 'Betawi, Jakarta', originEn: 'Betawi, Jakarta',
    tagline: 'Semangat Betawi Modern', taglineEn: 'Modern Betawi Spirit',
    description: 'Tari kreasi yang mengambil inspirasi dari kebudayaan Betawi. Geraknya lincah, ekspresif, dan bersemangat.',
    descriptionEn: 'A creative dance inspired by Betawi culture. Its movements are agile, expressive, and energetic.',
    history: 'Yapong diciptakan oleh Bagong Kussudiardja untuk perayaan ulang tahun ke-450 Jakarta pada 1977. Karya awalnya menjadi bagian pertunjukan yang mengangkat cerita Pangeran Jayakarta.',
    historyEn: 'Yapong was created by Bagong Kussudiardja for the 450th anniversary of Jakarta in 1977. The initial work was part of a performance that raised the story of Prince Jayakarta.',
    costume: {
      head: 'Hiasan kepala/aksesori yang mengambil inspirasi dari busana Betawi, berbeda menurut koreografi.', headEn: 'Head ornaments/accessories inspired by Betawi attire, differing by choreography.',
      body: 'Busana tari warna cerah dengan ornamen Betawi; selendang dapat menjadi unsur gerak.', bodyEn: 'Brightly colored dance attire with Betawi ornaments; shawl can be a movement element.',
      lower: 'Kain atau rok tari dengan celana dasar untuk mendukung gerak lincah.', lowerEn: 'Dance cloth or skirt with basic pants to support agile movements.'
    },
    music: 'Aransemen panggung memadukan unsur ritmis Betawi dengan komposisi modern; tidak ada satu ansambel baku untuk semua versi.', musicEn: 'Stage arrangements combine Betawi rhythmic elements with modern compositions; there is no single standard ensemble for all versions.',
    video: 'videos/yapong.mp4', youtube: 'https://youtu.be/9oB6110x55w?si=V9GbU2OpNTRd0WoA', sources: [ { label: 'Balai Media Kebudayaan', url: 'https://balaimedia.kemenbud.go.id/' } ], image: 'images/yapong.jpeg'
  },
  {
    id: 'hudoq', name: 'Tari Hudoq', island: 'kalimantan', origin: 'Dayak, Kalimantan Timur', originEn: 'Dayak, East Kalimantan',
    tagline: 'Harapan Panen Melimpah', taglineEn: 'Hope for Abundant Harvest',
    description: 'Tradisi tari bertopeng yang dikenal di sejumlah komunitas Dayak, berkaitan dengan siklus pertanian.',
    descriptionEn: 'A masked dance tradition known in several Dayak communities, related to the agricultural cycle.',
    history: 'WBTb mencatat Hudoq dari Kabupaten Kutai Barat. Kajian tentang Hudoq Kita’ masyarakat Dayak Kenyah menghubungkan pertunjukan dengan upacara pertanian dan harapan atas hasil panen.',
    historyEn: 'WBTb records Hudoq from West Kutai Regency. A study of Hudoq Kita’ of the Dayak Kenyah community links the performance to agricultural ceremonies and hopes for harvest results.',
    costume: {
      head: 'Topeng berbentuk sosok simbolis atau makhluk tertentu, berbeda menurut kelompok.', headEn: 'Masks in the form of symbolic figures or certain creatures, differing by group.',
      body: 'Kostum dari daun, serat, bahan alam atau pakaian berhias sesuai varian.', bodyEn: 'Costumes from leaves, fibers, natural materials or decorated clothing according to variant.',
      lower: 'Penutup dari serat/daun atau pakaian dasar yang menyatu dengan kostum.', lowerEn: 'Coverings from fiber/leaves or basic clothing integrated with the costume.'
    },
    music: 'Gong, gendang, dan perkusi tradisional dapat mengiringi pertunjukan; ansambel berbeda menurut kelompok dan upacara.', musicEn: 'Gongs, drums, and traditional percussion may accompany the performance; ensembles differ by group and ceremony.',
    video: 'videos/Hudoq.mp4', youtube: 'https://youtu.be/t9o5e9yVfP0?si=feXYaXb8P6tK94uX', sources: [ { label: 'WBTb', url: 'https://budaya.data.kemdikbud.go.id/wbtb/objek/AA000693' } ], image: 'images/hudoq.jpg'
  },
  {
    id: 'baksa-kembang', name: 'Tari Baksa Kembang', island: 'kalimantan', origin: 'Banjar, Kalimantan Selatan', originEn: 'Banjar, South Kalimantan',
    tagline: 'Kelembutan Sang Putri', taglineEn: 'The Gentleness of the Princess',
    description: 'Tari klasik Banjar yang dikenal sebagai tari penyambutan dan penghormatan, penari bergerak lembut sambil membawa rangkaian bunga.',
    descriptionEn: 'A classical Banjar dance known as a welcome and honor dance, dancers move gently while carrying flower arrangements.',
    history: 'WBTb menjelaskan bahwa Baksa Kembang berkembang di keraton Banjar dan dahulu ditarikan putri-putri keraton. Kemudian tarian menyebar ke luar lingkungan istana.',
    historyEn: 'WBTb explains that Baksa Kembang developed in the Banjar palace and was once danced by palace princesses. Then the dance spread outside the palace environment.',
    costume: {
      head: 'Sanggul/gelung dengan kembang goyang, roncean bunga, atau hiasan kepala khas Banjar.', headEn: 'Bun with kembang goyang, flower strands, or typical Banjar head ornaments.',
      body: 'Baju tari Banjar dengan hiasan dan aksesori seperti kalung atau ornamen dada.', bodyEn: 'Banjar dance attire with decorations and accessories such as necklaces or chest ornaments.',
      lower: 'Kain panjang atau sarung bermotif sebagai bawahan.', lowerEn: 'Long cloth or patterned sarong as lower garment.'
    },
    music: 'Gamelan Banjar atau ansambel tradisional setempat, yang dapat melibatkan babun/gendang, gong, dan instrumen melodis.', musicEn: 'Banjar gamelan or local traditional ensemble, which may involve babun/drums, gongs, and melodic instruments.',
    video: 'videos/Baksa-Kembang.mp4', youtube: 'https://youtu.be/QVDYR0wM_C8?si=lDJt9lXjgXGGJgDP', sources: [ { label: 'WBTb', url: 'https://budaya.data.kemdikbud.go.id/wbtb/objek/AA000158' } ], image: 'images/baksakambang.jpg'
  },
  {
    id: 'monong', name: 'Tari Monong', island: 'kalimantan', origin: 'Dayak, Kalimantan Barat', originEn: 'Dayak, West Kalimantan',
    tagline: 'Tari Penyembuhan', taglineEn: 'Healing Dance',
    description: 'Tari yang dalam beberapa konteks dikaitkan dengan tari penyembuhan atau Balian, berhubungan dengan praktik ritual sebagian masyarakat Dayak.',
    descriptionEn: 'A dance that in some contexts is associated with healing or Balian, related to the ritual practices of some Dayak communities.',
    history: 'Monong berakar pada praktik ritual lokal yang dapat dipimpin oleh orang dengan peran khusus dalam upacara. Versi festival dapat berupa adaptasi panggung.',
    historyEn: 'Monong is rooted in local ritual practices that can be led by people with special roles in ceremonies. Festival versions may be stage adaptations.',
    costume: {
      head: 'Penutup atau hiasan tradisional sesuai komunitas; tidak ada model universal.', headEn: 'Traditional coverings or ornaments according to community; no universal model.',
      body: 'Pakaian adat atau kostum ritual dengan kain dan manik-manik setempat.', bodyEn: 'Traditional clothing or ritual costumes with local fabrics and beads.',
      lower: 'Kain, celana atau sarung sesuai praktik komunitas dan versi pertunjukan.', lowerEn: 'Cloth, pants or sarong according to community practice and performance version.'
    },
    music: 'Gendang, gong dan vokal/mantra dapat hadir dalam bentuk ritual tertentu.', musicEn: 'Drums, gongs and vocals/mantras may be present in certain ritual forms.',
    video: 'videos/Monong.mp4', youtube: 'https://youtu.be/QvpCcy1Udt0?si=ZLEM-buNi5FexzIb', sources: [ { label: 'Portal WBTb', url: 'https://budaya.data.kemdikbud.go.id/wbtb' } ], image: 'images/monong.jpg'
  },
  {
    id: 'maengket', name: 'Tari Maengket', island: 'sulawesi', origin: 'Minahasa, Sulawesi Utara', originEn: 'Minahasa, North Sulawesi',
    tagline: 'Membangkitkan Semangat', taglineEn: 'Awakening the Spirit',
    description: 'Tari kelompok Minahasa yang menggabungkan gerak serempak dan nyanyian, berkaitan dengan kehidupan komunal dan ungkapan syukur.',
    descriptionEn: 'A Minahasa group dance combining synchronized movements and singing, related to communal life and expressions of gratitude.',
    history: 'WBTb mencatat Maengket dari Kabupaten Minahasa. Kata “maengket” berkaitan dengan “engket”, termasuk gerak mengangkat tumit atau berjingkat mengikuti lagu dan makna membangkitkan semangat.',
    historyEn: 'WBTb records Maengket from Minahasa Regency. The word "maengket" is related to "engket", including the movement of lifting the heels or tiptoeing to the song and the meaning of awakening the spirit.',
    costume: {
      head: 'Perempuan dapat memakai sanggul dan hiasan; laki-laki menggunakan ikat/penutup kepala sesuai kelompok.', headEn: 'Women may wear buns and ornaments; men use headbands/head coverings according to group.',
      body: 'Busana tradisional Minahasa; perempuan memakai atasan/kebaya dan selendang, laki-laki memakai pakaian adat.', bodyEn: 'Traditional Minahasa attire; women wear tops/kebaya and shawls, men wear traditional clothing.',
      lower: 'Kain panjang/rok bagi perempuan dan celana panjang bagi laki-laki; versi kontemporer bervariasi.', lowerEn: 'Long cloth/skirt for women and long pants for men; contemporary versions vary.'
    },
    music: 'Nyanyian kelompok merupakan unsur utama, dengan iringan ritmis tradisional sesuai versi.', musicEn: 'Group singing is the main element, with traditional rhythmic accompaniment according to version.',
    video: 'videos/maengket.mp4', youtube: 'https://youtu.be/Tfzf9rX1OfQ?si=h0B3DcYd289V-8mr', sources: [ { label: 'WBTb', url: 'https://budaya.data.kemdikbud.go.id/wbtb/objek/AA000717' } ], image: 'images/maengket.jpeg'
  },
  {
    id: 'lumense', name: 'Tari Lumense', island: 'sulawesi', origin: 'Bombana, Sulawesi Tenggara', originEn: 'Bombana, Southeast Sulawesi',
    tagline: 'Menolak Keburukan', taglineEn: 'Warding Off Evil',
    description: 'Tari tradisional dari Kabupaten Bombana yang dikaitkan dengan masyarakat Kabaean, menonjolkan formasi kelompok dan gerak ritmis.',
    descriptionEn: 'A traditional dance from Bombana Regency associated with the Kabaean community, highlighting group formations and rhythmic movements.',
    history: 'WBTb menetapkan Lumense sebagai warisan budaya dari Kabupaten Bombana pada 2022. Tradisi ini terkait dengan komunitas Pulau Kabaena.',
    historyEn: 'WBTb designated Lumense as cultural heritage from Bombana Regency in 2022. This tradition is related to the Kabaena Island community.',
    costume: {
      head: 'Hiasan kepala tradisional atau aksesori yang menyesuaikan kelompok.', headEn: 'Traditional head ornaments or accessories according to the group.',
      body: 'Busana adat setempat dengan kain dan ornamen; versi festival dapat memakai warna seragam.', bodyEn: 'Local traditional attire with fabrics and ornaments; festival versions may use uniform colors.',
      lower: 'Sarung atau kain panjang sebagai bawahan; alas kaki sesuai konteks.', lowerEn: 'Sarong or long cloth as lower garment; footwear according to context.'
    },
    music: 'Iringan perkusi dan nyanyian/seruan dapat digunakan sesuai versi.', musicEn: 'Percussion accompaniment and singing/shouts may be used according to version.',
    video: 'videos/Lumense.mp4', youtube: 'https://youtu.be/tSrFMTqdmPU?si=OYQMIbP7N0c5DO1c', sources: [ { label: 'WBTb', url: 'https://budaya.data.kemdikbud.go.id/wbtb/objek/AA001738' } ], image: 'images/lumense.jpg'
  },
  {
    id: 'dero', name: 'Tari Dero / Modero', island: 'sulawesi', origin: 'Sulawesi Tengah', originEn: 'Central Sulawesi',
    tagline: 'Kebersamaan dalam Lingkaran', taglineEn: 'Togetherness in a Circle',
    description: 'Tari pergaulan di sejumlah wilayah Sulawesi Tengah. Peserta membentuk lingkaran dan bergerak berpegangan tangan mengikuti irama musik.',
    descriptionEn: 'A social dance in several areas of Central Sulawesi. Participants form a circle and move holding hands to the rhythm of the music.',
    history: 'Dero berkembang dalam kehidupan sosial masyarakat Sulawesi Tengah dan sering dikaitkan dengan perayaan, pesta adat, atau pertemuan komunitas.',
    historyEn: 'Dero developed in the social life of the Central Sulawesi community and is often associated with celebrations, traditional parties, or community meetings.',
    costume: {
      head: 'Tidak selalu memiliki hiasan khusus; pakaian mengikuti konteks acara.', headEn: 'Does not always have special ornaments; clothing follows the event context.',
      body: 'Pada pentas resmi dapat memakai busana tradisional Sulawesi Tengah; dalam pergaulan bisa memakai pakaian pesta.', bodyEn: 'At official performances may wear traditional Central Sulawesi attire; in social settings may wear party clothes.',
      lower: 'Bawahan mengikuti busana; tidak ada satu kostum baku untuk semua Dero.', lowerEn: 'Lower garment follows the attire; there is no single standard costume for all Dero.'
    },
    music: 'Nyanyian dan musik lokal; pertunjukan kontemporer dapat memakai keyboard atau aransemen modern.', musicEn: 'Local singing and music; contemporary performances may use keyboards or modern arrangements.',
    video: 'videos/DeroMadero.mp4', youtube: 'https://youtu.be/cRXUP0wRAK0?si=F2As60bfpzxdH26i', sources: [ { label: 'Dinas Pariwisata Sulawesi Tengah', url: 'https://dispar.sultengprov.go.id/' } ], image: 'images/dero.jpg'
  },
  {
    id: 'caci', name: 'Tari Caci', island: 'nusra', origin: 'Manggarai, Nusa Tenggara Timur', originEn: 'Manggarai, East Nusa Tenggara',
    tagline: 'Adu Ketangkasan', taglineEn: 'Agility Duel',
    description: 'Tradisi pertunjukan masyarakat Manggarai yang mempertemukan dua peserta dalam adu ketangkasan menggunakan cambuk dan perisai.',
    descriptionEn: 'A performance tradition of the Manggarai community that brings together two participants in an agility duel using whips and shields.',
    history: 'WBTb mencatat Caci dari Kabupaten Manggarai dan menyebut makna simbolis yang berkaitan dengan keberanian, kemegahan, keramaian, serta sportivitas.',
    historyEn: 'WBTb records Caci from Manggarai Regency and mentions symbolic meanings related to courage, grandeur, festivity, and sportsmanship.',
    costume: {
      head: 'Ikat kepala atau penutup kepala dengan ornamen; perlindungan kepala/wajah merupakan bagian penting.', headEn: 'Headbands or head coverings with ornaments; head/face protection is an important part.',
      body: 'Pakaian tradisional Manggarai dan perlengkapan pertunjukan; properti utama mencakup cambuk dan perisai.', bodyEn: 'Traditional Manggarai clothing and performance equipment; main properties include whips and shields.',
      lower: 'Kain/sarung tradisional dan pakaian yang memudahkan gerak.', lowerEn: 'Traditional cloth/sarong and clothing that facilitates movement.'
    },
    music: 'Gong, gendang, dan nyanyian tradisional dapat mengiringi; susunan berbeda menurut kelompok dan acara.', musicEn: 'Gongs, drums, and traditional singing may accompany; arrangements differ by group and event.',
    video: 'videos/Caci.mp4', youtube: 'https://youtu.be/bhW0LgMaFKg?si=sWzd0io3pXzllTgQ', sources: [ { label: 'WBTb', url: 'https://budaya.data.kemdikbud.go.id/wbtb/objek/AA000191' } ], image: 'images/caci.jpg'
  },
  {
    id: 'likurai', name: 'Tari Likurai', island: 'nusra', origin: 'Belu, Nusa Tenggara Timur', originEn: 'Belu, East Nusa Tenggara',
    tagline: 'Irama Gendang Kecil', taglineEn: 'Rhythm of the Small Drum',
    description: 'Seni pertunjukan masyarakat Belu yang menonjolkan irama gendang kecil dan gerak kelompok.',
    descriptionEn: 'A performance art of the Belu community that highlights the rhythm of the small drum and group movements.',
    history: 'WBTb mencatat Likurai dari Kabupaten Belu. Tradisi ini berkaitan dengan kehidupan masyarakat setempat dan permainan gendang.',
    historyEn: 'WBTb records Likurai from Belu Regency. This tradition is related to the local community life and drum playing.',
    costume: {
      head: 'Hiasan kepala atau ikat kepala tradisional sesuai komunitas.', headEn: 'Traditional head ornaments or headbands according to community.',
      body: 'Busana adat dengan tenun ikat dan motif setempat.', bodyEn: 'Traditional attire with ikat weaving and local motifs.',
      lower: 'Kain tenun dililitkan sebagai bawahan; alas kaki mengikuti konteks.', lowerEn: 'Woven cloth wrapped as lower garment; footwear according to context.'
    },
    music: 'Gendang kecil yang dimainkan penari merupakan unsur utama; ansambel tambahan dapat hadir pada versi panggung.', musicEn: 'The small drum played by the dancers is the main element; additional ensembles may be present in stage versions.',
    video: 'videos/Likurai.mp4', youtube: 'https://youtu.be/od9SKNapDYs?si=GHCBy7DrMWgQnzDw', sources: [ { label: 'WBTb', url: 'https://budaya.data.kemdikbud.go.id/wbtb/objek/AA001738' } ], image: 'images/likurai.jpg'
  },
  {
    id: 'lenso', name: 'Tari Lenso', island: 'maluku', origin: 'Ambon, Maluku', originEn: 'Ambon, Maluku',
    tagline: 'Tari Pergaulan Lincah', taglineEn: 'Agile Social Dance',
    description: 'Tari pergaulan yang memakai saputangan atau lenso sebagai properti. Gerakannya lincah dan komunikatif.',
    descriptionEn: 'A social dance using handkerchiefs or lenso as properties. Its movements are agile and communicative.',
    history: 'WBTb mencatat Lenso dari Kota Ambon dan menyebut persebarannya di Pulau Ambon, Seram, dan Kepulauan Lease.',
    historyEn: 'WBTb records Lenso from Ambon City and mentions its spread on Ambon Island, Seram, and the Lease Islands.',
    costume: {
      head: 'Hiasan rambut atau aksesori kepala sesuai busana adat setempat.', headEn: 'Hair ornaments or head accessories according to local traditional attire.',
      body: 'Busana tradisional Maluku atau pakaian pesta sesuai kelompok.', bodyEn: 'Traditional Maluku attire or party clothes according to group.',
      lower: 'Kain/sarung atau rok sebagai bawahan; lenso dibawa di tangan.', lowerEn: 'Cloth/sarong or skirt as lower garment; lenso carried in hand.'
    },
    music: 'Musik lokal dapat melibatkan tifa, gong, atau instrumen ritmis/melodis sesuai kelompok.', musicEn: 'Local music may involve tifa, gongs, or rhythmic/melodic instruments according to group.',
    video: 'videos/Lenso.mp4', youtube: 'https://youtu.be/ilFaPwnhJPc?si=dnKzD2YyOsHaZ0v-', sources: [ { label: 'WBTb', url: 'https://budaya.data.kemdikbud.go.id/wbtb/objek/AA000813' } ], image: 'images/lenso.jpg'
  },
  {
    id: 'saureka', name: 'Tari Saureka-reka', island: 'maluku', origin: 'Maluku', originEn: 'Maluku',
    tagline: 'Kelincahan dan Koordinasi', taglineEn: 'Agility and Coordination',
    description: 'Tarian yang menonjolkan kelincahan dan koordinasi. Beberapa orang menggerakkan pelepah sagu secara berirama, sementara penari melompat di antara celahnya.',
    descriptionEn: 'A dance that highlights agility and coordination. Several people move sago fronds rhythmically while dancers jump between the gaps.',
    history: 'Saureka-reka dikenal melalui penggunaan gaba-gaba, yaitu pelepah sagu, sebagai unsur utama permainan ritmis. Tradisi ini memperlihatkan hubungan lingkungan dan seni gerak.',
    historyEn: 'Saureka-reka is known through the use of gaba-gaba, namely sago fronds, as the main element of rhythmic play. This tradition shows the relationship between the environment and movement art.',
    costume: {
      head: 'Aksesori bunga atau hiasan tradisional sesuai kelompok.', headEn: 'Flower accessories or traditional ornaments according to group.',
      body: 'Busana adat Maluku atau busana panggung yang dipilih kelompok.', bodyEn: 'Traditional Maluku attire or stage attire chosen by the group.',
      lower: 'Kain/rok/sarung yang memungkinkan gerak aman dan leluasa.', lowerEn: 'Cloth/skirt/sarong that allows safe and free movement.'
    },
    music: 'Tepukan, nyanyian, tifa atau musik lokal dapat digunakan; ketukan gaba-gaba sendiri juga menjadi sumber ritme.', musicEn: 'Clapping, singing, tifa or local music may be used; the beat of gaba-gaba itself is also a source of rhythm.',
    video: 'videos/Saureka-reka.mp4', youtube: 'https://youtu.be/qv0bXaCFZ00?si=gGNwZ-ms73XCimVO', sources: [ { label: 'Tribrata News', url: 'https://tribratanews.polri.go.id/' } ], image: 'images/reka.jpg'
  },
  {
    id: 'soya-soya', name: 'Tari Soya-Soya', island: 'maluku', origin: 'Ternate, Maluku Utara', originEn: 'Ternate, North Maluku',
    tagline: 'Semangat Keprajuritan', taglineEn: 'Warrior Spirit',
    description: 'Tari heroik dari Ternate yang menampilkan gerak dinamis, formasi kelompok, dan properti yang menggambarkan perlengkapan prajurit.',
    descriptionEn: 'A heroic dance from Ternate featuring dynamic movements, group formations, and properties depicting soldier equipment.',
    history: 'WBTb mengaitkan Soya-Soya dengan masa Sultan Baabullah pada abad ke-16 dan narasi perlawanan terhadap Portugis setelah Sultan Khairun wafat pada 1570.',
    historyEn: 'WBTb links Soya-Soya with the era of Sultan Baabullah in the 16th century and the narrative of resistance against the Portuguese after Sultan Khairun died in 1570.',
    costume: {
      head: 'Ikat atau penutup kepala dengan ornamen prajurit.', headEn: 'Headbands or head coverings with soldier ornaments.',
      body: 'Pakaian bergaya prajurit dan aksesori yang menonjolkan karakter heroik.', bodyEn: 'Soldier-style clothing and accessories that highlight heroic character.',
      lower: 'Celana panjang atau bawahan yang memudahkan gerak; properti dapat berupa perisai dan pedang tiruan.', lowerEn: 'Long pants or lower garments that facilitate movement; properties may include shields and imitation swords.'
    },
    music: 'Tifa, gong, dan perkusi tradisional Maluku Utara dapat mengiringi; susunan bergantung pada kelompok.', musicEn: 'Tifa, gongs, and traditional North Maluku percussion may accompany; arrangement depends on the group.',
    video: 'videos/Soya-Soya.mp4', youtube: 'https://youtu.be/cekLGZKcxNg?si=DMVgBe5CF0epNxPn', sources: [ { label: 'WBTb', url: 'https://budaya.data.kemdikbud.go.id/wbtb/objek/AA000223' } ], image: 'images/soya.jpg'
  },
  {
    id: 'cakalele', name: 'Tari Cakalele', island: 'maluku', origin: 'Maluku', originEn: 'Maluku',
    tagline: 'Tari Perang Penuh Energi', taglineEn: 'Energetic War Dance',
    description: 'Tari perang yang dikenal di Maluku. Penari menampilkan gerak tegas dan penuh energi dengan perlengkapan yang merepresentasikan senjata.',
    descriptionEn: 'A war dance known in Maluku. Dancers perform firm and energetic movements with equipment representing weapons.',
    history: 'Cakalele mempunyai variasi lokal di kawasan Maluku. Ia sering dikaitkan dengan tradisi perang dan upacara adat, tetapi fungsi serta makna tidak sama di semua komunitas.',
    historyEn: 'Cakalele has local variations in the Maluku region. It is often associated with war traditions and traditional ceremonies, but the function and meaning are not the same in all communities.',
    costume: {
      head: 'Ikat kepala, penutup kepala atau hiasan bulu sesuai tradisi lokal.', headEn: 'Headbands, head coverings or feather ornaments according to local tradition.',
      body: 'Busana adat/prajurit; dapat membawa salawaku/perisai dan parang atau pedang tiruan menurut versi.', bodyEn: 'Traditional/warrior attire; may carry salawaku/shield and machete or imitation sword according to version.',
      lower: 'Kain atau celana yang mendukung langkah kuat; motif mengikuti kelompok.', lowerEn: 'Cloth or pants that support strong steps; motifs follow the group.'
    },
    music: 'Tifa, gong dan perkusi lokal dapat mengiringi. Ritme kuat membentuk karakter tari perang.', musicEn: 'Tifa, gongs and local percussion may accompany. Strong rhythm shapes the war dance character.',
    video: 'videos/cakalele.mp4', youtube: 'https://youtu.be/dDLsSW0sU2I?si=pg28fmGoEZP6YUnm', sources: [ { label: 'Portal WBTb', url: 'https://budaya.data.kemdikbud.go.id/wbtb' } ], image: 'images/cakalele.jpeg'
  },
  {
    id: 'yamko', name: 'Tari Yamko Rambe Yamko', island: 'papua', origin: 'Papua', originEn: 'Papua',
    tagline: 'Semangat Persatuan dan Keberanian', taglineEn: 'Spirit of Unity and Bravery',
    description: 'Tari perang dan pergaulan khas Papua yang enerjik dan dinamis, menggambarkan kegagahan prajurit serta rasa cinta tanah air.',
    descriptionEn: 'An energetic and dynamic Papuan war and social dance depicting the bravery of warriors and love for the homeland.',
    history: 'Tari Yamko Rambe Yamko diiringi oleh nyanyian rakyat Papua yang sangat legendaris, mencerminkan keteguhan hati pahlawan dan kerukunan antarsuku di bumi Cenderawasih.',
    historyEn: 'Yamko Rambe Yamko Dance is accompanied by the legendary Papuan folk song, reflecting the determination of heroes and inter-tribal harmony in the land of Papua.',
    costume: {
      head: 'Hiasan kepala dari bulu burung kasuari atau rumbai khas Papua.', headEn: 'Headpiece made of cassowary bird feathers or Papuan tassels.',
      body: 'Pakaian adat berhias rumbai dan lukisan tubuh (body painting) etnis Papua.', bodyEn: 'Traditional dress adorned with tassels and ethnic Papuan body painting.',
      lower: 'Rok rumbai dari daun sagu atau serat kayu alami.', lowerEn: 'Fringed skirt made of sago leaves or natural wood fiber.'
    },
    music: 'Tifa, perkusi Papua, dan lantunan lagu Yamko Rambe Yamko yang penuh ritme dan gelora.', musicEn: 'Tifa drums, Papuan percussion, and the spirited singing of Yamko Rambe Yamko.',
    video: 'videos/Yamko-Rambe-Yamko.mp4', youtube: 'https://youtu.be/RXjCEcBWBmg?si=jTSZdvhFZDkVFkqx',
    sources: [ { label: 'Kemendikbud WBTb', url: 'https://budaya.data.kemdikbud.go.id/wbtb' } ], image: 'images/yamko.jpg'
  },
  {
    id: 'sajojo', name: 'Tari Sajojo', island: 'papua', origin: 'Papua', originEn: 'Papua',
    tagline: 'Keceriaan Tari Pergaulan', taglineEn: 'Joyful Social Dance',
    description: 'Tari pergaulan Papua yang populer melalui langkah berulang, lompatan, dan gerak kelompok yang mudah diikuti.',
    descriptionEn: 'A Papuan social dance popular through repeated steps, jumps, and easy-to-follow group movements.',
    history: 'Sajojo dikenal luas sebagai tari pergaulan Papua dan semakin populer melalui pertunjukan kelompok serta media. Bentuk panggung yang dikenal luas menekankan energi dan kebersamaan.',
    historyEn: 'Sajojo is widely known as a Papuan social dance and became increasingly popular through group performances and media. The well-known stage form emphasizes energy and togetherness.',
    costume: {
      head: 'Ikat kepala atau hiasan bulu pada sejumlah versi panggung, bukan ketentuan universal.', headEn: 'Headbands or feather ornaments in some stage versions, not a universal rule.',
      body: 'Busana pertunjukan yang mengambil inspirasi dari ragam hias Papua, dapat berupa rompi dan aksesori manik-manik.', bodyEn: 'Performance attire inspired by Papuan decorations, may be vests and beaded accessories.',
      lower: 'Rok rumbai atau bawahan pertunjukan; versi sekolah sering memakai kostum yang lebih praktis.', lowerEn: 'Fringed skirts or performance lower garments; school versions often use more practical costumes.'
    },
    music: 'Lagu “Sajojo” dan aransemen musiknya menjadi pengiring yang dikenal luas. Versi panggung dapat memakai instrumen modern.', musicEn: 'The song "Sajojo" and its musical arrangement are widely known accompaniments. Stage versions may use modern instruments.',
    video: 'videos/Sajojo.mp4', youtube: 'https://youtu.be/0GvMtF5VNKk?si=Qgp13ug_uNzf-_8K', sources: [ { label: 'Portal pemerintah daerah Papua', url: 'https://papua.go.id/' } ], image: 'images/sajojo.jpg'
  },
  {
    id: 'musyoh', name: 'Tari Musyoh', island: 'papua', origin: 'Papua', originEn: 'Papua',
    tagline: 'Menenteramkan Roh', taglineEn: 'Soothe the Soul',
    description: 'Tarian yang berhubungan dengan ritual untuk menenangkan roh orang yang meninggal dalam keadaan tidak wajar. Makna serta pelaksanaannya harus dijelaskan secara hati-hati.',
    descriptionEn: 'A dance related to rituals to soothe the souls of those who died in abnormal circumstances. Its meaning and implementation must be explained carefully.',
    history: 'Penjelasan populer menghubungkan Musyoh dengan ritual pemulihan keseimbangan setelah kematian yang dianggap tidak wajar. Profil ini memerlukan validasi dari komunitas atau peneliti.',
    historyEn: 'Popular explanations link Musyoh with rituals to restore balance after a death considered abnormal. This profile requires validation from the community or researchers.',
    costume: {
      head: 'Ikat kepala atau hiasan tradisional pada versi pertunjukan; perlu dikonfirmasi sesuai komunitas.', headEn: 'Headbands or traditional ornaments in performance versions; needs confirmation according to community.',
      body: 'Busana adat dan ornamen tubuh dapat berbeda antarkelompok.', bodyEn: 'Traditional attire and body ornaments may differ between groups.',
      lower: 'Rok rumbai atau bawahan tradisional mungkin dipakai pada sebagian pementasan, tetapi bukan kostum baku.', lowerEn: 'Fringed skirts or traditional lower garments may be used in some performances, but are not standard costumes.'
    },
    music: 'Daftar alat musik dan vokal perlu diverifikasi pada versi komunitas yang dimaksud. Jangan mengasumsikan tifa selalu menjadi satu-satunya pengiring.', musicEn: 'The list of musical instruments and vocals needs to be verified in the intended community version. Do not assume tifa is always the only accompaniment.',
    video: 'videos/Musyoh.mp4', youtube: 'https://youtu.be/iySsCl5FWpA?si=vqxIMccleO__Qz6n', sources: [ { label: 'Portal WBTb Indonesia', url: 'https://budaya.data.kemdikbud.go.id/wbtb' } ], image: 'images/musyoh.jpg'
  },

  // ================= 7 TARIAN BARU DENGAN VIDEO & YOUTUBE =================
  {
    id: 'sekapur-sirih', name: 'Tari Sekapur Sirih', island: 'sumatera', origin: 'Jambi', originEn: 'Jambi',
    tagline: 'Ketulusan Menyambut Tamu', taglineEn: 'Sincerity in Welcoming Guests',
    description: 'Tari persembahan tradisional Jambi untuk menyambut tamu agung dengan menyuguhkan cerana berisi sirih sebagai simbol ketulusan hati.',
    descriptionEn: 'A traditional Jambi welcoming dance honoring esteemed guests by offering a betel box (cerana) as a symbol of sincere hospitality.',
    history: 'Diciptakan oleh seniman Firdaus Chatab pada tahun 1962, Tari Sekapur Sirih diangkat dari kebiasaan adat Melayu Jambi dalam memuliakan tamu. Tarian ini telah ditetapkan sebagai Warisan Budaya Takbenda (WBTb) Indonesia.',
    historyEn: 'Created by artist Firdaus Chatab in 1962, Sekapur Sirih Dance is based on Jambi Malay customs of honoring guests. It is recognized as an Indonesian Intangible Cultural Heritage.',
    costume: {
      head: 'Tengkuluk atau sanggul bertatahkan hiasan bunga cempaka dan kembang goyang emas.', headEn: 'Tengkuluk headdress or hair bun adorned with cempaka flowers and golden kembang goyang.',
      body: 'Baju kurung Melayu Jambi bersulam benang emas dengan selendang songket tersampir.', bodyEn: 'Jambi Malay kurung blouse embroidered with gold threads and draped with a songket shawl.',
      lower: 'Kain songket Jambi bermotif khas seperti Batanghari atau Durian Pecah.', lowerEn: 'Jambi songket skirt with distinctive motifs such as Batanghari or Durian Pecah.'
    },
    music: 'Alunan musik Melayu perpaduan biola, akordeon, gendang Melayu, gong, dan gambus yang syahdu.', musicEn: 'Melodious Malay music blending violin, accordion, traditional drums, gong, and gambus lute.',
    video: 'videos/sekapur-sirih.mp4', youtube: 'https://youtu.be/_XthFFdz_jA?si=VHE7KssRA5o7-D45',
    sources: [ { label: 'Kemendikbud WBTb', url: 'https://budaya.data.kemdikbud.go.id/wbtb' } ], image: 'images/sekapur.jpeg'
  },
  {
    id: 'tanggai', name: 'Tari Tanggai', island: 'sumatera', origin: 'Sumatera Selatan', originEn: 'South Sumatra',
    tagline: 'Kelembutan Kuku Keemasan', taglineEn: 'Grace of Golden Nails',
    description: 'Tari penyambutan khas Palembang yang memukau dengan lentiknya kuku buatan (tanggai) berlapis emas dan gerak gemulai yang anggun.',
    descriptionEn: 'A captivating Palembang welcome dance characterized by delicate golden artificial nails (tanggai) and graceful movements.',
    history: 'Tari Tanggai berakar dari tradisi penghormatan zaman kerajaan Sriwijaya dan Palembang Darussalam, melambangkan keramahan, keterbukaan, dan kesucian hati masyarakat Sumatera Selatan kepada para tetamu.',
    historyEn: 'Rooted in the royal welcoming traditions of the Srivijaya era, Tanggai Dance represents warmth, openness, and purity in welcoming guests to South Sumatra.',
    costume: {
      head: 'Mahkota Gandik atau Cempako emas beserta hiasan sanggul tebeng melati.', headEn: 'Golden Gandik crown or Cempako tiara adorned with fresh jasmine hair accessories.',
      body: 'Baju kurung beludru bertabur manik emas dipadu selendang songket lepus Palembang.', bodyEn: 'Velvet kurung dress studded with golden beads paired with Palembang lepus songket sash.',
      lower: 'Kain songket Palembang asli tenunan benang emas mewah.', lowerEn: 'Authentic Palembang songket skirt woven with luxurious gold threads.'
    },
    music: 'Gending Sriwijaya dan ansambel gendang, akordeon, serta perkusi tradisional Sumatera Selatan.', musicEn: 'Gending Sriwijaya accompaniment featuring drums, accordion, and South Sumatran percussion.',
    video: 'videos/tanggai.mp4', youtube: 'https://youtu.be/6qLHV9IgY8Y?si=yyslOYONC4GZM_KO',
    sources: [ { label: 'Kemendikbud WBTb', url: 'https://budaya.data.kemdikbud.go.id/wbtb' } ], image: 'images/tanggai.jpg'
  },
  {
    id: 'melinting', name: 'Tari Melinting', island: 'sumatera', origin: 'Lampung Timur, Lampung', originEn: 'East Lampung, Lampung',
    tagline: 'Lentiknya Kipas Keratuan', taglineEn: 'Flickering Fans of Royalty',
    description: 'Tari klasik peninggalan Keratuan Melinting di Lampung Timur, dipenuhi gerak lincah penari pria dan gemulai penari wanita bersenjatakan kipas.',
    descriptionEn: 'A classical dance legacy of the Melinting Kingdom in East Lampung, featuring agile male dancers and graceful female fan-waving movements.',
    history: 'Diciptakan pada abad ke-16 oleh Pangeran Panembahan Mas Kudus, penguasa Keratuan Melinting. Awalnya merupakan tarian sakral keraton yang hanya ditarikan oleh keturunan bangsawan saat perayaan agung.',
    historyEn: 'Created in the 16th century by Prince Panembahan Mas Kudus of the Melinting Kingdom. Originally a sacred royal court dance performed exclusively by nobility.',
    costume: {
      head: 'Siger Lampung bertingkat emas untuk putri, dan kopiah emas atau ketong untuk putra.', headEn: 'Tiered golden Siger crown for female dancers and golden ketong/cap for male dancers.',
      body: 'Kebaya kurung beludru dipadu selempang tapis emas dan dua bilah kipas tangan.', bodyEn: 'Velvet kurung kebaya paired with golden tapis sash and two handheld fans.',
      lower: 'Kain Tapis Lampung benang emas bermotif kuno yang megah.', lowerEn: 'Regal Lampung Tapis woven cloth with ancient gold thread patterns.'
    },
    music: 'Kelittang, canang, tala, dan gendang tradisional Lampung bertempo dinamis.', musicEn: 'Kelittang gongs, canang, tala, and dynamic traditional Lampung drums.',
    video: 'videos/melinting.mp4', youtube: 'https://youtu.be/zT3JLEpcWzg?si=CLyeujQtt0kJQtwe',
    sources: [ { label: 'Kemendikbud WBTb', url: 'https://budaya.data.kemdikbud.go.id/wbtb' } ], image: 'images/melinting.jpg'
  },
  {
    id: 'gambyong', name: 'Tari Gambyong', island: 'jawa', origin: 'Surakarta, Jawa Tengah', originEn: 'Surakarta, Central Java',
    tagline: 'Pesona Gemulai Kasunanan', taglineEn: 'Graceful Charm of the Palace',
    description: 'Tari klasik Jawa gaya Surakarta yang anggun dan sensual, dibawakan penari wanita dengan keluwesan gerak sampur serta lirik mata yang memesona.',
    descriptionEn: 'An elegant and refined classical Javanese dance from Surakarta, performed with graceful sash movements and captivating eye expressions.',
    history: 'Berasal dari kesenian rakyat taledhek/tayub yang dikembangkan oleh seniman Mas Ajeng Gambyong pada abad ke-19, lalu disempurnakan di Keraton Kasunanan Surakarta menjadi tari persembahan istana.',
    historyEn: 'Originating from 19th-century folk taledhek performances by dancer Mas Ajeng Gambyong, then refined at the Surakarta Sunanate Palace into an esteemed court dance.',
    costume: {
      head: 'Sanggul ukel Jawa klasik dihiasi cunduk mentul emas dan ronce melati harum.', headEn: 'Classic Javanese ukel bun adorned with golden cunduk mentul pins and fragrant jasmine.',
      body: 'Kemben beludru emas dengan selendang/sampur sutra menjuntai.', bodyEn: 'Gold-accented velvet kemben bodice paired with a flowing silk sash (sampur).',
      lower: 'Kain batik Jawa motif klasik seperti Sidomukti, Parang Rusak, atau Truntum.', lowerEn: 'Javanese batik skirt featuring classic motifs like Sidomukti, Parang Rusak, or Truntum.'
    },
    music: 'Gamelan Jawa laras pelog/slendro lengkap dengan tembang gending lembut dari sinden.', musicEn: 'Javanese gamelan in pelog/slendro tuning accompanied by gentle sinden vocal chanting.',
    video: 'videos/gambyong.mp4', youtube: 'https://youtu.be/iGmYqU7pWvo?si=iCg6fPQ2M4TH5ndw',
    sources: [ { label: 'Kemendikbud WBTb', url: 'https://budaya.data.kemdikbud.go.id/wbtb' } ], image: 'images/gambyong.jpg'
  },
  {
    id: 'reog', name: 'Tari Reog Ponorogo', island: 'jawa', origin: 'Ponorogo, Jawa Timur', originEn: 'Ponorogo, East Java',
    tagline: 'Kedigdayaan Singo Barong', taglineEn: 'Might of the Singo Barong',
    description: 'Seni pertunjukan kolosal legendaris yang menampilkan topeng kepala singa berhias bulu merak raksasa seberat hingga 50 kg yang dipikul dengan gigi.',
    descriptionEn: 'A legendary colossal performing art featuring a giant lion-head mask adorned with peacock feathers weighing up to 50 kg carried by teeth.',
    history: 'Reog Ponorogo berakar dari kisah legenda Prabu Klono Sewandono dan Singo Barong pada abad ke-15. Kesenian ini telah resmi diajukan ke UNESCO sebagai Warisan Budaya Takbenda Dunia.',
    historyEn: 'Rooted in the 15th-century legend of King Klono Sewandono and Singo Barong, Reog Ponorogo is officially nominated as UNESCO Intangible Cultural Heritage.',
    costume: {
      head: 'Dadak Merak raksasa, topeng Klono Sewandono bermahkota raja, dan topeng Bujangganong.', headEn: 'Gigantic Dadak Merak headpiece, crowned Klono Sewandono mask, and Bujangganong mask.',
      body: 'Busana ksatria berkuda kepang, rompi hitam bordir emas, dan selendang perwira.', bodyEn: 'Equestrian warrior attire, gold-embroidered black vest, and officer sashes.',
      lower: 'Celana hitam kombor berhias motif barong serta tali kolor putih khas Ponorogo.', lowerEn: 'Black loose kombor trousers paired with iconic white Ponorogo rope belts.'
    },
    music: 'Terompet reog meliuk-liuk, kendang kempul bergemuruh, kethuk, dan gong bertempo menggelegar.', musicEn: 'Piercing reog trumpet, thunderous drums, gongs, and pulsating East Javanese rhythm.',
    video: 'videos/reog.mp4', youtube: 'https://youtu.be/Z1NH12V119o?si=oiZc7wPTWeiMQs2n',
    sources: [ { label: 'UNESCO / Kemendikbud', url: 'https://budaya.data.kemdikbud.go.id/wbtb' } ], image: 'images/reog.jpeg'
  },
  {
    id: 'pendet', name: 'Tari Pendet', island: 'nusra', origin: 'Bali', originEn: 'Bali',
    tagline: 'Taburan Bunga Pemujaan', taglineEn: 'Shower of Sacred Blossoms',
    description: 'Tari upacara dan penyambutan khas Pulau Dewata di mana penari menaburkan kelopak bunga warna-warni dari bokor perak dengan tatapan mata seledet yang khas.',
    descriptionEn: 'An iconic Balinese temple and welcoming dance where dancers scatter fragrant flower petals from silver bowls with signature eye movements.',
    history: 'Awalnya merupakan tari sakral pemujaan di pura (wali) untuk menyambut turunnya para dewa, kemudian oleh seniman I Wayan Beratha pada tahun 1960-an dikembangkan menjadi tari penyambutan tamu agung.',
    historyEn: 'Originally a sacred temple offering dance (wali) welcoming the deities, later adapted in the 1960s by I Wayan Beratha into a celebrated welcoming dance.',
    costume: {
      head: 'Pusung tagel berhias bunga kamboja, mawar, dan semanggi emas berkilau.', headEn: 'Pusung tagel hair bun decorated with frangipani blossoms, roses, and gold semanggi.',
      body: 'Kemben prada warna kuning keemasan dipadu selendang merah menyala di dada.', bodyEn: 'Golden yellow prada cloth bodice paired with a radiant red chest sash.',
      lower: 'Kain tapih prada bermotif khas Bali dengan lipatan anggun.', lowerEn: 'Balinese prada woven skirt with graceful ceremonial pleats.'
    },
    music: 'Gamelan Gong Kebyar Bali bertempo lincah, berenergi, dan dinamis.', musicEn: 'Balinese Gong Kebyar gamelan with lively, vibrant, and energetic tempo.',
    video: 'videos/pendet.mp4', youtube: 'https://youtu.be/r93o8G3zEbc?si=VqM_tzF4Mk8xdc0Z',
    sources: [ { label: 'Kemendikbud WBTb', url: 'https://budaya.data.kemdikbud.go.id/wbtb' } ], image: 'images/pendet.jpg'
  },
  {
    id: 'gong', name: 'Tari Gong (Kancet Ledo)', island: 'kalimantan', origin: 'Dayak Kenyah, Kalimantan Timur', originEn: 'Dayak Kenyah, East Kalimantan',
    tagline: 'Keseimbangan di Atas Gong Perunggu', taglineEn: 'Equilibrium atop the Bronze Gong',
    description: 'Tari tradisional suku Dayak Kenyah yang memperlihatkan keanggunan seorang gadis Dayak menari dengan lemah lembut di atas permukaan gong perunggu kuno.',
    descriptionEn: 'A traditional Dayak Kenyah dance showcasing the supreme grace of a maiden balancing and dancing atop an ancient bronze gong.',
    history: 'Tari Kancet Ledo atau Tari Gong melambangkan kelembutan watak dan kemurnian putri Dayak yang mampu menjaga keseimbangan hidup di tengah alam rimba Borneo yang perkasa.',
    historyEn: 'Kancet Ledo or Gong Dance symbolizes the gentle nature and purity of a Dayak maiden maintaining life balance amidst Borneo\'s vast rainforest.',
    costume: {
      head: 'Ta\'a bertatahkan manik etnis Dayak dipadu bulu ekor burung enggang yang anggun.', headEn: 'Beaded Ta\'a headband decorated with majestic hornbill tail feathers.',
      body: 'Baju rompi Ta\'a beludru hitam berhias sulaman manik ornamen alam Dayak.', bodyEn: 'Black velvet Ta\'a vest adorned with nature-inspired Dayak beadwork.',
      lower: 'Rok beludru serasi berornamen manik kaca berkilau dan dua ikat bulu enggang di tangan.', lowerEn: 'Matching velvet skirt with glass beadwork and hornbill feather fans held in hands.'
    },
    music: 'Petikan dawai Sampe (sape) Dayak yang merdu dan syahdu.', musicEn: 'Melodic and meditative plucking of the Dayak Sampe (sape) lute.',
    video: 'videos/gong.mp4', youtube: 'https://youtu.be/qQuha5oCq_E?si=yfqfXCMb9J9KU6oa',
    sources: [ { label: 'Kemendikbud WBTb', url: 'https://budaya.data.kemdikbud.go.id/wbtb' } ], image: 'images/gong.jpg'
  }
];

const getDance = id => DANCES.find(d => d.id === id || (id === 'jo' && d.id === 'yamko'));
const dancesByIsland = island => DANCES.filter(d => d.island === island);

/* =========================================================
   DATA BLOG BERITA TARI
   ========================================================= */
const BLOG_POSTS = [
  { id: 'b1', category: 'festival', date: '25 April 2024', source: 'ANTARA News', title: 'Pemkot Solo siap gelar Solo Menari 2024 yang hadirkan 200 penari', titleEn: 'Solo City Government prepares Solo Menari 2024 featuring 200 dancers', excerpt: 'Pemerintah Kota Surakarta menyiapkan kegiatan Solo Menari 2024 dengan melibatkan 200 penari dari 15 sanggar. Salah satu karya pembukaan bertajuk “Animal Movement”.', excerptEn: 'Surakarta City Government prepares the Solo Menari 2024 event involving 200 dancers from 15 studios, featuring an opening work titled "Animal Movement".', link: 'https://www.antaranews.com/berita/4075509/pemkot-solo-siap-gelar-solo-menari-2024-yang-hadirkan-200-penari' },
  { id: 'b2', category: 'festival', date: '9 Juni 2024', source: 'ANTARA News', title: 'Festival Sulsel Menari libatkan 24 ribu penari', titleEn: 'South Sulawesi Dance Festival involves 24,000 dancers', excerpt: 'Festival Sulsel Menari diselenggarakan oleh Dinas Kebudayaan dan Pariwisata Sulawesi Selatan dengan tema “South Sulawesi in Harmony”.', excerptEn: 'South Sulawesi Dance Festival is organized by the South Sulawesi Culture and Tourism Office under the theme "South Sulawesi in Harmony".', link: 'https://www.antaranews.com/berita/4144320/festival-sulsel-menari-libatkan-24-ribu-penari' },
  { id: 'b3', category: 'generasi-muda', date: '7 Juli 2024', source: 'ANTARA News', title: 'Seratus orang lebih ikuti lomba tari tortor di CFD', titleEn: 'Over a hundred participants join Tor-Tor dance competition at CFD', excerpt: 'Lebih dari seratus peserta mengikuti lomba Tor-Tor di kawasan Hari Bebas Kendaraan Bermotor, Jalan Sudirman, Jakarta Pusat.', excerptEn: 'Over a hundred participants competed in the Tor-Tor dance contest during Car Free Day on Jalan Sudirman, Central Jakarta.', link: 'https://www.antaranews.com/berita/4185918/seratus-orang-lebih-ikuti-lomba-tari-tortor-di-cfd' },
  { id: 'b4', category: 'pelestarian', date: '19 Agustus 2024', source: 'ANTARA News', title: 'Kemenparekraf dan DPR-RI gelar ekspresi tari tradisional Bengkulu', titleEn: 'Tourism Ministry and DPR-RI hold Bengkulu traditional dance showcase', excerpt: 'Indeks berita ANTARA mencatat kegiatan ekspresi tari tradisional Bengkulu yang melibatkan Kementerian Pariwisata dan Ekonomi Kreatif serta DPR RI.', excerptEn: 'ANTARA news reports a traditional Bengkulu dance showcase jointly organized by the Ministry of Tourism and Creative Economy and the House of Representatives.', link: 'https://www.antaranews.com/tag/seni-tari-tradisional' },
  { id: 'b5', category: 'pelestarian', date: '26 Februari 2024', source: 'ANTARA News', title: 'Sandiaga minta diadakan festival Tari Topeng Majalengka agar tak punah', titleEn: 'Minister Sandiaga urges Majalengka Mask Dance festival to prevent extinction', excerpt: 'Menteri Pariwisata dan Ekonomi Kreatif saat itu, Sandiaga Uno, meminta penyelenggara IndoFringe@Sekolah mempertimbangkan festival Tari Topeng Majalengka.', excerptEn: 'Then Minister of Tourism and Creative Economy Sandiaga Uno called on school festival organizers to highlight the endangered Majalengka Mask Dance.', link: 'https://www.antaranews.com/berita/3983007/sandiaga-minta-diadakan-festival-tari-topeng-majalengka-agar-tak-punah' },
  { id: 'b6', category: 'festival', date: '17 Februari 2024', source: 'ANTARA News', title: 'Padnecwara padukan budaya Jawa dan China lewat Kusumaning Rat', titleEn: 'Padnecwara blends Javanese and Chinese cultures through Kusumaning Rat', excerpt: 'Kelompok Tari Padnecwara menampilkan “Lelangen Beksan: Kusumaning Rat” di Galeri Indonesia Kaya dalam rangka perayaan Imlek.', excerptEn: 'Padnecwara Dance Troupe performed "Lelangen Beksan: Kusumaning Rat" at Galeri Indonesia Kaya to celebrate Lunar New Year.', link: 'https://www.antaranews.com/berita/3969582/padnecwara-padukan-budaya-jawa-dan-china-lewat-kusumaning-rat' },
  { id: 'b7', category: 'prestasi', date: '12 Mei 2025', source: 'ANTARA News', title: 'Sanggar Tari dari Jaksel menangkan festival tari di Korea Selatan', titleEn: 'Dance studio from South Jakarta wins bronze at South Korea dance festival', excerpt: 'Sanggar Tari Svadara Warna Indonesia dari Jakarta Selatan meraih Bronze Award dalam Powerful Daegu Festival 2025.', excerptEn: 'Svadara Warna Indonesia Dance Studio from South Jakarta won the Bronze Award at the 2025 Powerful Daegu Festival.', link: 'https://www.antaranews.com/berita/4829653/sanggar-tari-dari-jaksel-menangkan-festival-tari-di-korea-selatan/' },
  { id: 'b8', category: 'festival', date: '12 Mei 2025', source: 'ANTARA News', title: 'Ribuan penari meriahkan acara Indonesia World Dance Festival 2025', titleEn: 'Thousands of dancers enliven Indonesia World Dance Festival 2025', excerpt: 'Ribuan penari memeriahkan Indonesia World Dance Festival 2025 di Gelanggang Remaja Bulungan.', excerptEn: 'Thousands of performers energized the Indonesia World Dance Festival 2025 at Bulungan Youth Center.', link: 'https://www.antaranews.com/berita/4829057/ribuan-penari-meriahkan-acara-indonesia-world-dance-festival-2025' },
  { id: 'b9', category: 'generasi-muda', date: '29 April 2025', source: 'ANTARA News', title: 'Generasi muda perlu dikenalkan tari tradisional', titleEn: 'Young generation needs introduction to traditional dance', excerpt: 'Budayawan dan praktisi seni Jose Rizal Manua menekankan perlunya dukungan untuk mengenalkan tari tradisional kepada generasi muda.', excerptEn: 'Cultural practitioner Jose Rizal Manua emphasized the urgent need for initiatives introducing traditional dance to younger generations.', link: 'https://www.antaranews.com/berita/4801757/generasi-muda-perlu-dikenalkan-tari-tradisional' },
  { id: 'b10', category: 'festival', date: '12 Oktober 2025', source: 'ANTARA News', title: 'Mal di Jakarta diserbu 600 peserta Indonesia Menari', titleEn: 'Jakarta mall packed with 600 participants of Indonesia Menari', excerpt: 'Sebanyak 600 peserta mengikuti kegiatan Indonesia Menari di pusat perbelanjaan Jakarta.', excerptEn: 'Up to 600 dancers took over Jakarta shopping malls for the annual energetic Indonesia Menari movement.', link: 'https://www.antaranews.com/berita/5169505/mal-di-jakarta-diserbu-600-peserta-indonesia-menari' },
  { id: 'b11', category: 'festival', date: '12 Oktober 2025', source: 'ANTARA News', title: 'Seribu penari tampil memukau dalam Indonesia Menari 2025 di Karawang', titleEn: 'One thousand dancers deliver stunning performance at Indonesia Menari 2025', excerpt: 'Sekitar seribu penari dari beragam kelompok usia tampil dalam Indonesia Menari 2025 di Karawang.', excerptEn: 'Approximately 1,000 dancers across diverse age groups gave a mesmerizing show at Indonesia Menari 2025 in Karawang.', link: 'https://www.antaranews.com/berita/5169701/seribu-penari-tampil-memukau-dalam-indonesia-menari-2025-di-karawang' },
  { id: 'b12', category: 'pelestarian', date: '27 Oktober 2025', source: 'ANTARA News', title: 'Album Asia: Menikmati suguhan Tari Gandrung di Banyuwangi', titleEn: 'Asia Album: Enjoying Gandrung Dance spectacle in Banyuwangi', excerpt: 'Festival Gandrung Sewu kembali digelar di Banyuwangi pada 25 Oktober 2025 dengan sekitar 1.300 penari.', excerptEn: 'The monumental Gandrung Sewu Festival returned to Banyuwangi with around 1,300 dancers on the coastal shore.', link: 'https://www.antaranews.com/berita/5201605/album-asia-menikmati-suguhan-tari-gandrung-di-banyuwangi' },
  { id: 'b13', category: 'prestasi', date: '16 November 2025', source: 'ANTARA News', title: 'KBRI: Indonesia tampilkan tari Pendet dan angklung di WMF 2025 Ottawa', titleEn: 'Indonesian Embassy: Pendet dance and angklung featured at WMF 2025 Ottawa', excerpt: 'Indeks ANTARA melaporkan penampilan Tari Pendet dan musik angklung oleh Indonesia dalam World Multicultural Festival 2025 di Ottawa.', excerptEn: 'ANTARA reports a showcase of Balinese Pendet dance and Sundanese angklung music at the World Multicultural Festival 2025 in Ottawa.', link: 'https://gorontalo.antaranews.com/tag/tari-tradisional-tarian' },
  { id: 'b14', category: 'prestasi', date: '19 April 2026', source: 'ANTARA News', title: 'TMII pecahkan rekor MURI tampilkan 1.000 penari', titleEn: 'TMII breaks MURI national record presenting 1,000 dancers', excerpt: 'Pagelaran “Gelora Nusantara” di Taman Mini Indonesia Indah mencatat rekor MURI untuk pagelaran medley tari dari asal daerah terbanyak.', excerptEn: 'The "Gelora Nusantara" performance at Taman Mini Indonesia Indah achieved a MURI record for the largest medley of regional dances.', link: 'https://www.antaranews.com/berita/5532980/tmii-pecahkan-rekor-muri-tampilkan-1000-penari' },
  { id: 'b15', category: 'pelestarian', date: '6 Juli 2026', source: 'ANTARA News', title: 'Tari Ujungan Bekasi siap tampil di Festival Lima Gunung 2026', titleEn: 'Bekasi Ujungan Dance ready to perform at Festival Lima Gunung 2026', excerpt: 'Tari Ujungan dari Bekasi disiapkan untuk tampil pada Festival Lima Gunung XXV.', excerptEn: 'Ujungan Dance from Bekasi prepares to stage an authentic showcase at the 25th Lima Gunung Festival.', link: 'https://www.antaranews.com/berita/5637953/tari-ujungan-bekasi-siap-tampil-di-festival-lima-gunung-2026' },
  { id: 'b16', category: 'prestasi', date: '12 September 2026', source: 'ANTARA News', title: 'Tarian Semarak Jali-Jali Betawi dalam ajang IICF pecahkan rekor MURI', titleEn: 'Betawi Semarak Jali-Jali dance breaks MURI record at IICF', excerpt: 'Tarian Semarak Jali-Jali Betawi yang melibatkan 2.713 penari dari 12 negara tampil dalam Indonesia International Culture Festival 2026.', excerptEn: 'The Betawi Semarak Jali-Jali performance involving 2,713 dancers from 12 countries achieved a MURI record during IICF 2026.', link: 'https://www.antaranews.com/berita/5738208/tarian-semarak-jalijali-betawi-dalam-ajang-iicf-pecahkan-rekor-muri' },
  { id: 'b17', category: 'pelestarian', date: '2 Oktober 2026', source: 'ANTARA News', title: 'Tari Lariangi asal Kaledupa', titleEn: 'Lariangi Dance from Kaledupa', excerpt: 'Tari Lariangi ditampilkan pada pembukaan Festival Wakatobi Wave. Berita menjelaskan bahwa tarian asal Kaledupa memadukan gerak dengan syair.', excerptEn: 'Lariangi Dance was featured at the opening of Wakatobi Wave Festival, seamlessly combining graceful choreography with ancient poetry.', link: 'https://sultra.antaranews.com/berita/542217/tari-lariangi-asal-kaledupa' }
];

const QUIZ_DATA = [
  { 
    question: 'Tari Saman berasal dari provinsi mana?', 
    questionEn: 'Which province does Saman Dance originate from?',
    options: ['Sumatra Utara', 'Aceh', 'Riau', 'Sumatra Barat'], 
    optionsEn: ['North Sumatra', 'Aceh', 'Riau', 'West Sumatra'],
    answer: 1, 
    explanation: 'Tari Saman berasal dari dataran tinggi Gayo, Aceh.',
    explanationEn: 'Saman Dance originates from the Gayo highlands in Aceh.'
  },
  { 
    question: 'Tarian yang menggunakan piring di telapak tangan adalah...', 
    questionEn: 'The traditional dance performed with plates on dancers\' palms is...',
    options: ['Tari Piring', 'Tari Kipas', 'Tari Lilin', 'Tari Payung'], 
    optionsEn: ['Piring Dance', 'Kipas Dance', 'Lilin Dance', 'Payung Dance'],
    answer: 0, 
    explanation: 'Tari Piring berasal dari Sumatra Barat dan menggunakan piring.',
    explanationEn: 'Piring Dance originates from West Sumatra and uses porcelain plates.'
  },
  { 
    question: 'Tari Kecak menceritakan kisah epos...', 
    questionEn: 'Kecak Dance narrates the epic story of...',
    options: ['Mahabharata', 'Ramayana', 'Arjuna Wiwaha', 'Panji Semirang'], 
    optionsEn: ['Mahabharata', 'Ramayana', 'Arjuna Wiwaha', 'Panji Semirang'],
    answer: 1, 
    explanation: 'Tari Kecak menceritakan tentang kisah Ramayana, terutama penyelamatan Sinta.',
    explanationEn: 'Kecak Dance portrays the Ramayana epic, focusing on Sita\'s rescue.'
  },
  { 
    question: 'Hiasan kepala penari Jawa Barat (Sunda) bernama...', 
    questionEn: 'The traditional headdress of West Javanese (Sundanese) dancers is called...',
    options: ['Gelung', 'Siger', 'Suntiang', 'Cunduk Mentul'], 
    optionsEn: ['Gelung', 'Siger', 'Suntiang', 'Cunduk Mentul'],
    answer: 1, 
    explanation: 'Siger adalah mahkota bertingkat khas Sunda. Suntiang dari Sumatra Barat.',
    explanationEn: 'Siger is the iconic tiered crown of Sundanese culture. Suntiang is from West Sumatra.'
  },
  { 
    question: 'Tari Bedhaya dari Yogyakarta dibawakan oleh berapa penari?', 
    questionEn: 'How many dancers perform the sacred Bedhaya Dance from Yogyakarta?',
    options: ['4 penari', '7 penari', '9 penari', '12 penari'], 
    optionsEn: ['4 dancers', '7 dancers', '9 dancers', '12 dancers'],
    answer: 2, 
    explanation: 'Tari Bedhaya dibawakan oleh 9 penari yang melambangkan 9 lubang hawa manusia.',
    explanationEn: 'Bedhaya Dance is performed by 9 dancers representing the 9 human bodily orifices.'
  },
  { 
    question: 'Burung yang menjadi simbol Tari Enggang dari Kalimantan adalah...', 
    questionEn: 'The sacred bird that inspires Enggang Dance from Kalimantan is...',
    options: ['Burung Cenderawasih', 'Burung Merak', 'Burung Enggang/Tingang', 'Burung Elang'], 
    optionsEn: ['Birds of Paradise', 'Peacock', 'Hornbill (Enggang/Tingang)', 'Eagle'],
    answer: 2, 
    explanation: 'Tari Enggang menghormati burung Enggang (Tingang) yang dianggap sakral oleh suku Dayak.',
    explanationEn: 'Enggang Dance honors the Hornbill bird, revered as sacred by Dayak people.'
  },
  { 
    question: 'Tari Yospan berasal dari pulau...', 
    questionEn: 'Yospan Dance originates from the island of...',
    options: ['Sumatra', 'Jawa', 'Sulawesi', 'Papua'], 
    optionsEn: ['Sumatra', 'Java', 'Sulawesi', 'Papua'],
    answer: 3, 
    explanation: 'Yospan adalah tarian pergaulan dari Papua (Yapen dan Waropen).',
    explanationEn: 'Yospan is a lively social friendship dance from Papua (Yapen and Waropen).'
  },
  { 
    question: 'Alat musik khas Papua yang digunakan mengiringi tari adalah...', 
    questionEn: 'The traditional drum from Papua used to accompany dances is...',
    options: ['Gamelan', 'Talempong', 'Tifa', 'Sape'], 
    optionsEn: ['Gamelan', 'Talempong', 'Tifa', 'Sape'],
    answer: 2, 
    explanation: 'Tifa adalah gendang khas Papua. Sape dari Kalimantan, Talempong dari Sumbar.',
    explanationEn: 'Tifa is the traditional Papua drum. Sape is from Kalimantan, Talempong from West Sumatra.'
  },
  { 
    question: 'Tarian yang berasal dari Sulawesi Selatan dengan gerakan lembut adalah...', 
    questionEn: 'The graceful traditional dance from South Sulawesi with slow, gentle motions is...',
    options: ['Tari Pakarena', 'Tari Jaipong', 'Tari Serimpi', 'Tari Legong'], 
    optionsEn: ['Pakarena Dance', 'Jaipong Dance', 'Serimpi Dance', 'Legong Dance'],
    answer: 0, 
    explanation: 'Tari Pakarena dari Makassar, Sulawesi Selatan, terkenal dengan kelembutannya.',
    explanationEn: 'Pakarena Dance from Makassar, South Sulawesi, is famed for its serene and gentle moves.'
  },
  { 
    question: 'Tari yang diakui UNESCO sebagai Warisan Budaya Takbenda pada 2011 adalah...', 
    questionEn: 'Which dance was officially inscribed on UNESCO\'s Intangible Cultural Heritage list in 2011?',
    options: ['Tari Kecak', 'Tari Piring', 'Tari Saman', 'Tari Legong'], 
    optionsEn: ['Kecak Dance', 'Piring Dance', 'Saman Dance', 'Legong Dance'],
    answer: 2, 
    explanation: 'Tari Saman diakui UNESCO pada 2011 sebagai Warisan Budaya Takbenda Manusia.',
    explanationEn: 'Saman Dance was inscribed on UNESCO\'s Intangible Cultural Heritage List in 2011.'
  }
];