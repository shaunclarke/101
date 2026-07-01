/* ============================================================
   Puppies 101 — EN / AF language toggle
   Self-contained: swaps all visible copy to Afrikaans and back,
   remembers the choice in localStorage. No external service.
   ============================================================ */
(function () {
  // Afrikaans translations, keyed by the exact English text (whitespace-collapsed).
  // Anything without an entry is left untouched (names, numbers, brand words).
  var DICT = {
    // ---- chrome / nav / footer (all pages) ----
    "Force-Free Puppy Training": "Kragvrye Hondjie-opleiding",
    "Home": "Tuis",
    "About": "Oor",
    "Services": "Dienste",
    "Gallery": "Galery",
    "Happy Tails": "Gelukkige Sterte",
    "FAQ": "Vrae",
    "Enrol Now": "Skryf In",
    "Explore": "Verken",
    "About Marilize": "Oor Marilize",
    "Contact": "Kontak",
    "Get in touch": "Kom in kontak",
    "079 696 3812 (Call / WhatsApp)": "079 696 3812 (Bel / WhatsApp)",
    "Puppies 101. All rights reserved.": "Puppies 101. Alle regte voorbehou.",
    "Force-Free · MERA Standards": "Kragvry · MERA-standaarde",
    "Positive, force-free puppy training with Marilize — socialisation, foundations & obedience for confident, happy dogs.": "Positiewe, kragvrye hondjie-opleiding met Marilize — sosialisering, grondslae & gehoorsaamheid vir selfversekerde, gelukkige honde.",
    "Positive, force-free puppy training with Marilize — socialisation, life skills & behaviour support for confident, happy dogs.": "Positiewe, kragvrye hondjie-opleiding met Marilize — sosialisering, lewensvaardighede & gedragsondersteuning vir selfversekerde, gelukkige honde.",
    "Call / WhatsApp": "Bel / WhatsApp",
    "Email": "E-pos",
    "Facebook": "Facebook",

    // ---- HOME ----
    "Force-Free Puppy Training · Durbanville, Cape Town": "Kragvrye Hondjie-opleiding · Durbanville, Kaapstad",
    "Every great dog": "Elke wonderlike hond",
    "starts as a": "begin as 'n",
    "good puppy": "goeie hondjie",
    "let's": "kom ons",
    "begin!": "begin!",
    "Positive. Force-free. Fun.": "Positief. Kragvry. Pret.",
    "Tails wagging from day one.": "Sterte swaai van dag een af.",
    "Book a class": "Bespreek 'n klas",
    "See our services": "Sien ons dienste",
    "Small groups.": "Klein groepe.",
    "Big tail wags.": "Groot stertswaaie.",
    "good dog!": "goeie hond!",
    "New pup?": "Nuwe hondjie?",
    "No worries!": "Geen probleem!",
    "We start with": "Ons begin met",
    "the basics.": "die basiese.",
    "From zoomies to good manners.": "Van zoemies tot goeie maniere.",
    "Let's grow together.": "Kom ons groei saam.",
    "What we offer": "Wat ons bied",
    "Ways we can": "Maniere hoe ons kan",
    "help": "help",
    "Positive, reward-based training that builds confidence and great manners — for puppies and the humans who love them.": "Positiewe, beloning-gebaseerde opleiding wat selfvertroue en goeie maniere bou — vir hondjies en die mense wat hulle liefhet.",
    "Puppy": "Hondjie-",
    "Socialisation": "Sosialisering",
    "Safe, supervised play and gentle new experiences during the critical early weeks, so your pup grows up calm and confident.": "Veilige, gemonitorde speel en sagte nuwe ervarings tydens die kritieke vroeë weke, sodat jou hondjie kalm en selfversekerd grootword.",
    "Friends,": "Vriende,",
    "not fears.": "nie vrese nie.",
    "Basic Obedience": "Basiese Gehoorsaamheid",
    "& Life Skills": "& Lewensvaardighede",
    "Sit, settle, recall, loose-lead walking & polite manners — the everyday essentials that make life together easy.": "Sit, vestig, terugroep, los-leiband stap & beleefde maniere — die alledaagse noodsaaklikhede wat die lewe saam maklik maak.",
    "Calm, confident,": "Kalm, selfversekerd,",
    "connected.": "verbonde.",
    "Fun, Positive": "Pret, Positief",
    "& Reward Based": "& Beloning-gebaseer",
    "Every session is built on positive feedback and rewards — never fear or force. Training that's genuinely fun.": "Elke sessie is gebou op positiewe terugvoer en belonings — nooit vrees of dwang nie. Opleiding wat werklik pret is.",
    "Learning": "Leer",
    "they love.": "wat hulle geniet.",
    "All services & details": "Alle dienste & besonderhede",
    "Meet Marilize": "Ontmoet Marilize",
    "Kind training that": "Vriendelike opleiding wat",
    "sticks": "bly",
    "Marilize holds a diploma in animal behaviour from COAPE and a degree in veterinary biology from the University of Pretoria. She's passionate about helping puppies grow into confident, well-behaved and happy dogs — using positive, force-free methods that make training enjoyable for the whole family.": "Marilize het 'n diploma in dieregedrag van COAPE en 'n graad in veterinêre biologie van die Universiteit van Pretoria. Sy is passievol daaroor om hondjies te help ontwikkel in selfversekerde, gehoorsame en gelukkige honde — met positiewe, kragvrye metodes wat opleiding genotvol maak vir die hele gesin.",
    "...trust first, always.": "...vertroue eerste, altyd.",
    "Marilize's story": "Marilize se storie",
    "our promise": "ons belofte",
    "We strictly follow": "Ons volg streng",
    "MERA standards": "MERA-standaarde",
    "— positive feedback, force-free training — building trust and a stronger bond between you and your dog.": "— positiewe terugvoer, kragvrye opleiding — wat vertroue bou en 'n sterker band tussen jou en jou hond skep.",
    "Let's chat!": "Kom ons gesels!",
    "Your pup's best start": "Jou hondjie se beste begin",
    "is just a message away.": "is net 'n boodskap weg.",
    "Where": "Waar",
    "good dogs": "goeie honde",
    "begin.": "begin.",
    "Patience": "Geduld",
    "Play": "Speel",
    "Praise": "Lof",

    // ---- ABOUT ----
    "Meet your trainer": "Ontmoet jou afrigter",
    "Hi, I'm": "Hallo, ek is",
    "Animal behaviourist, lifelong dog lover, and full-time believer that kind, force-free training builds the happiest dogs.": "Dieregedragkundige, lewenslange hondeliefhebber, en voltydse gelowige dat vriendelike, kragvrye opleiding die gelukkigste honde bou.",
    "My story": "My storie",
    "Behaviour first,": "Gedrag eerste,",
    "always": "altyd",
    "I'm a dedicated professional in the field of animal behaviour. I hold a diploma in animal behaviour from": "Ek is 'n toegewyde professionele persoon in die veld van dieregedrag. Ek het 'n diploma in dieregedrag van",
    "and a degree in veterinary biology from the": "en 'n graad in veterinêre biologie van die",
    "— so everything we do is grounded in how dogs actually think, learn and feel.": "— so alles wat ons doen is gegrond op hoe honde werklik dink, leer en voel.",
    "I'm passionate about helping puppies grow into confident, well-behaved and happy dogs. At Puppies 101 we strictly adhere to the": "Ek is passievol daaroor om hondjies te help ontwikkel in selfversekerde, gehoorsame en gelukkige honde. By Puppies 101 hou ons streng by die",
    ", emphasising positive feedback and force-free training methods.": ", met die klem op positiewe terugvoer en kragvrye opleidingsmetodes.",
    "This approach makes every session enjoyable and effective — building trust and strengthening the bond between you and your pet. No fear, no force. Just patience, understanding and plenty of rewards.": "Hierdie benadering maak elke sessie genotvol en effektief — wat vertroue bou en die band tussen jou en jou troeteldier versterk. Geen vrees, geen dwang. Net geduld, begrip en baie belonings.",
    "...your puppy's biggest fan ✦": "...jou hondjie se grootste ondersteuner ✦",
    "Qualified & trusted": "Gekwalifiseer & vertrou",
    "Training you can": "Opleiding waarin jy kan",
    "believe in": "glo",
    "COAPE Diploma": "COAPE-diploma",
    "Diploma in animal behaviour from COAPE — a science-based understanding of how dogs learn and feel.": "Diploma in dieregedrag van COAPE — 'n wetenskap-gebaseerde begrip van hoe honde leer en voel.",
    "Veterinary Biology": "Veterinêre Biologie",
    "Degree in veterinary biology from the University of Pretoria, grounding every method in real canine science.": "Graad in veterinêre biologie van die Universiteit van Pretoria, wat elke metode in werklike honde-wetenskap grond.",
    "MERA Standards": "MERA-standaarde",
    "Strict adherence to MERA standards — positive feedback, force-free, and genuinely kind to your dog.": "Streng nakoming van MERA-standaarde — positiewe terugvoer, kragvry, en werklik vriendelik teenoor jou hond.",
    "force-free": "kragvry",
    "“The best training doesn't break a spirit — it builds one. Every confident, happy dog started with someone who chose patience over pressure.”": "“Die beste opleiding breek nie 'n gees nie — dit bou een. Elke selfversekerde, gelukkige hond het begin met iemand wat geduld bo druk gekies het.”",
    "Explore our classes": "Verken ons klasse",

    // ---- SERVICES ----
    "Our": "Ons",
    "services": "dienste",
    "Positive, reward-based training grounded in canine science. Every pup learns at their own pace — no fear, no force, just fun.": "Positiewe, beloning-gebaseerde opleiding gegrond op honde-wetenskap. Elke hondjie leer teen sy eie tempo — geen vrees, geen dwang, net pret.",
    "Basic Obedience &": "Basiese Gehoorsaamheid &",
    "Life Skills": "Lewensvaardighede",
    "The everyday essentials — sit, settle, recall, loose-lead walking and polite manners that make life together easy and enjoyable.": "Die alledaagse noodsaaklikhede — sit, vestig, terugroep, los-leiband stap en beleefde maniere wat die lewe saam maklik en genotvol maak.",
    "Fun, Positive &": "Pret, Positief &",
    "Reward Based": "Beloning-gebaseer",
    "Behaviour Consultation": "Gedragskonsultasie",
    "Worried about a specific behaviour? With a COAPE behaviour background, Marilize helps you understand the ‘why’ and build a kind, effective plan.": "Bekommerd oor 'n spesifieke gedrag? Met 'n COAPE-gedragsagtergrond help Marilize jou om die ‘hoekom’ te verstaan en 'n vriendelike, effektiewe plan te bou.",
    "Understanding first,": "Begrip eerste,",
    "solutions next.": "oplossings volgende.",
    "At-Home, One-on-One Training": "By die Huis, Een-tot-Een Opleiding",
    "Personalised training in the comfort of your own home — ideal for busy schedules, nervous pups, or focused individual attention.": "Persoonlike opleiding in die gemak van jou eie huis — ideaal vir besige skedules, senuweeagtige hondjies, of gefokusde individuele aandag.",
    "Just you, your pup": "Net jy, jou hondjie",
    "& a plan.": "& 'n plan.",
    "Enquire about a service": "Doen navraag oor 'n diens",
    "How it works": "Hoe dit werk",
    "From first paw to": "Van eerste poot tot",
    "confident companion": "selfversekerde maat",
    "Send a quick message with your puppy's age and what you'd like to work on. We'll recommend the right service to start with.": "Stuur 'n vinnige boodskap met jou hondjie se ouderdom en waaraan jy wil werk. Ons sal die regte diens aanbeveel om mee te begin.",
    "A plan that fits": "'n Plan wat pas",
    "Whether it's a small group or at-home sessions, we tailor the approach to your pup, your goals and your routine.": "Of dit 'n klein groep of by-die-huis-sessies is, ons pas die benadering aan by jou hondjie, jou doelwitte en jou roetine.",
    "Practise together": "Oefen saam",
    "You'll leave each session with simple, force-free homework that fits into everyday life. Small wins, every week.": "Jy verlaat elke sessie met eenvoudige, kragvrye huiswerk wat in die alledaagse lewe inpas. Klein oorwinnings, elke week.",
    "Watch them flourish": "Sien hulle floreer",
    "Confidence grows, manners stick, and the bond between you and your dog gets stronger with every happy session.": "Selfvertroue groei, maniere bly, en die band tussen jou en jou hond word sterker met elke gelukkige sessie.",
    "Not sure which service fits?": "Nie seker watter diens pas nie?",
    "Just ask — we'll guide you.": "Vra net — ons sal jou lei.",

    // ---- GALLERY ----
    "Wagging tails": "Swaaiende sterte",
    "Moments worth a": "Oomblikke werd 'n",
    "treat": "lekkerny",
    "Happy graduates, first friendships and proud puppy moments. Tap any photo to view it bigger — and picture your pup here.": "Gelukkige gegradueerdes, eerste vriendskappe en trotse hondjie-oomblikke. Tik enige foto om dit groter te sien — en stel jou jou hondjie hier voor.",
    "All": "Alles",
    "Training": "Opleiding",
    "Graduates": "Gegradueerdes",
    "Playtime": "Speeltyd",
    "Top of the class ✦": "Top van die klas ✦",
    "Zoomies!": "Zoemies!",
    "Such a good sit": "So 'n goeie sit",
    "New best friends": "Nuwe beste maats",
    "Happy chaos": "Gelukkige chaos",
    "Focus & rewards": "Fokus & belonings",
    "Proud pup": "Trotse hondjie",
    "Making friends": "Maak vriende",
    "Play bow!": "Speelbuiging!",
    "Loose-lead pro": "Los-leiband pro",
    "Graduation day": "Graduasiedag",
    "Confidence growing": "Selfvertroue groei",
    "Your pup could be next ✦": "Jou hondjie kan volgende wees ✦",
    "Enrol your puppy": "Skryf jou hondjie in",

    // ---- TESTIMONIALS ----
    "Kind words": "Vriendelike woorde",
    "Happy": "Gelukkige",
    "tails": "sterte",
    "The bit that makes it all worthwhile — puppy parents sharing how training changed life with their dog.": "Die deel wat dit alles die moeite werd maak — hondjie-ouers wat deel hoe opleiding die lewe met hul hond verander het.",
    "We absolutely loved our puppy obedience and socialization training with Marilize. Weekly lessons were so much fun and we learnt so much. Marilize creates such a wonderful environment and is very knowledgeable. Graduation was bittersweet to have to say goodbye.": "Ons was mal oor ons hondjie-gehoorsaamheid- en sosialiseringsopleiding met Marilize. Weeklikse lesse was so lekker en ons het soveel geleer. Marilize skep so 'n wonderlike omgewing en is baie kundig. Graduasie was bittersoet om totsiens te moes sê.",
    "Obedience & Socialisation": "Gehoorsaamheid & Sosialisering",
    "We learnt so much, the training was super useful and the socialisation aspect for our little boy was amazing.": "Ons het soveel geleer, die opleiding was uiters nuttig en die sosialiseringsaspek vir ons seuntjie was wonderlik.",
    "Marilize is incredible with puppies of all breeds, so very knowledgeable, and has the softest, most caring nature! Highly recommended!": "Marilize is ongelooflik met hondjies van alle rasse, so baie kundig, en het die sagste, mees omgee-natuur! Hoogs aanbeveel!",
    "Recommended": "Aanbeveel",
    "Professional, knowledgeable, and always fun…": "Professioneel, kundig, en altyd pret…",
    "Our little boy graduated puppy school yesterday. He absolutely loved going to school and loved Marilize even more. Marilize is so patient and gentle with the pups and the pawrents, really makes for a good learning environment. Highly recommend Puppies 101 for socializing and basic obedience training.": "Ons seuntjie het gister van hondjieskool gegradueer. Hy was mal daaroor om skool toe te gaan en was nóg meer mal oor Marilize. Marilize is so geduldig en sag met die hondjies en die pootjie-ouers, dit maak werklik 'n goeie leeromgewing. Beveel Puppies 101 hoogs aan vir sosialisering en basiese gehoorsaamheidsopleiding.",
    "Puppy graduate": "Hondjie-gegradueerde",
    "As a first-time puppy parent, I wasn't sure what to expect—but Puppies 101 exceeded every hope I had. The classes were a perfect blend of structure and play, and Trainer Marilize was absolutely phenomenal. She truly understands both canine behaviour and human nerves, creating a space where both pup and owner feel safe, seen, and excited to learn.": "As 'n eerste-keer hondjie-ouer was ek nie seker wat om te verwag nie—maar Puppies 101 het elke hoop wat ek gehad het oortref. Die klasse was 'n perfekte mengsel van struktuur en speel, en Afrigter Marilize was absoluut fenomenaal. Sy verstaan werklik beide honde-gedrag en menslike senuwees, en skep 'n ruimte waar beide hondjie en eienaar veilig, gesien en opgewonde voel om te leer.",
    "The sessions were practical, fun, and surprisingly transformational. We covered everything from basic commands to socialization, and Marilize offered real-time feedback tailored to each dog's personality. What I loved most was how she made training feel like bonding—not just obedience.": "Die sessies was prakties, pret, en verbasend transformerend. Ons het alles gedek van basiese opdragte tot sosialisering, en Marilize het real-time terugvoer gegee wat by elke hond se persoonlikheid aangepas is. Wat ek die meeste geniet het, was hoe sy opleiding soos verbinding laat voel het—nie net gehoorsaamheid nie.",
    "The environment was clean, friendly, and full of wagging tails. And the joy of watching my puppy grow in confidence and calm? Absolutely priceless. If you're wondering whether it's worth it—yes. It's not just training. It's a foundation for trust, joy, and lifelong connection.": "Die omgewing was skoon, vriendelik, en vol swaaiende sterte. En die vreugde om my hondjie te sien groei in selfvertroue en kalmte? Absoluut onbetaalbaar. As jy wonder of dit die moeite werd is—ja. Dit is nie net opleiding nie. Dit is 'n grondslag vir vertroue, vreugde, en lewenslange verbinding.",
    "First-time puppy parent": "Eerste-keer hondjie-ouer",
    "Ready to write your own": "Gereed om jou eie",
    "happy tail?": "gelukkige stert te skryf?",

    // ---- FAQ ----
    "Good to know": "Goed om te weet",
    "Your questions,": "Jou vrae,",
    "answered": "beantwoord",
    "Everything you might be wondering before your pup's first class. Can't find your question? Just ask — we're happy to help.": "Alles waaroor jy dalk wonder voor jou hondjie se eerste klas. Kan jy nie jou vraag vind nie? Vra net — ons help graag.",
    "What age should my puppy start?": "Op watter ouderdom moet my hondjie begin?",
    "The earlier the better! The critical socialisation window closes around 16 weeks, so puppy classes are ideal from about 8 weeks (once your vet is happy with vaccinations). Starting early sets your pup up for a confident, happy life — but it's never too late to begin.": "Hoe vroeër hoe beter! Die kritieke sosialiseringsvenster sluit rondom 16 weke, so hondjieklasse is ideaal van ongeveer 8 weke af (sodra jou veearts tevrede is met inentings). Om vroeg te begin berei jou hondjie voor vir 'n selfversekerde, gelukkige lewe — maar dit is nooit te laat om te begin nie.",
    "What does “force-free” actually mean?": "Wat beteken “kragvry” eintlik?",
    "It means we never use fear, pain or intimidation to train. Instead we use positive feedback — rewarding the behaviour we want — so learning is enjoyable and builds trust. We strictly follow MERA standards, and it's backed by Marilize's qualifications in animal behaviour and veterinary biology.": "Dit beteken ons gebruik nooit vrees, pyn of intimidasie om op te lei nie. In plaas daarvan gebruik ons positiewe terugvoer — ons beloon die gedrag wat ons wil hê — sodat leer genotvol is en vertroue bou. Ons volg streng die MERA-standaarde, en dit word ondersteun deur Marilize se kwalifikasies in dieregedrag en veterinêre biologie.",
    "Do I need any experience?": "Het ek enige ondervinding nodig?",
    "Not at all. Most of our puppy parents are brand new to dog training. We guide you every step of the way and give you simple, doable homework — you'll be amazed how quickly you both pick it up.": "Glad nie. Die meeste van ons hondjie-ouers is splinternuut in honde-opleiding. Ons lei jou elke tree van die pad en gee jou eenvoudige, doenbare huiswerk — jy sal verbaas wees hoe vinnig julle dit albei aanleer.",
    "How big are the classes?": "Hoe groot is die klasse?",
    "We keep classes small on purpose, so every puppy and every human gets real attention, support and space to learn without being overwhelmed.": "Ons hou klasse doelbewus klein, sodat elke hondjie en elke mens werklike aandag, ondersteuning en ruimte kry om te leer sonder om oorweldig te word.",
    "My puppy is nervous / over-excited. Can you help?": "My hondjie is senuweeagtig / oor-opgewonde. Kan julle help?",
    "Absolutely — that's exactly what we're here for. With a COAPE behaviour background, Marilize tailors the approach to your individual pup. For specific concerns, a one-on-one behaviour consultation may be the best place to start.": "Absoluut — dis presies waarvoor ons hier is. Met 'n COAPE-gedragsagtergrond pas Marilize die benadering aan by jou individuele hondjie. Vir spesifieke bekommernisse mag 'n een-tot-een gedragskonsultasie die beste plek wees om te begin.",
    "What should I bring to class?": "Wat moet ek klas toe bring?",
    "Your puppy on a comfortable flat collar or harness and lead, plenty of small soft treats your pup loves, and a water bowl. We'll cover everything else when you enrol.": "Jou hondjie aan 'n gemaklike plat halsband of tuig en leiband, baie klein sagte lekkernye waarvan jou hondjie hou, en 'n waterbak. Ons dek alles anders wanneer jy inskryf.",
    "Where are classes held?": "Waar word klasse gehou?",
    "We're based in": "Ons is geleë in",
    "Durbanville, Cape Town": "Durbanville, Kaapstad",
    ". Get in touch with your puppy's age and we'll share venue details and class times, and point you to the right class.": ". Kom in kontak met jou hondjie se ouderdom en ons sal die plekbesonderhede en klastye deel, en jou na die regte klas wys.",
    "How do we get started?": "Hoe begin ons?",
    "Easy — send a quick message with your puppy's age and what you'd like to work on. We'll recommend the right class and get you booked in. Your pup's best start is just a message away.": "Maklik — stuur 'n vinnige boodskap met jou hondjie se ouderdom en waaraan jy wil werk. Ons sal die regte klas aanbeveel en jou inskryf. Jou hondjie se beste begin is net 'n boodskap weg.",
    "Still wondering about something?": "Wonder jy nog oor iets?",
    "Just ask!": "Vra net!",
    "Ask us anything": "Vra ons enigiets",

    // ---- CONTACT ----
    "Your pup's best start is a": "Jou hondjie se beste begin is 'n",
    "message": "boodskap",
    "away": "weg",
    "Tell us your puppy's age and what you'd like to work on, and we'll recommend the perfect class. We can't wait to meet your pup!": "Vertel ons jou hondjie se ouderdom en waaraan jy wil werk, en ons sal die perfekte klas aanbeveel. Ons kan nie wag om jou hondjie te ontmoet nie!",
    "079 696 3812 · usually replies fast": "079 696 3812 · antwoord gewoonlik vinnig",
    "Your name": "Jou naam",
    "Puppy's age": "Hondjie se ouderdom",
    "Which service are you interested in?": "In watter diens stel jy belang?",
    "Puppy Socialisation": "Hondjie-sosialisering",
    "Basic Obedience & Life Skills Training": "Basiese Gehoorsaamheid & Lewensvaardigheidsopleiding",
    "Fun, Positive & Reward Based Training": "Pret, Positiewe & Beloning-gebaseerde Opleiding",
    "At-home, one-on-one training": "By die huis, een-tot-een opleiding",
    "Not sure yet — help me choose!": "Nog nie seker nie — help my kies!",
    "Tell us about your puppy": "Vertel ons van jou hondjie",
    "Send via WhatsApp": "Stuur via WhatsApp",
    "Prefer email?": "Verkies e-pos?",
    "Send as an email instead": "Stuur eerder as 'n e-pos",
    "Find us here ⤵": "Vind ons hier ⤵",
    "Where to find us": "Waar om ons te vind",

    // ---- form placeholders ----
    "e.g. 10 weeks": "bv. 10 weke",
    "Breed, age, and what you'd love to work on... or just say hi!": "Ras, ouderdom, en waaraan jy graag wil werk... of sê net hallo!",
    "Drop a joyful puppy photo": "Laat 'n vrolike hondjie-foto val"
  };

  var KEY = 'p101_lang';
  var norm = function (s) { return s.replace(/\s+/g, ' ').trim(); };

  function translateTextNodes(toAf) {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (/SCRIPT|STYLE/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        if (p.closest('[data-no-translate]')) return NodeFilter.FILTER_REJECT;
        return n.nodeValue && n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      if (node.__en === undefined) node.__en = node.nodeValue;
      var orig = node.__en;
      if (toAf) {
        var tr = DICT[norm(orig)];
        if (tr) {
          var lead = (orig.match(/^\s*/) || [''])[0];
          var trail = (orig.match(/\s*$/) || [''])[0];
          node.nodeValue = lead + tr + trail;
        }
      } else {
        node.nodeValue = orig;
      }
    });
  }

  function translateAttrs(toAf) {
    document.querySelectorAll('[placeholder]').forEach(function (el) {
      if (el.__enPh === undefined) el.__enPh = el.getAttribute('placeholder');
      var orig = el.__enPh;
      var tr = DICT[norm(orig || '')];
      el.setAttribute('placeholder', toAf && tr ? tr : orig);
    });
  }

  function apply(lang) {
    var toAf = lang === 'af';
    translateTextNodes(toAf);
    translateAttrs(toAf);
    document.documentElement.setAttribute('lang', toAf ? 'af' : 'en');
    document.querySelectorAll('[data-lang-toggle] [data-l]').forEach(function (s) {
      s.classList.toggle('on', s.getAttribute('data-l') === lang);
    });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  function buildToggle() {
    var links = document.querySelector('.nav__links');
    if (!links || links.querySelector('[data-lang-toggle]')) return;
    // inject styles once
    if (!document.getElementById('lang-toggle-style')) {
      var st = document.createElement('style');
      st.id = 'lang-toggle-style';
      st.textContent =
        '.lang-toggle{display:inline-flex;align-items:center;gap:2px;border:1.6px solid var(--ink);border-radius:40px;padding:3px;background:transparent;cursor:pointer;margin-left:10px}' +
        '.lang-toggle span{font-family:var(--f-sans,system-ui),sans-serif;font-weight:700;font-size:.62rem;letter-spacing:.12em;padding:6px 10px;border-radius:40px;color:var(--ink);line-height:1;transition:background .2s,color .2s}' +
        '.lang-toggle span.on{background:var(--blush-bright);color:#fff}' +
        '@media (max-width:940px){.lang-toggle{margin:14px 6px 0;align-self:flex-start}}';
      document.head.appendChild(st);
    }
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-toggle';
    btn.setAttribute('data-lang-toggle', '');
    btn.setAttribute('aria-label', 'Switch language / Verander taal');
    btn.innerHTML = '<span data-l="en">EN</span><span data-l="af">AF</span>';
    btn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('lang') === 'af' ? 'en' : 'af';
      apply(next);
    });
    var cta = links.querySelector('.nav__cta');
    if (cta) links.insertBefore(btn, cta);
    else links.appendChild(btn);
  }

  function init() {
    buildToggle();
    var saved = 'en';
    try { saved = localStorage.getItem(KEY) || 'en'; } catch (e) {}
    apply(saved);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
