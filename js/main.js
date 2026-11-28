/* =========================================================
   NusanTari — Main Engine
   ========================================================= */

const T = {
  en: {
    nav_home:'Home', nav_dances:'Dances', nav_quiz:'Quiz', nav_about:'About',
    nav_culture:'Culture', nav_blog:'Blog',
    tagline:'Discover • Learn • Preserve',
    tagline_1:'Discover', tagline_2:'Learn', tagline_3:'Preserve', footer_rights:'All rights reserved.',
    explore_map:'Explore Map',
    search_ph:'Search dances…',
    hero_eyebrow:'Traditional Dance Culture',
    hero_h1:'Explore<br>Indonesian Dances',
    hero_p:'Dive into the rich heritage of Indonesia through its traditional dances. Discover the stories, culture, and beauty behind every movement.',
    hero_btn:'Start with the Map →',
    reg_eyebrow:'The Archipelago of Dance',
    reg_h2:'Discover Dances Across Indonesia',
    reg_p:'Click a province on the map to jump straight to the dances of that region.',
    learn_more:'Open Full Map →',
    s1b:'More Than 1.300', s1s:'Traditional Dances',
    s2b:'34 Provinces', s2s:'Rich Cultural Diversity',
    s3b:'Endless Stories', s3s:'In Every Movement',
    feat_eyebrow:'What You Can Do',
    feat_h2:'Explore Every Layer of NusanTari',
    feat_p:'From maps to costumes, audio to quizzes — here is what this site offers.',
    f1h:'Explore Dances on the Map', f1p:'Click an island and see its dances instantly.', f1btn:'Open Map →',
    f2h:'Learn History & Meaning', f2p:'Read where each dance comes from and what it symbolizes.', f2btn:'Browse Dances →',
    f3h:'Know the Costume Details', f3p:'Head, body, and lower garments explained one by one.', f3btn:'See Costumes →',
    f4h:'Listen to the Music', f4p:'Hear the gamelan, drums, and chants that drive each dance.', f4btn:'Listen →',
    f5h:'Watch Performances', f5p:'Video and YouTube slots ready for real performances.', f5btn:'Watch →',
    f6h:'Read Dance News', f6p:'Awards, festivals, youth communities, and cultural facts.', f6btn:'Read Blog →',
    f7h:'Test Your Knowledge', f7p:'An interactive culture quiz to check what you have learned.', f7btn:'Take Quiz →',
    all:'All', none:'No dances found. Try another name or region.',
    detail:'Details', n_dances:'dances',
    h_dances:'Dances', s_dances:'Click a region on the map to see its dances.',
    h_quiz:'Culture Quiz', s_quiz:'Test how much you know about Indonesian traditional dances.',
    quiz_start_h:'Ready to test your knowledge?',
    quiz_start_p:'10 questions about dances, costumes, music, and origins across the archipelago.',
    quiz_start_btn:'Start Quiz →',
    quiz_next:'Next Question →',
    quiz_end_h:'Quiz Completed!',
    quiz_restart:'Play Again',
    h_about:'About NusanTari', s_about:"A digital home for Indonesia's traditional dances.",
    about_lead:'NusanTari documents the story, origin, costume, and music of each dance so that younger generations can learn and keep them alive.',
    a1h:'Discover', a1p:'Browse dances by region and see where each tradition comes from.',
    a2h:'Learn', a2p:'Read the history, symbolism, and meaning behind every movement.',
    a3h:'Preserve', a3p:'Support artists and communities who carry these traditions forward.',
    h_culture:'Culture', s_culture:'The costume, music, and ritual that shape every dance.',
    c1h:'Costume', c1p:'Gold crowns, songket, and hand-woven cloth signal status, region, and story.',
    c2h:'Music', c2p:'Gamelan, kendang, and vocal chants set the rhythm that every dancer follows.',
    c3h:'Ritual', c3p:'Many dances began as offerings, welcomes, or rites of passage in village life.',
    h_blog:'Blog', s_blog:'News and notes from the world of Indonesian dance.',
    b1m:'Achievement · 4 min read', b1h:'Indonesian dance group wins international competition',
    b1p:'A youth troupe from Solo brought Saman and Piring to the world stage.',
    b2m:'Festival · 5 min read', b2h:'Traditional dance festivals across the regions',
    b2p:'From Bali Arts Festival to Aceh Cultural Week — a calendar to watch.',
    b3m:'Youth · 3 min read', b3h:'Students keeping regional dances alive',
    b3p:'Campus communities are teaching Legong and Jaipong to new generations.',
    rights:'© 2026 NusanTari. All rights reserved.',
    back_dances:'← Back to Dances',
    detail_desc:'Short Description',
    detail_history:'History & Background',
    detail_costume:'Costume Details',
    costume_head:'Head', costume_body:'Body', costume_lower:'Lower / Cloth',
    detail_audio:'Music & Audio',
    detail_video:'Performance Video',
    detail_youtube:'YouTube Link',
    detail_sources:'Sources',
    detail_nav_overview:'Overview',
    detail_nav_history:'History',
    detail_nav_costume:'Costumes',
    detail_nav_media:'Media',
    detail_nav_sources:'Sources',
    detail_media_title:'Performance Media & Music',
    slot_empty_audio:'Audio slot is empty. Add a file path in data.js → audio.',
    slot_empty_video:'Video slot is empty. Add a file path in data.js → video.',
    slot_empty_youtube:'YouTube slot is empty. Paste a link in data.js → youtube.',
    search_blog:'Search news...',
    read_more:'Read More',
    source_text:'Source:',
    aww_meta_left:'DIGITAL ARCHIVE OF NUSANTARA CULTURE',
    aww_meta_right:'CURATED EDITION • SABANG TO MERAUKE',
    aww_btn_chapters:'Explore 5 Main Pages ↘',
    aww_stat_1:'Documented Dances',
    aww_stat_2:'Island Regions',
    aww_stat_3:'Exploration Spaces',
    aww_kecak_sub:'Sanghyang Ritual & Ramayana Epic',
    aww_saman_sub:'Gayo Chants & Body Percussion',
    aww_scroll_text:'SCROLL TO EXPLORE',
    aww_ch_map:'Archipelago Map',
    aww_map_live:'INTERACTIVE ATLAS — 38 PROVINCES & 7 ISLAND GROUPS',
    aww_map_hint:'Click any province to open its regional dance catalog',
    aww_spot_label:'REGIONAL SPOTLIGHT',
    aww_spot_btn:'Explore Region →',
    aww_rev_h2:'Inside the 5 Core Spaces of NusanTari',
    aww_rev_lead:'Each main page is crafted as a dedicated cultural experience—spanning the dance encyclopedia, anthropological essays, editorial newsroom, interactive quiz challenge, and our curation manifesto.',
    aww_p1_tag:'01 / DANCE CATALOG PAGE • DANCES.HTML',
    aww_p1_cta:'Open Dances Page',
    aww_p1_title:'Encyclopedia of 27+ Traditional Dances, Costumes & Music',
    aww_p1_desc:'On the <strong>Dances</strong> page, filter dances across 7 major island groups. Every entry opens a comprehensive profile breaking down <em>History & Background</em>, 3-part <em>Costume Anatomy (Head, Body, Lower)</em>, <em>Musical Accompaniment</em>, performance videos, and verified sources.',
    aww_p1_pill1:'✦ 7 Island Group Filters',
    aww_p1_pill2:'✦ 3-Part Costume Anatomy',
    aww_p1_pill3:'✦ Audio, Video & Citations',
    aww_p1_btn:'Browse All 27+ Dances →',
    aww_d_piring:'Gold Suntiang & Talempong',
    aww_d_bedhaya:'Sacred Javanese Court Heirloom',
    aww_d_enggang:'Hornbill Feathers & Sape Lute',
    aww_d_yospan:'Tifa Rhythm & Friendship',
    aww_d_prov_sumbar:'West Sumatra',
    aww_d_prov_jogja:'Yogyakarta / Surakarta',
    aww_d_prov_kaltim:'East Kalimantan',
    aww_d_prov_papua:'Papua',
    aww_p2_tag:'02 / CULTURAL ESSAYS PAGE • CULTURE.HTML',
    aww_p2_cta:'Open Culture',
    aww_p2_quote:'“Dance is a cultural language that preserves the collective memory of the archipelago.”',
    aww_p2_title:'5 Chapters on History, Ritual Function & Philosophy of Motion',
    aww_p2_desc:'The <strong>Culture</strong> page explores the anthropological depth behind Indonesian dance through 5 interactive reading modules with comparative tables on ritual functions and stage properties:',
    aww_c_item1_t:'History Across Eras',
    aww_c_item1_s:'Pre-Hindu rituals, Royal Courts, Islamic era to Digital age',
    aww_c_item2_t:'Function & Sacredness',
    aww_c_item2_s:'Sacred Rituals (Bedhaya), Welcoming, Social & Drama Dances',
    aww_c_item3_t:'Philosophy, Elements & Preservation',
    aww_c_item3_s:'Harmony with nature, songket/batik, keris props & living heritage',
    aww_p2_btn:'Read All 5 Cultural Essays →',
    aww_p3_tag:'03 / EDITORIAL JOURNAL • BLOG.HTML',
    aww_p3_cta:'Open Blog',
    aww_p3_title:'Editorial Newsroom: Global Awards, Festivals & Youth',
    aww_p3_desc:'The <strong>Blog</strong> page curates news on Indonesian dance troupes winning international stages, regional festival calendars, and youth preservation movements—complete with live search and 4 category filters.',
    aww_p3_btn:'Read All Blog Articles →',
    aww_p4_tag:'04 / INTERACTIVE CHALLENGE • QUIZ.HTML',
    aww_p4_cta:'Play Quiz',
    aww_p4_title:'Test Your Cultural Knowledge with 10 Interactive Questions',
    aww_p4_desc:'The <strong>Quiz</strong> page challenges how well you know regional origins, traditional costumes, musical instruments, and UNESCO facts across 10 scored questions with instant explanations. Try 1 sample question below:',
    aww_mq_label:'SAMPLE QUESTION #01 / 10',
    aww_mq_q:'Which traditional dance from Aceh was inscribed by UNESCO in 2011 and is performed without musical instruments, relying on rapid hand and chest clapping?',
    aww_mq_opt_a:'A. Saman Dance',
    aww_mq_opt_b:'B. Piring Dance',
    aww_mq_opt_c:'C. Serampang Dua Belas Dance',
    aww_p4_btn:'Play Full 10-Question Quiz →',
    aww_p5_tag:'05 / MANIFESTO & TEAM • ABOUT.HTML',
    aww_p5_cta:'Open About',
    aww_p5_title:'Educational Vision, Verified Sources & Development Team',
    aww_p5_desc:'On the <strong>About</strong> page, discover how NusanTari was initiated by dance educator <strong>Fadhilah Aprilisa</strong> alongside Informatics Engineering students at Universitas Pamulang, backed by Kemendikbud WBTB & UNESCO references.',
    aww_p5_vlabel:'NUSANTARI VISION',
    aww_p5_vquote:'“To become a digital window for younger generations to discover, learn, and preserve the richness of Indonesian traditional dance.”',
    aww_p5_team_t:'3 Creators & Researchers',
    aww_p5_btn:'Discover Our Vision, Sources & Team →',
    aww_dir_title:'QUICK NAVIGATION INDEX — 5 MAIN PAGES OF NUSANTARI',
    aww_dir_sub:'CLICK ANY ROW TO JUMP DIRECTLY',

    /* --- ABOUT PAGE (EN) --- */
    about_vm_title:'Vision & Mission',
    about_visi_title:'Vision',
    about_visi_desc:'To become a digital window for younger generations to discover, learn, and preserve the richness of Indonesian traditional dance arts.',
    about_misi_1:'Introducing the diversity of Nusantara dances through historical contexts, regional origins, costumes, music, and cultural meanings.',
    about_misi_2:'Delivering an engaging educational journey through an interactive website with modern aesthetics and intuitive navigation.',
    about_misi_3:'Inspiring younger generations to cherish Indonesian heritage by making traditional dance arts relevant in the digital era.',
    about_misi_4:'Providing a verified cultural knowledge archive for students, educators, and cultural enthusiasts worldwide.',
    about_bg_title:'Background & Purpose',
    about_bg_p1:'<strong>Discovering Culture, Preserving Nusantara Heritage.</strong> Indonesia possesses a magnificent wealth of traditional dance arts spanning from Sabang to Merauke. Each dance holds stories, moral philosophies, regional identities, and ancestral wisdom passed down across generations. However, this heritage must be continually introduced so that youth may appreciate and sustain it.',
    about_bg_p2:'NusanTari originated from the vision of Fadhilah Aprilisa, a dance educator deeply passionate about Indonesian traditional dances. Her commitment to educating her students was one of the foremost inspirations behind this platform. Through digital media, learning dance extends beyond physical movement to in-depth appreciation of history, symbolism, attire, and musical accompaniment.',
    about_bg_p3:'NusanTari was developed as a cultural education portal enabling visitors to explore regional dance diversity, read cultural analyses, and study traditional arts through interactive features. This website is a student project from the Informatics Engineering Department at Universitas Pamulang for the Web Programming course.',
    about_bg_p4:'Through NusanTari, we envision technology serving as a bridge between the youth and Indonesia\'s cultural heritage, ensuring traditional dance is not merely seen as a stage performance, but deeply understood, cherished, and preserved.',
    about_src_title:'Data Sources & References',
    about_src_desc:'Information regarding traditional dances in NusanTari is compiled from diverse credible sources to assist visitors in understanding the origins, history, cultural functions, costumes, and musical accompaniment of each dance.',
    about_src_li1:'<strong>Indonesian Intangible Cultural Heritage (WBTB)</strong> — Ministry of Culture: ',
    about_src_li2:'<strong>UNESCO Intangible Cultural Heritage:</strong> ',
    about_src_li3:'<strong>Ministry of Education Repository:</strong> ',
    about_src_li4:'<strong>Books & Academic Publications</strong> supporting historical contexts and cultural values.',
    about_src_li5:'<strong>Regional cultural agency portals</strong> for identifying distinctive regional dance characteristics.',
    about_src_note:'NusanTari strives to present verified and traceable information. However, as historical narratives and community traditions may vary, certain records are best cross-referenced with local heritage custodians.',
    about_team_title:'Development Team',
    about_team_desc:'NusanTari is crafted by a team of Informatics Engineering students from Universitas Pamulang, collaborating across design, engineering, and cultural research to deliver an engaging cultural learning journey.',
    about_fa_role:'Front-End Developer & Content Writer',
    about_fa_desc:'Initiator of NusanTari, dance educator, web front-end developer, and educational content writer.',
    about_ar_role:'UI/UX Designer & Researcher',
    about_ar_desc:'Crafting user experience architecture and assisting cultural anthropological research.',
    about_fd_role:'Researcher & Graphic Designer',
    about_fd_desc:'Conducting heritage research and developing visual identity assets for NusanTari.',
    about_tech_title:'Technologies Used',
    about_tech_p1:'Semantic page structure and dance content hierarchy.',
    about_tech_p2:'Visual styling, layout grids, animations, and responsive mobile design.',
    about_tech_p3:'Lightweight interactivity without heavy third-party frameworks.',
    about_tech_p4:'Interactive and visual regional map exploration.',
    about_disc_title:'Copyright & Educational Disclaimer',
    about_disc_lead:'NusanTari is a cultural education platform built to introduce traditional Indonesian dance and arts. Text, imagery, and information are gathered from verified sources strictly for educational and cultural appreciation purposes.',
    about_disc_li1:'<strong>Educational Purpose:</strong> Crafted for research and learning, with no intent of claiming proprietary ownership of living community heritage.',
    about_disc_li2:'<strong>Image Attribution:</strong> Third-party photography and artistic illustrations remain the intellectual property of their respective creators.',
    about_disc_li3:'<strong>Accuracy & Living Variations:</strong> Content is verified through available records; regional stylistic interpretations may naturally exist.',
    about_disc_li4:'<strong>Cultural Respect:</strong> We honor the indigenous communities and dance masters as the true guardians of these living traditions.',
    about_disc_li5:'<strong>Corrections Welcome:</strong> Contributions from cultural researchers and the public are warmly encouraged for continuous refinement.',
    about_disc_closing:'NusanTari invites every explorer to embrace Indonesia\'s cultural wealth with curiosity, critical appreciation, and deep reverence for ancestral heritage.',

    /* --- CULTURE PAGE (EN) --- */
    culture_eyebrow:'NUSANTARA DANCE CULTURE',
    culture_title:'Reading culture through <span class="highlight-accent">movement.</span>',
    culture_prev:'← Previous',
    culture_next:'Next →',

    /* --- DETAIL PAGE (EN) --- */
    detail_sidebar_badge:'✦ DANCE NAVIGATION',
    detail_sidebar_toc:'Table of Contents',
    detail_sidebar_quote:'"Preserving traditional movement, sustaining Nusantara civilization."',
    detail_sidebar_back:'← All Dances Catalog',
    detail_kicker_overview:'01 / SUMMARY',
    detail_kicker_history:'02 / BACKGROUND',
    detail_kicker_costume:'03 / COSTUME ANATOMY',
    detail_kicker_media:'04 / AUDIOVISUAL MEDIA',
    detail_kicker_sources:'05 / VERIFIED SOURCES',
    detail_overview_title:'Overview',
    detail_history_title:'History & Origins',
    detail_costume_title:'Costume & Attire',
    detail_costume_desc:'Traditional Nusantara dance attire embodies profound philosophy divided into three core elements:',
    detail_media_title:'Performance Video Documentation',
    detail_media_video_header:'Dance Performance Video',
    detail_video_archive:'Cultural Video Archive',
    detail_sources_title:'Official References & Curation',
    detail_sources_desc:'This dance profile is verified through official Ministry of Culture records and regional dance studio documentation.',
    detail_source_wbtb:'Indonesian Intangible Cultural Heritage (WBTB) Catalog',
    detail_source_unesco:'UNESCO Intangible Cultural Heritage Portal',
    detail_source_sanggar:'Regional Dance Studios & Cultural Masters Documentation',
    detail_source_kemendikbud:'Language Development and Cultivation Agency Repository',
    detail_btn_yt_watch:'Watch Video on YouTube',
    detail_btn_yt_search:'Search on YouTube',
    detail_yt_official_title:'Official Performance Video Link',
    detail_yt_official_desc:'Watch recorded performance motions, authentic costumes, and live traditional orchestra on YouTube.',
    detail_yt_search_title:'YouTube Video Link',
    detail_yt_search_desc:'Curated link not yet embedded. Click button to explore dance footage on YouTube.',
    detail_meta_origin:'Regional Origin',
    detail_meta_island:'Island Group',
    detail_meta_cat:'Tradition Category',
    detail_meta_cat_val:'Classical / Folk Dance Art',
    detail_meta_meaning:'Character & Meaning',
    detail_meta_meaning_val:'Nusantara Living Wisdom',
    detail_badge_wbtb:'✦ Intangible Cultural Heritage',
    detail_badge_traditional:'Traditional Dance Art',
    detail_badge_official:'Official Documentation',
    detail_seal:'✦ NUSANTARA CULTURAL ARCHIVE ✦',
    blog_read_more:'Read More at Source →'
  },
  id: {
    nav_home:'Beranda', nav_dances:'Tari', nav_quiz:'Kuis', nav_about:'Tentang',
    nav_culture:'Budaya', nav_blog:'Blog',
    tagline:'Temukan • Pelajari • Lestarikan',
    tagline_1:'Temukan', tagline_2:'Pelajari', tagline_3:'Lestarikan', footer_rights:'Hak cipta dilindungi.',
    explore_map:'Jelajahi Peta',
    search_ph:'Cari tarian…',
    hero_eyebrow:'Budaya Tari Tradisional',
    hero_h1:'Jelajahi<br>Tarian Indonesia',
    hero_p:'Selami kekayaan warisan Indonesia lewat tarian tradisionalnya. Temukan kisah, budaya, dan keindahan di balik setiap gerakan.',
    hero_btn:'Mulai dari Peta →',
    reg_eyebrow:'Nusantara Penuh Tari',
    reg_h2:'Temukan Tarian dari Seluruh Indonesia',
    reg_p:'Klik provinsi pada peta untuk langsung melihat tarian dari wilayah tersebut.',
    learn_more:'Buka Peta Lengkap →',
    s1b:'Lebih dari 1.300', s1s:'Tarian Tradisional',
    s2b:'34 Provinsi', s2s:'Keberagaman Budaya yang Kaya',
    s3b:'Kisah Tanpa Akhir', s3s:'Dalam Setiap Gerakan',
    feat_eyebrow:'Yang Bisa Kamu Lakukan',
    feat_h2:'Jelajahi Setiap Lapisan NusanTari',
    feat_p:'Dari peta sampai kostum, audio sampai kuis — ini yang website ini tawarkan.',
    f1h:'Jelajahi Tarian lewat Peta', f1p:'Klik pulau dan langsung lihat tariannya.', f1btn:'Buka Peta →',
    f2h:'Pelajari Sejarah & Makna', f2p:'Baca asal-usul dan makna tiap tarian.', f2btn:'Lihat Tarian →',
    f3h:'Kenali Detail Kostum', f3p:'Bagian kepala, baju, dan bawahan dijelaskan satu per satu.', f3btn:'Lihat Kostum →',
    f4h:'Dengarkan Musik Pengiring', f4p:'Dengar gamelan, gendang, dan lantunan yang mengiringi.', f4btn:'Dengarkan →',
    f5h:'Tonton Video Pertunjukan', f5p:'Slot video dan YouTube siap diisi pertunjukan asli.', f5btn:'Tonton →',
    f6h:'Baca Berita Dunia Tari', f6p:'Prestasi, festival, komunitas muda, dan fakta budaya.', f6btn:'Baca Blog →',
    f7h:'Uji Pengetahuanmu', f7p:'Kuis budaya interaktif untuk mengukur pemahamanmu.', f7btn:'Ikuti Kuis →',
    all:'Semua', none:'Tarian tidak ditemukan. Coba nama atau wilayah lain.',
    detail:'Detail', n_dances:'tarian',
    h_dances:'Tari', s_dances:'Tari Tradisional Indonesia | Klik wilayah di peta untuk melihat tariannya.',
    h_quiz:'Kuis Budaya', s_quiz:'Uji seberapa jauh kamu tahu tentang tarian tradisional Indonesia.',
    quiz_start_h:'Siap menguji pengetahuanmu?',
    quiz_start_p:'10 soal tentang tarian, kostum, musik, dan asal daerah di seluruh nusantara.',
    quiz_start_btn:'Mulai Kuis →',
    quiz_next:'Soal Berikutnya →',
    quiz_end_h:'Kuis Selesai!',
    quiz_restart:'Main Lagi',
    h_about:'Tentang NusanTari', s_about:'Rumah digital untuk tarian tradisional Indonesia.',
    about_lead:'NusanTari mendokumentasikan kisah, asal-usul, kostum, dan musik tiap tarian agar generasi muda dapat mempelajari dan melestarikannya.',
    a1h:'Temukan', a1p:'Telusuri tarian per wilayah dan lihat asal tiap tradisi.',
    a2h:'Pelajari', a2p:'Baca sejarah, simbol, dan makna di balik setiap gerakan.',
    a3h:'Lestarikan', a3p:'Dukung seniman dan komunitas yang meneruskan tradisi ini.',
    h_culture:'Budaya', s_culture:'Budaya Tari Tradisional Indonesia.',
    c1h:'Kostum', c1p:'Mahkota emas, songket, dan kain tenun menandakan status, daerah, dan cerita.',
    c2h:'Musik', c2p:'Gamelan, kendang, dan nyanyian menentukan irama yang diikuti para penari.',
    c3h:'Ritual', c3p:'Banyak tarian bermula dari persembahan, penyambutan, atau upacara adat di desa.',
    h_blog:'Blog', s_blog:'Berita dan catatan dari dunia tari Indonesia.',
    b1m:'Prestasi · 4 menit baca', b1h:'Grup tari Indonesia juara kompetisi internasional',
    b1p:'Sanggar muda dari Solo membawa Saman dan Piring ke panggung dunia.',
    b2m:'Festival · 5 menit baca', b2h:'Festival tari tradisional di berbagai daerah',
    b2p:'Dari Pesta Kesenian Bali sampai Pekan Kebudayaan Aceh — kalender yang patut ditonton.',
    b3m:'Generasi muda · 3 menit baca', b3h:'Mahasiswa yang melestarikan tarian daerah',
    b3p:'Komunitas kampus mengajarkan Legong dan Jaipong ke generasi baru.',
    rights:'© 2026 NusanTari. Hak cipta dilindungi.',
    back_dances:'← Kembali ke Daftar Tarian',
    detail_desc:'Deskripsi Singkat',
    detail_history:'Sejarah & Latar Belakang',
    detail_costume:'Informasi Kostum',
    costume_head:'Kepala', costume_body:'Baju', costume_lower:'Bawahan / Kain',
    detail_audio:'Audio & Musik Pengiring',
    detail_video:'Video Pertunjukan',
    detail_youtube:'Tautan YouTube',
    detail_sources:'Sumber Informasi',
    detail_nav_overview:'Gambaran Umum',
    detail_nav_history:'Sejarah',
    detail_nav_costume:'Kostum',
    detail_nav_media:'Media',
    detail_nav_sources:'Sumber',
    detail_media_title:'Media Pertunjukan & Musik',
    slot_empty_audio:'Slot audio kosong. Isi path di data.js → audio.',
    slot_empty_video:'Slot video kosong. Isi path di data.js → video.',
    slot_empty_youtube:'Slot YouTube kosong. Tempel tautan di data.js → youtube.',
    search_blog:'Cari berita tari...',
    read_more:'Baca Selengkapnya',
    source_text:'Sumber:',
    aww_meta_left:'ARSIP DIGITAL BUDAYA NUSANTARA',
    aww_meta_right:'EDISI KURASI • SABANG SAMPAI MERAUKE',
    aww_btn_chapters:'Lihat 5 Halaman Utama ↘',
    aww_stat_1:'Ensiklopedia Tari',
    aww_stat_2:'Wilayah Kepulauan',
    aww_stat_3:'Ruang Eksplorasi',
    aww_kecak_sub:'Ritual Sanghyang & Epik Ramayana',
    aww_saman_sub:'Harmoni Tepuk & Syair Gayo',
    aww_scroll_text:'GULIR UNTUK EKSPLORASI',
    aww_ch_map:'Peta Nusantara',
    aww_map_live:'PETA INTERAKTIF — 38 PROVINSI & 7 KEPULAUAN',
    aww_map_hint:'Klik wilayah untuk membuka katalog tari daerah',
    aww_spot_label:'SOROTAN WILAYAH',
    aww_spot_btn:'Eksplorasi Wilayah →',
    aww_rev_h2:'Cuplikan 5 Ruang Utama NusanTari',
    aww_rev_lead:'Setiap halaman dirancang sebagai pengalaman mendalam—mulai dari katalog ensiklopedia tari, esai budaya, jurnal berita, tantangan kuis interaktif, hingga profil kurasi kami.',
    aww_p1_tag:'01 / HALAMAN KATALOG TARI • DANCES.HTML',
    aww_p1_cta:'Buka Halaman Tari',
    aww_p1_title:'Ensiklopedia 27+ Tarian Tradisional, Busana & Musik Pengiring',
    aww_p1_desc:'Di halaman <strong>Tari</strong>, Anda dapat memfilter tarian berdasarkan 7 kepulauan utama. Setiap tarian dilengkapi halaman detail mendalam yang membedah <em>Sejarah & Latar Belakang</em>, anatomi <em>Kostum (Kepala, Baju, Bawahan)</em>, instrumen <em>Musik Pengiring</em>, hingga slot video pertunjukan dan rujukan resmi.',
    aww_p1_pill1:'✦ Filter 7 Wilayah Kepulauan',
    aww_p1_pill2:'✦ Bedah Kostum 3 Bagian',
    aww_p1_pill3:'✦ Audio, Video & Referensi',
    aww_p1_btn:'Jelajahi Semua 27+ Tarian →',
    aww_d_piring:'Suntiang Emas & Talempong',
    aww_d_bedhaya:'Pusaka Sakral Keraton Jawa',
    aww_d_enggang:'Bulu Tingang & Kecapi Sape',
    aww_d_yospan:'Irama Tifa & Persahabatan',
    aww_d_prov_sumbar:'Sumatera Barat',
    aww_d_prov_jogja:'Yogyakarta / Surakarta',
    aww_d_prov_kaltim:'Kalimantan Timur',
    aww_d_prov_papua:'Papua',
    aww_p2_tag:'02 / HALAMAN ESAI BUDAYA • CULTURE.HTML',
    aww_p2_cta:'Buka Budaya',
    aww_p2_quote:'“Tari adalah bahasa budaya yang menyimpan ingatan kolektif Nusantara.”',
    aww_p2_title:'5 Bab Kajian Sejarah, Fungsi Ritual & Filosofi Gerak',
    aww_p2_desc:'Halaman <strong>Budaya</strong> mengupas konteks antropologis di balik seni tari melalui 5 modul bacaan interaktif lengkap dengan tabel komparasi fungsi dan makna properti:',
    aww_c_item1_t:'Sejarah Lintas Zaman',
    aww_c_item1_s:'Era Pra-Hindu, Keraton Hindu-Buddha, Islam, hingga Digital',
    aww_c_item2_t:'Fungsi & Sakralitas Tari',
    aww_c_item2_s:'Tari Ritual (Bedhaya), Penyambutan, Hiburan & Dramatari',
    aww_c_item3_t:'Filosofi, Elemen & Pelestarian',
    aww_c_item3_s:'Keseimbangan alam, busana, properti keris/piring & etika tradisi',
    aww_p2_btn:'Baca 5 Kajian Budaya →',
    aww_p3_tag:'03 / HALAMAN JURNAL & BERITA • BLOG.HTML',
    aww_p3_cta:'Buka Blog',
    aww_p3_title:'Jurnal Editorial: Prestasi Dunia, Festival & Generasi Muda',
    aww_p3_desc:'Halaman <strong>Blog</strong> menyajikan kurasi berita aktual seputar kiprah penari Indonesia di panggung internasional, kalender festival daerah, serta gerakan pelestarian oleh generasi muda. Dilengkapi fitur pencarian instan & filter 4 kategori.',
    aww_p3_btn:'Eksplorasi Semua Artikel Blog →',
    aww_p4_tag:'04 / HALAMAN KUIS INTERAKTIF • QUIZ.HTML',
    aww_p4_cta:'Mainkan Kuis',
    aww_p4_title:'Uji Wawasanmu Lewat 10 Tantangan Kuis Budaya',
    aww_p4_desc:'Halaman <strong>Kuis</strong> menguji seberapa jauh Anda mengenal asal daerah, properti busana, musik pengiring, hingga fakta UNESCO lewat 10 soal interaktif berhadiah penjelasan instan di tiap jawaban. Coba 1 soal cuplikannya di bawah ini:',
    aww_mq_label:'CUPLIKAN SOAL #01 / 10',
    aww_mq_q:'Tarian tradisional dari Aceh yang ditetapkan UNESCO sebagai Warisan Budaya Takbenda pada 2011 dan ditarikan tanpa alat musik (mengandalkan tepukan tangan & dada) adalah...',
    aww_mq_opt_a:'A. Tari Saman',
    aww_mq_opt_b:'B. Tari Piring',
    aww_mq_opt_c:'C. Tari Serampang Dua Belas',
    aww_p4_btn:'Ikuti 10 Soal Lengkap di Halaman Kuis →',
    aww_p5_tag:'05 / HALAMAN PROFIL & KURASI • ABOUT.HTML',
    aww_p5_cta:'Buka Tentang',
    aww_p5_title:'Visi Digital, Referensi Terverifikasi & Tim Pengembang',
    aww_p5_desc:'Di halaman <strong>Tentang</strong>, Anda dapat membaca latar belakang lahirnya NusanTari dari gagasan pendidik tari <strong>Fadhilah Aprilisa</strong> bersama tim mahasiswa Teknik Informatika Universitas Pamulang, lengkap dengan daftar rujukan resmi serta etika pelestarian budaya.',
    aww_p5_vlabel:'VISI NUSANTARI',
    aww_p5_vquote:'“Menjadi jendela digital bagi generasi muda untuk mengenal, mempelajari, dan melestarikan kekayaan seni tari tradisional Indonesia.”',
    aww_p5_team_t:'3 Kreator & Peneliti',
    aww_p5_btn:'Pelajari Visi, Sumber & Tim Kami →',
    aww_dir_title:'INDEKS NAVIGASI CEPAT — 5 HALAMAN UTAMA NUSANTARI',
    aww_dir_sub:'KLIK BARIS UNTUK LANGSUNG BERPINDAH HALAMAN',

    /* --- ABOUT PAGE (ID) --- */
    about_vm_title:'Visi & Misi',
    about_visi_title:'Visi',
    about_visi_desc:'Menjadi jendela digital bagi generasi muda untuk mengenal, mempelajari, dan melestarikan kekayaan seni tari tradisional Indonesia.',
    about_misi_1:'Mengenalkan keberagaman tari Nusantara melalui informasi sejarah, asal daerah, kostum, musik, dan makna budayanya.',
    about_misi_2:'Menghadirkan pengalaman belajar yang menarik melalui website interaktif dengan tampilan modern dan navigasi mudah.',
    about_misi_3:'Mendorong generasi muda mencintai budaya Indonesia dengan menjadikan seni tari relevan di era digital.',
    about_misi_4:'Menyediakan sumber pengetahuan budaya yang dapat dimanfaatkan pelajar, pengajar, dan masyarakat umum.',
    about_bg_title:'Latar Belakang & Tujuan',
    about_bg_p1:'<strong>Mengenal Budaya, Melestarikan Warisan Nusantara.</strong> Indonesia memiliki kekayaan seni tari tradisional yang tersebar dari Sabang hingga Merauke. Setiap tarian menyimpan cerita, nilai kehidupan, identitas daerah, serta kearifan lokal yang diwariskan dari generasi ke generasi. Namun, kekayaan tersebut perlu terus diperkenalkan agar tetap dikenal dan dipelajari oleh generasi muda.',
    about_bg_p2:'NusanTari berawal dari gagasan Fadhilah Aprilisa, seorang guru tari yang memiliki ketertarikan terhadap seni tari tradisional Indonesia. Keinginannya untuk memberikan edukasi kepada murid-muridnya menjadi salah satu alasan utama lahirnya website ini. Melalui media digital, pembelajaran tari diharapkan tidak hanya berlangsung melalui praktik gerakan, tetapi juga melalui pemahaman mengenai sejarah, makna, kostum, dan musik pengiringnya.',
    about_bg_p3:'NusanTari dikembangkan sebagai website edukasi budaya yang memudahkan pengunjung menjelajahi keberagaman tari berdasarkan wilayah, membaca informasi kebudayaan, dan mempelajari seni tari melalui fitur interaktif. Website ini merupakan proyek mahasiswa Program Studi Teknik Informatika, Universitas Pamulang, untuk memenuhi tugas mata kuliah Pemrograman Web.',
    about_bg_p4:'Melalui NusanTari, kami berharap teknologi dapat menjadi jembatan antara generasi muda dan warisan budaya Indonesia, sehingga seni tari tradisional tidak sekadar dikenal sebagai pertunjukan, tetapi juga dipahami, dihargai, dan terus dilestarikan.',
    about_src_title:'Sumber Data & Referensi',
    about_src_desc:'Informasi mengenai tari tradisional dalam NusanTari dihimpun dari berbagai sumber untuk membantu pengunjung memahami asal-usul, sejarah, fungsi budaya, kostum, dan musik pengiring setiap tarian.',
    about_src_li1:'<strong>Warisan Budaya Takbenda Indonesia</strong> — Kemendikbud: ',
    about_src_li2:'<strong>UNESCO Intangible Cultural Heritage:</strong> ',
    about_src_li3:'<strong>Repositori Kemendikdasmen:</strong> ',
    about_src_li4:'<strong>Buku & Publikasi Ilmiah</strong> sebagai pendukung pemahaman sejarah dan nilai budaya.',
    about_src_li5:'<strong>Situs lembaga kebudayaan daerah</strong> untuk mengenali kekhasan tari berbagai wilayah.',
    about_src_note:'NusanTari berupaya menyajikan informasi yang informatif dan dapat ditelusuri. Namun, karena sejarah dan praktik tari dapat berbeda menurut komunitas, informasi tertentu perlu dibandingkan dengan sumber lokal yang relevan.',
    about_team_title:'Tim Pengembang',
    about_team_desc:'NusanTari dikembangkan oleh tim mahasiswa Teknik Informatika Universitas Pamulang yang memiliki peran berbeda dalam membangun pengalaman belajar budaya yang informatif, menarik, dan interaktif.',
    about_fa_role:'Front-End Developer & Content Writer',
    about_fa_desc:'Pencetus ide NusanTari, guru tari, pengembang tampilan website, dan penyusun konten edukasi.',
    about_ar_role:'UI/UX Designer & Researcher',
    about_ar_desc:'Merancang pengalaman pengguna dan mendukung riset informasi kebudayaan.',
    about_fd_role:'Researcher & Graphic Designer',
    about_fd_desc:'Melakukan riset budaya serta mengembangkan elemen visual identitas NusanTari.',
    about_tech_title:'Teknologi yang Digunakan',
    about_tech_p1:'Struktur halaman dan konten informasi tari.',
    about_tech_p2:'Tampilan visual, tata letak, animasi, dan responsivitas.',
    about_tech_p3:'Interaktivitas tanpa framework berat.',
    about_tech_p4:'Eksplorasi wilayah interaktif secara visual.',
    about_disc_title:'Hak Cipta & Disclaimer',
    about_disc_lead:'NusanTari merupakan website edukasi untuk memperkenalkan seni tari dan kebudayaan Indonesia. Informasi, teks, foto, dan elemen visual dapat berasal dari berbagai sumber untuk mendukung pembelajaran.',
    about_disc_li1:'<strong>Tujuan Edukasi:</strong> Dikembangkan untuk pembelajaran, bukan mengklaim kepemilikan tradisi komunitas tertentu.',
    about_disc_li2:'<strong>Sumber Gambar:</strong> Foto/ilustrasi pihak ketiga tetap menjadi hak pemiliknya.',
    about_disc_li3:'<strong>Keakuratan:</strong> Konten disusun berdasarkan sumber yang tersedia. Perbedaan sejarah dan praktik tari dapat ditemukan antardaerah.',
    about_disc_li4:'<strong>Penghormatan Budaya:</strong> Kami menghargai masyarakat pemilik tradisi.',
    about_disc_li5:'<strong>Koreksi:</strong> Masukan dari pembaca sangat dihargai untuk perbaikan kualitas konten.',
    about_disc_closing:'NusanTari mengajak setiap pengunjung untuk mengenal kekayaan budaya Indonesia dengan rasa ingin tahu, sikap kritis, dan penghormatan terhadap warisan para pendahulu.',

    /* --- CULTURE PAGE (ID) --- */
    culture_eyebrow:'BUDAYA TARI NUSANTARA',
    culture_title:'Membaca kebudayaan melalui <span class="highlight-accent">gerak.</span>',
    culture_prev:'← Sebelumnya',
    culture_next:'Selanjutnya →',

    /* --- DETAIL PAGE (ID) --- */
    detail_sidebar_badge:'✦ NAVIGASI TARI',
    detail_sidebar_toc:'Daftar Isi',
    detail_sidebar_quote:'"Merawat gerak tradisi, menjaga peradaban Nusantara."',
    detail_sidebar_back:'← Katalog Semua Tarian',
    detail_kicker_overview:'01 / RINGKASAN',
    detail_kicker_history:'02 / LATAR BELAKANG',
    detail_kicker_costume:'03 / ANATOMI BUSANA',
    detail_kicker_media:'04 / REKAMAN AUDIOVISUAL',
    detail_kicker_sources:'05 / VERIFIKASI SUMBER',
    detail_overview_title:'Gambaran Umum',
    detail_history_title:'Sejarah & Asal Usul',
    detail_costume_title:'Kostum & Tata Busana',
    detail_costume_desc:'Busana tari Nusantara memiliki filosofi mendalam yang terbagi dalam tiga bagian utama:',
    detail_media_title:'Dokumentasi Video Pertunjukan',
    detail_media_video_header:'Video Pertunjukan Tari',
    detail_video_archive:'Video Dokumentasi Budaya Berkualitas Tinggi',
    detail_sources_title:'Referensi & Kurasi Resmi',
    detail_sources_desc:'Data tarian ini diverifikasi melalui arsip kebudayaan resmi Kemendikbudristek dan dokumentasi sanggar daerah.',
    detail_source_wbtb:'Katalog Warisan Budaya Takbenda (WBTB) Indonesia',
    detail_source_unesco:'UNESCO Intangible Cultural Heritage Portal',
    detail_source_sanggar:'Dokumentasi Sanggar Tari & Maestro Budaya Daerah',
    detail_source_kemendikbud:'Repositori Badan Pengembangan & Pembinaan Bahasa',
    detail_btn_yt_watch:'Buka Video di YouTube',
    detail_btn_yt_search:'Cari di YouTube',
    detail_yt_official_title:'Tautan Video Pertunjukan Resmi',
    detail_yt_official_desc:'Saksikan rekaman gerak tari, tata busana, dan alunan musik tradisional resmi di YouTube.',
    detail_yt_search_title:'Tautan Video YouTube',
    detail_yt_search_desc:'Tautan kurasi belum disematkan. Klik tombol untuk mencari rekaman tarian di YouTube.',
    detail_meta_origin:'Asal Daerah',
    detail_meta_island:'Gugus Kepulauan',
    detail_meta_cat:'Kategori Tradisi',
    detail_meta_cat_val:'Seni Tari Klasik / Rakyat',
    detail_meta_meaning:'Karakter & Makna',
    detail_meta_meaning_val:'Kearifan Lokal Nusantara',
    detail_badge_wbtb:'✦ Warisan Budaya Takbenda',
    detail_badge_traditional:'Seni Tari Tradisional',
    detail_badge_official:'Dokumentasi Resmi',
    detail_seal:'✦ DOKUMENTASI PUSAKA NUSANTARA ✦',
    blog_read_more:'Baca Selengkapnya di Media Sumber →'
  }
};

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const qs = new URLSearchParams(location.search);
let L = localStorage.getItem('lang') || 'id';
const t = k => (T[L][k] || k);

const pages = ['home','dances','culture','blog','quiz','about'];
const file = p => p === 'home' ? 'index.html' : p + '.html';
const page = document.body.dataset.p;

/* ---------- NAVBAR + FOOTER ---------- */
document.body.insertAdjacentHTML('afterbegin', `
<header class="nav" id="nav">
  <a href="index.html" class="logo">
    <img src="images/logo.png" alt="Logo NusanTari" class="logo-img">
    <span><b>NusanTari</b><small data-i18n="tagline"></small></span>
  </a>
  <nav id="menu">
    ${pages.map(p => `<a href="${file(p)}" data-p="${p}" data-i18n="nav_${p}"></a>`).join('')}
  </nav>
  <div class="nav-actions">
    <div class="lang">
      <button data-l="id">ID</button>
      <button data-l="en">EN</button>
    </div>
    <a href="dances.html" class="btn btn-gold" data-i18n="explore_map"></a>
    <button class="icon-btn burger" id="burger" aria-label="Menu">☰</button>
  </div>
</header>`);

document.body.insertAdjacentHTML('beforeend', `
<footer class="site-footer">
  <div class="footer-inner">
    <p class="footer-tagline"><span data-i18n="tagline_1">Temukan</span><i></i><span data-i18n="tagline_2">Pelajari</span><i></i><span data-i18n="tagline_3">Lestarikan</span></p>
    <h2 class="footer-wordmark" aria-label="NusanTari">NusanTari</h2>
    <nav class="footer-nav">
      ${pages.map(p => `<a href="${file(p)}" data-p="${p}" data-i18n="nav_${p}"></a>`).join('')}
    </nav>
    <p class="footer-copy">© <span id="year">2026</span> NusanTari. <span data-i18n="footer_rights">Hak cipta dilindungi.</span></p>
  </div>
</footer>`);

// Inisialisasi Footer
(function initSiteFooter() {
  // tahun otomatis
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

  // tandai menu halaman aktif
  const now = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.footer-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === now || (now === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // animasi muncul saat footer terlihat
  const wm = document.querySelector('.footer-wordmark');
  if (wm) {
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e], o) => {
        if (e.isIntersecting) {
          wm.classList.add('in');
          o.disconnect();
        }
      }, { threshold: 0.2 }).observe(wm);
    } else {
      wm.classList.add('in');
    }
  }
})();

/* ---------- PETA PROVINSI INTERAKTIF ---------- */
function initMap() {
  const box = $('#mapBox');
  if (!box) return;
  
  const data = window.PETA_INDONESIA;
  if (!data) return;

  box.innerHTML = `
    <div class="peta-container" id="petaWadah">
      <svg id="peta-svg" viewBox="${data.viewBox}" role="img" aria-label="Peta Indonesia"></svg>
      <div id="petaTooltip" class="peta-tooltip" hidden></div>
    </div>
    <div class="peta-legenda" id="petaLegenda"></div>
  `;

  const svg = $('#peta-svg');
  const tooltip = $('#petaTooltip');
  const legenda = $('#petaLegenda');
  const NS = "http://www.w3.org/2000/svg";
  const grup = document.createElementNS(NS, "g");
  svg.appendChild(grup);

  data.provinsi.forEach(p => {
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", p.d);
    path.setAttribute("class", "provinsi w-" + p.wilayah);
    path.setAttribute("tabindex", "0");
    path.setAttribute("role", "button");
    path.setAttribute("aria-label", p.nama);
    path.dataset.wilayah = p.wilayah;
    if (p.wilayah === currentIsland) path.classList.add('terpilih');

    path.addEventListener("mouseenter", () => {
      tooltip.textContent = p.nama;
      tooltip.hidden = false;
      $$('#peta-svg .provinsi').forEach(x => {
        x.classList.toggle('redup', x.dataset.wilayah !== p.wilayah);
      });
      if (typeof updateMapSpotlight === 'function') updateMapSpotlight(p.wilayah, p.nama);
    });
    path.addEventListener("mousemove", (e) => {
      const kotak = box.getBoundingClientRect();
      const rawLeft = e.clientX - kotak.left;
      const clampedLeft = Math.max(60, Math.min(kotak.width - 60, rawLeft));
      tooltip.style.left = clampedLeft + "px";
      tooltip.style.top = (e.clientY - kotak.top) + "px";
    });
    path.addEventListener("mouseleave", () => {
      tooltip.hidden = true;
      $$('#peta-svg .provinsi').forEach(x => x.classList.remove('redup'));
    });

    path.addEventListener("click", () => {
      pilihWilayahPeta(p.wilayah);
    });
    path.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        pilihWilayahPeta(p.wilayah);
      }
    });

    grup.appendChild(path);
  });

  const btnAll = document.createElement("button");
  btnAll.innerHTML = t('all');
  if (currentIsland === 'all') btnAll.classList.add('aktif');
  btnAll.addEventListener("click", () => {
    currentIsland = 'all';
    $$('#peta-svg .provinsi').forEach(x => x.classList.remove('terpilih'));
    $$('#petaLegenda button').forEach(b => b.classList.remove('aktif'));
    btnAll.classList.add('aktif');
    renderFilters();
    renderDanceGrid();
    history.replaceState(null, '', 'dances.html');
  });
  legenda.appendChild(btnAll);

  Object.keys(data.wilayah).forEach((kunci) => {
    const kodeWilayah = kunci === 'bali' ? 'nusra' : kunci;
    const btn = document.createElement("button");
    const islandName = (L === 'en' && ISLANDS[kodeWilayah]?.nameEn) ? ISLANDS[kodeWilayah].nameEn : data.wilayah[kunci];
    btn.innerHTML = `<i style="--warna: var(--${kunci})"></i> ${islandName}`;
    if (kodeWilayah === currentIsland) btn.classList.add('aktif');
    
    btn.addEventListener("mouseenter", () => {
      $$('#peta-svg .provinsi').forEach(x => {
        x.classList.toggle('redup', x.dataset.wilayah !== kodeWilayah);
      });
      if (typeof updateMapSpotlight === 'function') updateMapSpotlight(kodeWilayah);
    });
    btn.addEventListener("mouseleave", () => {
      $$('#peta-svg .provinsi').forEach(x => x.classList.remove('redup'));
    });
    
    btn.addEventListener("click", () => {
      pilihWilayahPeta(kodeWilayah);
    });

    legenda.appendChild(btn);
  });
}

function pilihWilayahPeta(wilayahKode) {
  const isDancesPage = $('#grid');
  const normalizedKode = wilayahKode === 'bali' ? 'nusra' : wilayahKode;
  
  if (isDancesPage) {
    currentIsland = normalizedKode;
    
    $$('#peta-svg .provinsi').forEach(x => {
      x.classList.toggle('terpilih', x.dataset.wilayah === normalizedKode);
    });

    const buttons = $$('#petaLegenda button');
    buttons.forEach((b, i) => {
      if (i === 0) {
        b.classList.toggle('aktif', normalizedKode === 'all');
      } else {
        const rawKey = Object.keys(PETA_INDONESIA.wilayah)[i - 1];
        const kunciWilayah = rawKey === 'bali' ? 'nusra' : rawKey;
        b.classList.toggle('aktif', kunciWilayah === normalizedKode);
      }
    });

    renderFilters();
    renderDanceGrid();
    $('#grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', `?${normalizedKode === 'all' ? '' : 'island=' + normalizedKode}`);
  } else {
    location.href = `dances.html?island=${normalizedKode}`;
  }
}

/* ---------- KARTU TARIAN ---------- */
function danceCard(d, index = 0) {
  const name = d.name;
  const origin = L === 'id' ? d.origin : d.originEn;
  const island = ISLANDS[d.island];
  const islandName = island ? (L === 'id' ? island.name : island.nameEn) : d.island;
  const img = d.image || '';
  const detailText = t('detail') || (L === 'id' ? 'Detail' : 'Details');
  return `<article class="dance-tile" data-island="${d.island}" style="--tile-stagger:${index % 4}">
    <a class="dance-tile-link" href="detail.html?id=${d.id}" aria-label="${detailText} ${name}">
      <div class="dance-tile-photo">
        <img src="${img}" alt="Foto ${name}" loading="lazy" onerror="this.style.display='none';this.parentElement.classList.add('no-photo')">
        <div class="dance-tile-photo-overlay"></div>
        <span class="dance-tile-badge">${islandName}</span>
      </div>
      <div class="dance-tile-caption">
        <div class="dance-tile-meta">
          <span class="dance-tile-origin"><i>📍</i> ${origin}</span>
        </div>
        <h3>${name}</h3>
        <div class="dance-tile-action">
          <span class="dance-tile-action-text">${detailText}</span>
          <span class="dance-tile-action-arrow" aria-hidden="true">→</span>
        </div>
      </div>
    </a>
  </article>`;
}

/* ---------- FILTER & GRID TARIAN ---------- */
let currentIsland = (qs.get('island') === 'bali' ? 'nusra' : (qs.get('island') || 'all'));
let currentQuery  = (qs.get('q') || '').toLowerCase();

function renderFilters() {
  const el = $('#filters');
  if (!el) return;
  el.innerHTML = '';
  el.style.display = 'none';
}

function renderDanceGrid() {
  const el = $('#grid');
  if (!el) return;
  const list = DANCES.filter(d => {
    const byIsland = currentIsland === 'all' || d.island === currentIsland;
    const hay = (d.name + d.origin + d.tagline + (d.description || '')).toLowerCase();
    const byQuery = !currentQuery || hay.includes(currentQuery);
    return byIsland && byQuery;
  });
  el.innerHTML = list.length
    ? list.map((d, i) => danceCard(d, i)).join('')
    : `<p class="empty">${t('none')}</p>`;

  initCardScrollObserver();
}

/* ---------- ANIMASI SCROLL CARDS TARIAN ---------- */
function initCardScrollObserver() {
  const cards = $$('#grid .dance-tile');
  if (!cards.length) return;

  if (!('IntersectionObserver' in window)) {
    cards.forEach(c => c.classList.add('is-visible'));
    return;
  }

  let staggerCounter = 0;
  let resetTimer = null;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const card = entry.target;
        card.style.setProperty('--tile-stagger', staggerCounter % 4);
        staggerCounter++;
        card.classList.add('is-visible');
        obs.unobserve(card);

        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          staggerCounter = 0;
        }, 120);
      }
    });
  }, {
    rootMargin: '0px 0px -30px 0px',
    threshold: 0.1
  });

  cards.forEach(card => observer.observe(card));
}

/* Helper: Ekstraksi URL embed YouTube resmi */
function getYouTubeEmbedUrl(url) {
  if (!url) return null;
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
  return match ? `https://www.youtube-nocookie.com/embed/${match[1]}` : null;
}

/* Helper: Ekstraksi tag pill instrumen & karakter untuk Gambaran Umum */
function getDancePills(dance) {
  const pills = [];
  const music = (L === 'en' && dance.musicEn) ? dance.musicEn : dance.music;
  if (music) {
    const clean = music.replace(/\band\b/gi, ',').replace(/\bdan\b/gi, ',').replace(/\./g, '');
    const parts = clean.split(',').map(s => s.trim()).filter(Boolean);
    parts.forEach(p => {
      const cap = p.charAt(0).toUpperCase() + p.slice(1);
      if (cap && !pills.includes(cap) && pills.length < 2) pills.push(cap);
    });
  }
  if (dance.id === 'pakarena') {
    pills.push(L === 'en' ? 'Gentle & flowing motion' : 'Gerak lembut & mengalir');
  } else {
    const tag = (L === 'en' && dance.taglineEn) ? dance.taglineEn : dance.tagline;
    if (tag) pills.push(tag);
  }
  return pills;
}

/* Helper: Ekstraksi fakta untuk kotak fakta Sejarah */
function getDanceHistoryFacts(dance, origin) {
  if (dance.id === 'pakarena') {
    return [
      { label: L === 'en' ? 'ORIGIN' : 'ASAL', val: L === 'en' ? 'Gowa, South Sulawesi' : 'Gowa, Sulawesi Selatan' },
      { label: L === 'en' ? 'SPIRITUAL BELIEF' : 'KEPERCAYAAN', val: L === 'en' ? 'Dance from heavens, teaching etiquette' : 'Tari dari kayangan, pengajar tata krama' }
    ];
  }
  const hist = ((dance.history || '') + ' ' + (dance.historyEn || '')).toLowerCase();
  let label2 = L === 'en' ? 'PHILOSOPHY & MEANING' : 'FILOSOFI & MAKNA';
  if (hist.includes('kayangan') || hist.includes('kepercayaan') || hist.includes('roh') || hist.includes('sacred') || hist.includes('goddess')) {
    label2 = L === 'en' ? 'SPIRITUAL BELIEF' : 'KEPERCAYAAN';
  } else if (hist.includes('upacara') || hist.includes('ritual') || hist.includes('adat') || hist.includes('ceremony')) {
    label2 = L === 'en' ? 'TRADITIONAL FUNCTION' : 'FUNGSI TRADISI';
  } else if (hist.includes('pergaulan') || hist.includes('muda-mudi') || hist.includes('persahabatan') || hist.includes('friendship') || hist.includes('social')) {
    label2 = L === 'en' ? 'CHARACTER' : 'KARAKTER';
  }
  const tagVal = (L === 'en' && dance.taglineEn) ? dance.taglineEn : dance.tagline;
  return [
    { label: L === 'en' ? 'ORIGIN' : 'ASAL', val: origin },
    { label: label2, val: tagVal || (L === 'en' ? 'Living wisdom of Nusantara' : 'Kearifan tradisi Nusantara') }
  ];
}

/* ---------- HALAMAN DETAIL TARIAN ---------- */
function renderDetail() {
  if (page !== 'detail') return;
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get('id') || (typeof qs !== 'undefined' ? qs.get('id') : null);
  const d = id ? getDance(id) : null;
  if (!d) {
    if ($('#detailHero')) {
      $('#detailHero').innerHTML = `<div class="hero-inner-container"><p class="empty" style="color:var(--cream);padding:4rem 0;">Data tarian tidak ditemukan. <a href="dances.html" style="color:var(--gold);">Kembali ke katalog tari.</a></p></div>`;
    }
    return;
  }

  const origin  = L === 'id' ? d.origin : (d.originEn || d.origin);
  const tagline = L === 'id' ? d.tagline : (d.taglineEn || d.tagline);
  const desc    = L === 'id' ? d.description : (d.descriptionEn || d.description);
  const hist    = L === 'id' ? d.history : (d.historyEn || d.history);
  const island  = ISLANDS[d.island];
  const islandName = island ? (L === 'id' ? island.name : (island.nameEn || island.name)) : (d.island || '');
  const cleanName = d.name.replace(/^Tari\s+/i, '').trim();

  // 1. HERO SECTION (Full-width, latar #2B120F, arch frame & tumpal strip)
  const heroEl = $('#detailHero');
  if (heroEl) {
    heroEl.innerHTML = `
      <div class="hero-inner-container">
        <div class="hero-content-col">
          <div class="hero-top-badges">
            <a href="dances.html?island=${d.island}" class="hero-back-pill">
              <span>←</span>
              <span>${L === 'id' ? 'Kembali ke Daftar Tarian' : 'Back to Dance List'}</span>
            </a>
            <span class="hero-island-pill">${(islandName || '').toUpperCase()}</span>
            <span class="hero-origin-text"><span class="hero-diamond">✦</span> ${origin}</span>
          </div>
          <div class="hero-title-group">
            <span class="hero-title-prefix">${L === 'id' ? 'Tari' : 'Dance'}</span>
            <h1 class="hero-dance-title">${cleanName}</h1>
          </div>
          <p class="hero-dance-tagline">${tagline}</p>
          <div class="hero-tag-pills">
            <span class="hero-pill-item"><span class="pill-diamond">✦</span> ${t('detail_badge_wbtb')}</span>
            <span class="hero-pill-item"><span class="pill-diamond">✦</span> ${t('detail_badge_traditional')}</span>
            <span class="hero-pill-item"><span class="pill-diamond">✦</span> ${t('detail_badge_official')}</span>
          </div>
        </div>
        <div class="hero-visual-col">
          <div class="hero-arch-wrapper">
            <div class="hero-arch-card">
              <img src="${d.image || 'images/hero-beranda.jpg'}" alt="${d.name}" onerror="this.onerror=null;this.src='images/hero-beranda.jpg';">
              <div class="hero-arch-chip">${t('detail_seal')}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="hero-tumpal-border" aria-hidden="true"></div>
    `;
  }

  // 2. KARTU INFO 4 KOLOM (Menumpuk ±84px ke atas menimpa dasar hero)
  const infoStripEl = $('#detailInfoStrip');
  if (infoStripEl) {
    infoStripEl.innerHTML = `
      <div class="info-strip-container">
        <div class="info-strip-card">
          <span class="info-strip-label">${t('detail_meta_origin')}</span>
          <h4 class="info-strip-value">${origin}</h4>
        </div>
        <div class="info-strip-card">
          <span class="info-strip-label">${t('detail_meta_island')}</span>
          <h4 class="info-strip-value">${islandName}</h4>
        </div>
        <div class="info-strip-card">
          <span class="info-strip-label">${t('detail_meta_cat')}</span>
          <h4 class="info-strip-value">${t('detail_meta_cat_val')}</h4>
        </div>
        <div class="info-strip-card">
          <span class="info-strip-label">${t('detail_meta_meaning')}</span>
          <h4 class="info-strip-value">${t('detail_meta_meaning_val')}</h4>
        </div>
      </div>
    `;
  }

  // 3. SECTION 01: GAMBARAN UMUM
  const overviewEl = $('#overview');
  if (overviewEl && desc) {
    const pills = getDancePills(d);
    overviewEl.innerHTML = `
      <div class="section-box-header">
        <div class="section-kicker-row">
          <span class="kicker-num">01</span>
          <span class="kicker-line"></span>
          <span class="kicker-text">${t('detail_kicker_overview')}</span>
        </div>
        <h2 class="section-main-title">${t('detail_overview_title')}</h2>
      </div>
      <p class="overview-lead-text">${desc}</p>
      <div class="overview-tags-row">
        ${pills.map(p => `<span class="overview-tag-pill">${p}</span>`).join('')}
      </div>
    `;
  }

  // 4. SECTION 02: SEJARAH & ASAL USUL
  const sejarahEl = $('#sejarah');
  if (sejarahEl && hist) {
    const facts = getDanceHistoryFacts(d, origin);
    sejarahEl.innerHTML = `
      <div class="section-box-header">
        <div class="section-kicker-row">
          <span class="kicker-num">02</span>
          <span class="kicker-line"></span>
          <span class="kicker-text">${t('detail_kicker_history')}</span>
        </div>
        <h2 class="section-main-title">${t('detail_history_title')}</h2>
      </div>
      <div class="history-quote-box">
        <span class="history-quote-symbol" aria-hidden="true">“</span>
        <p class="history-quote-text">${hist}</p>
      </div>
      <div class="history-facts-grid">
        ${facts.map(f => `
          <div class="history-fact-card">
            <span class="history-fact-label">${f.label}</span>
            <p class="history-fact-value">${f.val}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  // 5. SECTION 03: KOSTUM & TATA BUSANA
  const kostumEl = $('#kostum');
  const hasCostume = d.costume && (d.costume.head || d.costume.body || d.costume.lower);
  if (kostumEl && hasCostume) {
    const headText  = (L === 'id' ? d.costume.head  : (d.costume.headEn  || d.costume.head))  || '—';
    const bodyText  = (L === 'id' ? d.costume.body  : (d.costume.bodyEn  || d.costume.body))  || '—';
    const lowerText = (L === 'id' ? d.costume.lower : (d.costume.lowerEn || d.costume.lower)) || '—';

    kostumEl.innerHTML = `
      <div class="section-box-header">
        <div class="section-kicker-row">
          <span class="kicker-num">03</span>
          <span class="kicker-line"></span>
          <span class="kicker-text">${t('detail_kicker_costume')}</span>
        </div>
        <h2 class="section-main-title">${t('detail_costume_title')}</h2>
      </div>
      <p class="costume-intro-text">${t('detail_costume_desc')}</p>
      <div class="costume-cards-grid">
        <article class="costume-item-card">
          <span class="costume-num-outline">01</span>
          <span class="costume-card-eyebrow">${L === 'en' ? 'HEAD' : 'KEPALA'}</span>
          <h3 class="costume-card-title">${L === 'en' ? 'Headdress & Accessories' : 'Mahkota & Aksesori'}</h3>
          <div class="costume-divider-line"></div>
          <p class="costume-card-desc">${headText}</p>
        </article>
        <article class="costume-item-card">
          <span class="costume-num-outline">02</span>
          <span class="costume-card-eyebrow">${L === 'en' ? 'BODY' : 'BAJU'}</span>
          <h3 class="costume-card-title">${L === 'en' ? 'Attire & Top' : 'Busana & Atasan'}</h3>
          <div class="costume-divider-line"></div>
          <p class="costume-card-desc">${bodyText}</p>
        </article>
        <article class="costume-item-card">
          <span class="costume-num-outline">03</span>
          <span class="costume-card-eyebrow">${L === 'en' ? 'LOWER' : 'BAWAHAN'}</span>
          <h3 class="costume-card-title">${L === 'en' ? 'Lower Garment & Cloth' : 'Bawahan & Kain'}</h3>
          <div class="costume-divider-line"></div>
          <p class="costume-card-desc">${lowerText}</p>
        </article>
      </div>
    `;
  }

  // 6. SECTION 04: DOKUMENTASI VIDEO PERTUNJUKAN
  const mediaEl = $('#media');
  const hasMedia = !!(d.youtube || d.video);
  if (mediaEl && hasMedia) {
    let ytHtml = '';
    if (d.youtube) {
      ytHtml = `
        <div class="media-yt-card">
          <div class="yt-card-left">
            <div class="yt-icon-circle" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>
            </div>
            <div class="yt-card-content">
              <span class="yt-chip">YOUTUBE</span>
              <h3 class="yt-card-title">${t('detail_yt_official_title')}</h3>
              <p class="yt-card-desc">${t('detail_yt_official_desc')}</p>
            </div>
          </div>
          <a href="${d.youtube}" target="_blank" rel="noopener" class="yt-btn-pill">
            <span>${t('detail_btn_yt_watch')}</span>
            <span class="yt-btn-arrow">↗</span>
          </a>
        </div>
      `;
    }

    let vidHtml = '';
    if (d.video) {
      vidHtml = `
        <div class="media-video-wrapper">
          <div class="media-video-frame">
            <span class="media-video-chip">${L === 'en' ? 'VIDEO FILE' : 'FILE VIDEO'}</span>
            <video controls src="${d.video}" poster="${d.image || ''}" preload="metadata"></video>
          </div>
          <div class="media-video-caption">${t('detail_video_archive')}</div>
        </div>
      `;
    }

    mediaEl.innerHTML = `
      <div class="section-box-header">
        <div class="section-kicker-row">
          <span class="kicker-num">04</span>
          <span class="kicker-line"></span>
          <span class="kicker-text">${t('detail_kicker_media')}</span>
        </div>
        <h2 class="section-main-title">${t('detail_media_title')}</h2>
      </div>
      ${ytHtml}
      ${vidHtml}
    `;
  }

  // 7. SECTION 05: REFERENSI & KURASI RESMI
  const sumberEl = $('#sumber');
  const hasSources = !!(d.sources && d.sources.length > 0);
  if (sumberEl && hasSources) {
    sumberEl.innerHTML = `
      <div class="section-box-header">
        <div class="section-kicker-row">
          <span class="kicker-num">05</span>
          <span class="kicker-line"></span>
          <span class="kicker-text">${t('detail_kicker_sources')}</span>
        </div>
        <h2 class="section-main-title">${t('detail_sources_title')}</h2>
      </div>
      <p class="sources-intro-text">${t('detail_sources_desc')}</p>
      <div class="sources-list">
        ${d.sources.map(s => `
          <a href="${s.url}" target="_blank" rel="noopener" class="source-row-card">
            <span class="source-title-text">${s.label}</span>
            <span class="source-arrow-btn" aria-hidden="true">↗</span>
          </a>
        `).join('')}
      </div>
    `;
  }

  // 8. KELOLA TAMPILAN SECTION & DAFTAR ISI DINAMIS
  const sectionsConfig = [
    { id: 'overview', num: '01', label: t('detail_nav_overview'), visible: !!desc },
    { id: 'sejarah',  num: '02', label: t('detail_nav_history'),  visible: !!hist },
    { id: 'kostum',   num: '03', label: t('detail_nav_costume'),  visible: hasCostume },
    { id: 'media',    num: '04', label: t('detail_nav_media'),    visible: hasMedia },
    { id: 'sumber',   num: '05', label: t('detail_nav_sources'),  visible: hasSources }
  ];

  sectionsConfig.forEach(s => {
    const el = document.getElementById(s.id);
    if (el) el.style.display = s.visible ? 'block' : 'none';
  });

  const visibleSections = sectionsConfig.filter(s => s.visible);
  const navEl = document.getElementById('sidebarNav');
  if (navEl) {
    navEl.innerHTML = visibleSections.map((s, idx) => `
      <a href="#${s.id}" class="sidebar-toc-link ${idx === 0 ? 'active' : ''}" data-section="${s.id}">
        <span class="toc-num">${s.num}</span>
        <span class="toc-text">${s.label}</span>
      </a>
    `).join('');
  }

  // 9. INISIALISASI SCROLLSPY & SMOOTH SCROLL
  initDetailScrollSpy();
}

/* Inisialisasi Sidebar ScrollSpy & Interaksi Halaman Detail */
function initDetailScrollSpy() {
  const links = document.querySelectorAll('.sidebar-toc-link');
  if (!links.length) return;

  const sectionIds = Array.from(links).map(l => l.getAttribute('data-section')).filter(Boolean);
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
  if (!sections.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Klik item daftar isi: scroll halus ke section
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('data-section');
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start'
        });
        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        history.replaceState(null, '', `#${targetId}`);
      }
    });
  });

  // IntersectionObserver untuk Scrollspy
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const activeId = entry.target.id;
          links.forEach(link => {
            link.classList.toggle('active', link.getAttribute('data-section') === activeId);
          });
        }
      });
    }, {
      rootMargin: '-20% 0px -65% 0px',
      threshold: 0
    });

    sections.forEach(sec => observer.observe(sec));
  } else {
    // Fallback onScroll
    window.addEventListener('scroll', () => {
      const scrollPos = window.scrollY + 180;
      let activeId = sections[0].id;
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= scrollPos) {
          activeId = sections[i].id;
        }
      }
      links.forEach(link => {
        link.classList.toggle('active', link.getAttribute('data-section') === activeId);
      });
    }, { passive: true });
  }
}

/* =========================================
   NUSANTARI - HERO TYPING ANIMATION
========================================= */

let heroTypingTimer = null;

function startHeroTyping() {
  const title = document.querySelector('.hero-text h1');

  if (!title || document.body.dataset.p !== 'home') return;

  clearTimeout(heroTypingTimer);

  const fullText = title.innerText.replace(/\r/g, '').trim();

  if (!fullText) return;

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (reduceMotion) {
    title.textContent = fullText;
    return;
  }

  const characters = Array.from(fullText);
  let index = 0;

  const cursor = document.createElement('span');
  cursor.className = 'typing-cursor';
  cursor.setAttribute('aria-hidden', 'true');

  title.setAttribute('aria-label', fullText);

  function typeNextCharacter() {
    if (index < characters.length) {
      index++;

      title.textContent = characters.slice(0, index).join('');
      title.appendChild(cursor);

      heroTypingTimer = setTimeout(typeNextCharacter, 90);
    }
  }

  title.textContent = '';
  title.appendChild(cursor);

  heroTypingTimer = setTimeout(typeNextCharacter, 350);
}

/* ---------- TERJEMAHKAN & INIT ---------- */
function applyLang() {
  document.documentElement.lang = L;
  $$('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (key) el.innerHTML = t(key);
  });
  $$('[data-ph]').forEach(el => el.placeholder = t(el.dataset.ph));
  $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === L));
  $$('#menu a').forEach(a => a.classList.toggle('active', a.dataset.p === page));
  if (page === 'home') document.title = 'NusanTari';
  else if (page === 'detail') {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id') || (typeof qs !== 'undefined' ? qs.get('id') : null);
    const d = id ? getDance(id) : null;
    document.title = d ? `NusanTari — ${d.name}` : `NusanTari — ${t('detail')}`;
  }
  else document.title = `NusanTari — ${t('nav_' + page)}`;
  if (page === 'home') startHeroTyping();
  if (typeof window.updateCultureLanguage === 'function') {
    window.updateCultureLanguage();
  }
}

function renderAll() {
  applyLang();
  initMap();
  renderFilters();
  renderDanceGrid();
  renderDetail();
  if (page === 'home') initHomeAwwwards();
  if (page === 'blog') renderBlog();
  if (page === 'quiz') initQuiz();
}

/* =========================================
   AWWWARDS LANDING PAGE INTERACTIONS (HOME)
   ========================================= */
function updateMapSpotlight(wilayahKode = 'all', provName = '') {
  const spotEl = $('#mapSpotlight');
  if (!spotEl || typeof DANCES === 'undefined') return;

  const normalized = wilayahKode === 'bali' ? 'nusra' : wilayahKode;
  const nameEl = $('#spotRegionName');
  const descEl = $('#spotRegionDesc');
  const listEl = $('#spotDanceList');
  const linkEl = $('#spotActionLink');

  if (normalized === 'all' || !ISLANDS[normalized]) {
    nameEl.textContent = L === 'id' ? 'Nusantara (7 Kepulauan)' : 'Indonesian Archipelago (7 Regions)';
    descEl.textContent = L === 'id'
      ? 'Arahkan kursor pada provinsi di peta atau tombol pulau untuk mengintip tarian khas wilayah tersebut.'
      : 'Hover over any province or island button above to preview signature dances from that region.';
    const sample = DANCES.slice(0, 4);
    listEl.innerHTML = sample.map(d => `
      <a href="detail.html?id=${d.id}" class="aww-spot-pill">
        <img src="${d.image}" alt="${d.name}" loading="lazy">
        <div>
          <strong>${d.name}</strong>
          <small>${L === 'id' ? d.origin : d.originEn}</small>
        </div>
      </a>
    `).join('');
    linkEl.href = 'dances.html';
    linkEl.querySelector('span').textContent = L === 'id' ? 'Buka Semua Wilayah →' : 'Explore All Regions →';
    return;
  }

  const islandObj = ISLANDS[normalized];
  const islandLabel = L === 'id' ? islandObj.name : islandObj.nameEn;
  const dancesInRegion = DANCES.filter(d => d.island === normalized);

  nameEl.textContent = provName ? `${provName} — ${islandLabel}` : islandLabel;
  descEl.textContent = L === 'id'
    ? `Menampilkan ${dancesInRegion.length} tarian terdokumentasi dari wilayah kepulauan ${islandLabel}. Klik untuk membuka katalog penuh.`
    : `Showing ${dancesInRegion.length} documented dances from the ${islandLabel} region. Click to open full catalog.`;

  listEl.innerHTML = dancesInRegion.slice(0, 4).map(d => `
    <a href="detail.html?id=${d.id}" class="aww-spot-pill">
      <img src="${d.image}" alt="${d.name}" loading="lazy">
      <div>
        <strong>${d.name}</strong>
        <small>${L === 'id' ? d.origin : d.originEn}</small>
      </div>
    </a>
  `).join('');

  linkEl.href = `dances.html?island=${normalized}`;
  linkEl.querySelector('span').textContent = L === 'id'
    ? `Jelajahi ${islandLabel} (${dancesInRegion.length}) →`
    : `Explore ${islandLabel} (${dancesInRegion.length}) →`;
}

let awwInitialized = false;

function initHomeAwwwards() {
  updateMapSpotlight('all');

  // 1. Render 3 Cuplikan Artikel Blog di Kartu Review Blog
  const blogBox = $('#homeBlogPreview');
  if (blogBox && typeof BLOG_POSTS !== 'undefined') {
    const catLabels = {
      prestasi: L === 'id' ? 'Prestasi' : 'Achievement',
      festival: 'Festival',
      'generasi-muda': L === 'id' ? 'Generasi Muda' : 'Youth',
      pelestarian: L === 'id' ? 'Pelestarian' : 'Preservation'
    };
    blogBox.innerHTML = BLOG_POSTS.slice(0, 3).map((post, idx) => `
      <a href="${post.link}" target="_blank" rel="noopener" class="aww-blog-mini-item">
        <span class="aww-bm-num">0${idx + 1}</span>
        <div class="aww-bm-body">
          <div class="aww-bm-meta">
            <span class="aww-bm-cat">${catLabels[post.category] || post.category}</span>
            <span class="aww-bm-date">${post.date}</span>
          </div>
          <h4>${(L === 'en' && post.titleEn) ? post.titleEn : post.title}</h4>
        </div>
        <span class="aww-bm-arrow">↗</span>
      </a>
    `).join('');
  }

  // 2. Interaksi Mini-Quiz di Kartu Review Kuis
  const mqBox = $('#homeMiniQuiz');
  const mqFeedback = $('#homeMqFeedback');
  if (mqBox && mqFeedback) {
    mqFeedback.hidden = true;
    $$('#homeMiniQuiz .aww-mq-opt').forEach(btn => {
      btn.classList.remove('is-correct', 'is-wrong');
      btn.disabled = false;
      btn.onclick = () => {
        const isCorrect = btn.dataset.correct === 'true';
        $$('#homeMiniQuiz .aww-mq-opt').forEach(b => {
          b.disabled = true;
          if (b.dataset.correct === 'true') b.classList.add('is-correct');
        });
        if (!isCorrect) btn.classList.add('is-wrong');
        mqFeedback.hidden = false;
        mqFeedback.innerHTML = isCorrect
          ? (L === 'id'
              ? '<strong>✓ Tepat Sekali!</strong> Tari Saman dari Gayo, Aceh mengandalkan tepukan dada, tangan, dan lantunan syair tanpa alat musik. Yuk lanjutkan 9 soal lainnya di halaman Kuis!'
              : '<strong>✓ Correct!</strong> Tari Saman from Gayo, Aceh relies on hand/chest clapping and vocal chants without musical instruments. Continue the remaining 9 questions on the Quiz page!')
          : (L === 'id'
              ? '<strong>✗ Kurang Tepat.</strong> Jawaban yang benar adalah <b>A. Tari Saman</b> dari Aceh. Yuk uji pengetahuanmu lebih jauh di halaman Kuis!'
              : '<strong>✗ Not quite.</strong> The correct answer is <b>A. Tari Saman</b> from Aceh. Test your knowledge further on the Quiz page!');
      };
    });
  }

  if (awwInitialized) return;
  awwInitialized = true;

  // 3. Scroll Reveal Observer (AWWWARDS Smooth Entrance)
  const reveals = $$('.aww-reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  // 4. Custom Magnetic Cursor Follower (Desktop Pointer Only)
  const cursor = $('#awwCursor');
  const cursorText = $('#awwCursorText');
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
  if (cursor && hasFinePointer) {
    window.addEventListener('mousemove', (e) => {
      cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    }, { passive: true });

    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest('[data-cursor], a, button, .provinsi');
      if (target) {
        cursor.classList.add('is-active');
        const customLabel = target.dataset?.cursor || (target.classList.contains('provinsi') ? 'KLIK' : '');
        if (customLabel && cursorText) {
          cursor.classList.add('has-label');
          cursorText.textContent = customLabel;
        } else {
          cursor.classList.remove('has-label');
        }
      } else {
        cursor.classList.remove('is-active', 'has-label');
      }
    });
  }
}

/* ---------- EVENT ---------- */
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-l]');
  if (btn) {
    const l = btn.dataset.l;
    if (l) {
      L = l;
      localStorage.setItem('lang', L);
      renderAll();
    }
  }
});

const burger = $('#burger');
const menuEl = $('#menu');
if (burger && menuEl) {
  burger.onclick = (e) => {
    e.stopPropagation();
    const isOpen = menuEl.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen);
    burger.textContent = isOpen ? '✕' : '☰';
  };
  document.addEventListener('click', (e) => {
    if (menuEl.classList.contains('open') && !e.target.closest('#nav')) {
      menuEl.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      burger.textContent = '☰';
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && menuEl.classList.contains('open')) {
      menuEl.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      burger.textContent = '☰';
    }
  });
}

const nav = $('#nav');
const updNav = () => {
  if (!nav) return;
  if (!$('.hero')) nav.classList.add('solid');
  else nav.classList.toggle('solid', scrollY > 60);
};
addEventListener('scroll', updNav, { passive: true });
updNav();

/* =========================================
   LOGIKA BLOG (EDITORIAL MODERN)
   ========================================= */
let currentCategory = 'all';
let blogQuery = '';

function renderBlog() {
  const filterEl = $('#blogFilters');
  const listEl = $('#blogList');
  const searchEl = $('#blogSearch');
  if (!filterEl || !listEl) return;

  const categories = [
    { id: 'all', label: L === 'id' ? 'Semua Berita' : 'All News' },
    { id: 'prestasi', label: L === 'id' ? 'Prestasi' : 'Achievement' },
    { id: 'festival', label: L === 'id' ? 'Festival' : 'Festival' },
    { id: 'generasi-muda', label: L === 'id' ? 'Generasi Muda' : 'Youth' },
    { id: 'pelestarian', label: L === 'id' ? 'Pelestarian' : 'Preservation' }
  ];

  // Render tombol filter
  filterEl.innerHTML = categories.map(cat => 
    `<button data-cat="${cat.id}" class="${cat.id === currentCategory ? 'on' : ''}">${cat.label}</button>`
  ).join('');

  const drawList = () => {
    const filteredPosts = BLOG_POSTS.filter(post => {
      const matchCat = currentCategory === 'all' || post.category === currentCategory;
      const hay = (post.title + (post.titleEn || '') + post.excerpt + (post.excerptEn || '') + post.source + post.date).toLowerCase();
      const matchQuery = !blogQuery || hay.includes(blogQuery);
      return matchCat && matchQuery;
    });

    if (filteredPosts.length === 0) {
      listEl.innerHTML = `<p style="text-align: center; padding: 3rem; color: var(--muted);">${L === 'id' ? 'Berita tidak ditemukan.' : 'No news found.'}</p>`;
      return;
    }

    listEl.innerHTML = filteredPosts.map((post, index) => {
      const catLabel = categories.find(c => c.id === post.category)?.label || post.category;
      const title = (L === 'en' && post.titleEn) ? post.titleEn : post.title;
      const excerpt = (L === 'en' && post.excerptEn) ? post.excerptEn : post.excerpt;
      return `
        <article class="blog-item">
          <div class="blog-number">${String(index + 1).padStart(2, '0')}</div>
          <div class="blog-meta">
            <span class="blog-category">${catLabel}</span>
            <span class="blog-date">${post.date}</span>
          </div>
          <div class="blog-content">
            <h2>${title}</h2>
            <p>${excerpt}</p>
          </div>
          <a href="${post.link}" target="_blank" rel="noopener" class="blog-link">${L === 'id' ? 'Baca Selengkapnya' : 'Read More'} →</a>
        </article>
      `;
    }).join('');
  };

  filterEl.onclick = (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    currentCategory = btn.dataset.cat;
    $$('#blogFilters button').forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
    drawList();
  };

  if (searchEl) {
    searchEl.placeholder = t('search_blog'); // Pastikan teks placeholder sesuai bahasa
    searchEl.value = blogQuery;
    searchEl.oninput = (e) => {
      blogQuery = e.target.value.toLowerCase();
      drawList();
    };
  }

  drawList();
}

/* =========================================
   ANIMASI KERTAS HOLOGRAM (CONFETTI PESTA)
   Palet Identitas NusanTari: Gold, Maroon, Rust, Cream, White
   ========================================= */
let confettiAnimId = null;
let confettiCanvas = null;

function startCelebrationConfetti() {
  stopCelebrationConfetti();
  confettiCanvas = document.createElement('canvas');
  confettiCanvas.id = 'quizConfettiCanvas';
  confettiCanvas.style.position = 'fixed';
  confettiCanvas.style.top = '0';
  confettiCanvas.style.left = '0';
  confettiCanvas.style.width = '100vw';
  confettiCanvas.style.height = '100vh';
  confettiCanvas.style.pointerEvents = 'none';
  confettiCanvas.style.zIndex = '99999';
  document.body.appendChild(confettiCanvas);

  const ctx = confettiCanvas.getContext('2d');
  let width = (confettiCanvas.width = window.innerWidth);
  let height = (confettiCanvas.height = window.innerHeight);

  const handleResize = () => {
    if (!confettiCanvas) return;
    width = confettiCanvas.width = window.innerWidth;
    height = confettiCanvas.height = window.innerHeight;
  };
  window.addEventListener('resize', handleResize);

  // Palet NusanTari dengan specular sheen hologram
  const colors = [
    { base: '#D9A441', sheen: '#FFF2C6' },
    { base: '#FCE29A', sheen: '#FFFFFF' },
    { base: '#B8860B', sheen: '#FCE29A' },
    { base: '#A43A2A', sheen: '#FAD4C0' },
    { base: '#5B1717', sheen: '#D9A441' },
    { base: '#2B120F', sheen: '#FCE29A' },
    { base: '#F8F3E9', sheen: '#FFFFFF' },
    { base: '#FFFDF9', sheen: '#D9A441' }
  ];

  const pieces = [];
  const count = 95;

  for (let i = 0; i < count; i++) {
    const col = colors[Math.floor(Math.random() * colors.length)];
    pieces.push({
      x: Math.random() * width,
      y: Math.random() * -height - 10,
      w: Math.random() * 8 + 6,
      h: Math.random() * 12 + 10,
      color: col.base,
      sheen: col.sheen,
      speedY: Math.random() * 3 + 2.2,
      speedX: Math.random() * 2 - 1,
      tilt: Math.random() * 10 - 5,
      tiltAngle: Math.random() * Math.PI * 2,
      tiltAngleInc: Math.random() * 0.08 + 0.04,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 4,
      sway: Math.random() * 20,
      swaySpeed: Math.random() * 0.04 + 0.02
    });
  }

  function loop() {
    if (!confettiCanvas) return;
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < pieces.length; i++) {
      const p = pieces[i];
      p.tiltAngle += p.tiltAngleInc;
      p.rotation += p.rotSpeed;
      p.sway += p.swaySpeed;
      p.y += p.speedY;
      p.x += Math.sin(p.sway) * 1.5 + p.speedX;

      if (p.y > height + 25) {
        p.y = -25;
        p.x = Math.random() * width;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);

      const scaleX = Math.sin(p.tiltAngle);
      ctx.scale(scaleX, 1);

      const grad = ctx.createLinearGradient(-p.w / 2, -p.h / 2, p.w / 2, p.h / 2);
      if (scaleX > 0) {
        grad.addColorStop(0, p.color);
        grad.addColorStop(0.5, p.sheen);
        grad.addColorStop(1, p.color);
      } else {
        grad.addColorStop(0, p.sheen);
        grad.addColorStop(0.5, p.color);
        grad.addColorStop(1, p.sheen);
      }

      ctx.fillStyle = grad;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);

      ctx.strokeStyle = 'rgba(255, 253, 249, 0.4)';
      ctx.lineWidth = 0.5;
      ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h);

      ctx.restore();
    }

    confettiAnimId = requestAnimationFrame(loop);
  }

  confettiAnimId = requestAnimationFrame(loop);
}

function stopCelebrationConfetti() {
  if (confettiAnimId) {
    cancelAnimationFrame(confettiAnimId);
    confettiAnimId = null;
  }
  if (confettiCanvas && confettiCanvas.parentNode) {
    confettiCanvas.parentNode.removeChild(confettiCanvas);
  }
  confettiCanvas = null;
}

/* =========================================
   LOGIKA KUIS
   ========================================= */
let quizIndex = 0, quizScore = 0, quizAnswered = false;
function initQuiz() {
  const btnStart = $('#btnStartQuiz');
  if (!btnStart) return;
  stopCelebrationConfetti();
  $('#quizStart').style.display = 'block';
  $('#quizPlay').style.display = 'none';
  $('#quizResult').style.display = 'none';
  btnStart.onclick = startQuiz;
  $('#btnNext').onclick = nextQuestion;
  $('#btnRestartQuiz').onclick = resetQuiz;
}
function startQuiz() {
  stopCelebrationConfetti();
  quizIndex = 0; quizScore = 0; quizAnswered = false;
  $('#quizStart').style.display = 'none';
  $('#quizResult').style.display = 'none';
  $('#quizPlay').style.display = 'block';
  loadQuestion();
}
function loadQuestion() {
  quizAnswered = false;
  const q = QUIZ_DATA[quizIndex];
  $('#quizProgress').textContent = L === 'id' ? `Soal ${quizIndex + 1} dari ${QUIZ_DATA.length}` : `Question ${quizIndex + 1} of ${QUIZ_DATA.length}`;
  $('#quizScore').textContent = L === 'id' ? `Skor: ${quizScore}` : `Score: ${quizScore}`;
  $('#qText').textContent = (L === 'en' && q.questionEn) ? q.questionEn : q.question;
  const opts = (L === 'en' && q.optionsEn) ? q.optionsEn : q.options;
  $('#qOptions').innerHTML = opts.map((opt, i) => `
    <button class="quiz-opt" data-idx="${i}">${String.fromCharCode(65 + i)}. ${opt}</button>
  `).join('');
  $('#qFeedback').style.display = 'none';
  $('#btnNext').style.display = 'none';
  $('#qOptions').onclick = (e) => {
    const btn = e.target.closest('.quiz-opt');
    if (!btn || quizAnswered) return;
    checkAnswer(parseInt(btn.dataset.idx), btn);
  };
}
function checkAnswer(selectedIdx, btnEl) {
  quizAnswered = true;
  const q = QUIZ_DATA[quizIndex];
  const allOpts = $$('.quiz-opt');
  allOpts.forEach(opt => opt.disabled = true);
  const correctText = L === 'id' ? 'Benar!' : 'Correct!';
  const wrongText = L === 'id' ? 'Salah.' : 'Wrong.';
  const explanation = (L === 'en' && q.explanationEn) ? q.explanationEn : q.explanation;
  if (selectedIdx === q.answer) {
    quizScore += 10;
    btnEl.classList.add('correct');
    $('#qFeedback').innerHTML = `<span style="color:green; font-weight:bold;">${correctText}</span> ${explanation}`;
  } else {
    btnEl.classList.add('wrong');
    allOpts[q.answer].classList.add('correct');
    $('#qFeedback').innerHTML = `<span style="color:red; font-weight:bold;">${wrongText}</span> ${explanation}`;
  }
  $('#qFeedback').style.display = 'block';
  $('#quizScore').textContent = L === 'id' ? `Skor: ${quizScore}` : `Score: ${quizScore}`;
  const btnNext = $('#btnNext');
  btnNext.style.display = 'inline-block';
  if (quizIndex === QUIZ_DATA.length - 1) {
    btnNext.textContent = L === 'id' ? 'Lihat Hasil' : 'See Results';
  } else {
    btnNext.textContent = t('quiz_next');
  }
}
function nextQuestion() {
  quizIndex++;
  if (quizIndex < QUIZ_DATA.length) loadQuestion();
  else showResult();
}
function showResult() {
  $('#quizPlay').style.display = 'none';
  $('#quizResult').style.display = 'block';
  const maxScore = QUIZ_DATA.length * 10;
  $('#finalScore').textContent = `${quizScore} / ${maxScore}`;
  let msg = '';
  if (L === 'id') {
    if (quizScore === maxScore) msg = 'Luar biasa! Kamu ahli budaya Nusantara! 🏆';
    else if (quizScore >= 70) msg = 'Bagus sekali! Pengetahuanmu tentang tari Indonesia sudah tinggi. 👏';
    else if (quizScore >= 40) msg = 'Lumayan! Terus belajar tentang budaya kita ya. 📚';
    else msg = 'Jangan menyerah! Yuk jelajahi lagi halaman tarian dan coba lagi. 💪';
  } else {
    if (quizScore === maxScore) msg = 'Outstanding! You are an expert in Nusantara culture! 🏆';
    else if (quizScore >= 70) msg = 'Great job! Your knowledge of Indonesian dance is high. 👏';
    else if (quizScore >= 40) msg = 'Not bad! Keep learning about our culture. 📚';
    else msg = 'Don\'t give up! Explore the dances page and try again. 💪';
  }
  $('#finalMsg').textContent = msg;
  startCelebrationConfetti();
}
function resetQuiz() {
  stopCelebrationConfetti();
  startQuiz();
}

// Pasang Strip Batik Otomatis (Kecuali Beranda)
if (page !== 'home') {
  const pageHead = document.querySelector('.page-head');
  if (pageHead) {
    pageHead.insertAdjacentHTML('afterend', '<div class="batik-strip-hero"><div class="batik-track"></div></div>');}
}

renderAll();