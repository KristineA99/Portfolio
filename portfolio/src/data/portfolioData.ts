// Her ligger alt INNHOLDET på siden. Vil du endre tekst, legge til
// et prosjekt eller en ferdighet, gjør du det her – ikke i komponentene.

export type Course = {
  name: string
  description: string // hva du lærte i faget
  ongoing?: boolean // valgfritt: true hvis du tar faget nå
}

export type Education = {
  period: string
  title: string
  school: string
  courses: Course[]
}

export type SkillGroup = {
  title: string
  skills: string[]
}

// En del av prosjektsiden, f.eks. "Logo" eller "Mønster"
export type Section = {
  title?: string
  text?: string
  images?: string[]
  layout?: 'stack' | 'grid' | 'carousel' // stack = under hverandre (standard), grid = to kolonner, carousel = bla mellom bildene
  fit?: 'cover' | 'contain' // cover = fyller rammen (standard), contain = hele bildet på hvit bakgrunn
  aspect?: string // rammeform, f.eks. '3 / 4' (stående), '1 / 1' (kvadrat) eller '16 / 9' (liggende)
  spin?: string[] // snurrebilde i denne delen
  video?: string // film, f.eks. '/videos/kravlos.mp4'
  videoAutoplay?: boolean // true = spilles av automatisk uten lyd (som en GIF)
  showFlavors?: boolean // vis smaksvelgeren i denne delen
  pattern?: {
  image: string // mønsteret (former på gjennomsiktig bakgrunn)
  cream: string // beige/hvit farge fra identiteten
  colors: { name: string; color: string; light: string }[] // bakgrunnsfargene
}
}

// En smak (brukes bare av Kravløs)
export type Flavor = {
  name: string
  description?: string // brukes ikke lenger, kan slettes
  color: string // hovedfarge, f.eks. '#e30613'
  tint?: string // brukes ikke lenger, kan slettes
  logo: string
  bottles: string
  label: string
}

export type Project = {
  slug: string // brukes i lenken, f.eks. /prosjekter/kravlos (små bokstaver, ingen æøå eller mellomrom)
  title: string
  category: string // hva slags prosjekt det er
  description: string // kort tekst som vises på forsiden
  intro: string // lengre tekst som vises på prosjektsiden
  image?: string // forsidebilde, f.eks. '/images/prosjekter/kravlos/forside.jpg'
  images?: string[] // brukes bare hvis prosjektet ikke har sections
  facts?: { label: string; value: string }[] // faktaboks øverst
  sections?: Section[] // delene av prosjektsiden
  flavors?: Flavor[] // smakene (bare Kravløs)
  comingSoon?: boolean // true = bildet blir uskarpt med "Kommer snart"-tekst
}

export const name = 'Kristine Aga'

export const bio =
  'En bonde i byn som har lært seg design fra westerdals og programering fra Oslomet. Jeg er nyutdannet og ser etter en jobb innen fullstack-utvikling (også åpen for frontend- og backend- utvikling)!'

// Bildene til bildeveggen i biografien (maks 7).
// Legg bildene i public/images og skriv stien her, f.eks. '/images/strikking.jpg'.
// Mangler et bilde, vises en grå boks i stedet.
export const bioImages: string[] = [
  '/images/meg.jpg',
  '/images/høns.jpg',
  '/images/spill.jpg',
  '/images/mario.webp',
  '/images/strikk.jpg',
  '/images/bingo.jpg',
  '/images/tur.jpg',
]

export const education: Education[] = [
  {
    period: '08.2024 – 06.2027',
    title: 'Informasjonsteknologi (Bachelor)',
    school: 'Oslo Metropolitan University, Oslo',
    courses: [
      {
        name: 'Programmering',
        description:
          'Grunnleggende programmering i Java: variabler, løkker, metoder, klasser og objektorientert tankegang.',
      },
      {
        name: 'Webutvikling og inkluderende design',
        description:
          'Bygge nettsider med HTML og CSS, og lage løsninger som fungerer for alle, også brukere med nedsatt funksjonsevne (universell utforming).',
      },
      {
        name: 'Webprogrammering',
        description:
          'Lage dynamiske nettsider med JavaScript i nettleseren og en Java-backend (Spring Boot) som kobles mot en database.',
      },
      {
        name: 'Webapplikasjoner',
        description:
          'Fullstack-applikasjoner med ASP.NET Core (C#, MVC, Entity Framework) i backend og React med TypeScript i frontend, med REST-API, validering, testing og JWT-innlogging.',
      },
      {
        name: 'Databaser',
        description:
          'Datamodellering med ER-diagrammer, normalisering og SQL i MySQL: lage tabeller, skrive spørringer og koble sammen data.',
      },
      {
        name: 'Algoritmer og datastrukturer',
        description:
          'Lister, trær, hashtabeller og sortering, og hvordan man vurderer hvor effektiv en løsning er.',
      },
      {
        name: 'Systemutvikling',
        description:
          'Hvordan programvare utvikles i team: kravarbeid, modellering og smidige metoder som Scrum og Kanban.',
      },
      {
        name: 'Menneske-maskin-interaksjon',
        description:
          'Brukersentrert design: brukertesting, evaluering av grensesnitt og hvordan mennesker faktisk bruker teknologi.',
      },
      {
        name: 'Interaksjonsdesign og prototyping',
        description:
          'Fra idé til klikkbar prototype i Figma, med testing og forbedring underveis.',
      },
      {
        name: 'Datanettverk og skytjenester',
        description:
          'Hvordan internett fungerer, fra protokoller som TCP/IP og HTTP til nettverksprogrammering og skytjenester.',
      },
      {
        name: 'Operativsystemer',
        description:
          'Hva som skjer under panseret: prosesser, minne og filsystem, og å jobbe i Linux-terminalen med shell-script.',
      },
      {
        name: 'Praktisk IT-prosjekt',
        description:
          'Et reelt prosjekt i team fra start til slutt, med planlegging, utvikling og leveranse.',
      },
      {
        name: 'Internet of Things',
        description:
          'Programmere små enheter med sensorer og koble dem til nettet.',
      },
      {
        name: 'Datasikkerhet',
        description:
          'Programmere små enheter med sensorer og koble dem til nettet.',
      },
      {
        name: 'Introduksjon til kunstig intelligens',
        description:
          'Programmere små enheter med sensorer og koble dem til nettet.',
      },
    ],
  },
  {
    period: '08.2020 – 06.2023',
    title: 'Grafisk Design (Bachelor)',
    school: 'Westerdals, Oslo',
    courses: [
      {
        name: 'Visuell identitet',
        description:
          'Utvikle helhetlige visuelle profiler med logo, farger, typografi og designsystem.',
      },
      {
        name: 'Interaksjonsdesign',
        description:
          'Designe digitale grensesnitt med fokus på brukerflyt og hvordan brukeren samhandler med løsningen.',
      },
      {
        name: 'Tjenestedesign',
        description:
          'Kartlegge og forbedre hele brukerreisen i en tjeneste, med metoder som intervjuer og customer journey.',
      },
      {
        name: 'Historiefortellende design',
        description:
          'Bruke design til å fortelle historier og formidle et budskap på en engasjerende måte.',
      },
      {
        name: 'Redaksjonell design',
        description:
          'Layout, typografi og grid i magasiner og publikasjoner.',
      },
      {
        name: 'Animasjon',
        description:
          'Grunnleggende prinsipper for animasjon og bevegelse i digitale medier.',
      },
      {
        name: 'Designkritikk',
        description:
          'Analysere, gi og ta imot konstruktiv kritikk på design, og begrunne valgene mine.',
      },
      {
        name: 'Design for fremtiden',
        description:
          'Bærekraftig design og hvordan designere kan bidra til å løse framtidens utfordringer.',
      },
      {
        name: 'Bacheloroppgave',
        description:
          'Et selvstendig designprosjekt fra research til ferdig konsept, dokumentert i en akademisk rapport.',
      },
    ],
  },
]

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programmering',
    skills: ['Java', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'Python', 'C', 'Bash'],
  },
  {
    title: 'Verktøy og metoder',
    skills: [
      'Git',
      'GitHub',
      'IntelliJ',
      'VS Code',
      'Linux',
      'Shell-script',
      'Figma',
      'Adobe Creative Cloud',
      'Datamodellering',
      'JASP',
      'Scrum',
    ],
  },
]

// ------------- Oppsett til prosjektsidenen ------------- //

export const projects: Project[] = [

  // ------------- Kravløs ------------- //
    {
    slug: 'kravlos',
    title: 'Kravløs',
    category: 'Emballasjedesign og visuell identitet',
    description:
      'Emballasje og identitet for en hard seltzer med smakskombinasjoner fra hele verden – lav på kalorier, mild og forfriskende.',
    intro:
      'Kravløs er en hard seltzer med unike og spennende smakskombinasjoner som tar deg med på en smakfull reise verden rundt. Med lavt kaloriinnhold og en forfriskende, mild smak er Kravløs det perfekte valget for enhver anledning.',
    image: '/images/prosjekter/kravlos/Flaske1.webp',
    facts: [
      { label: 'Kontekst', value: 'Skoleprosjekt, Selvvalgt Designprosjekt Westerdals' },
      { label: 'Rolle', value: 'Konsept, identitet og emballasje' },
      { label: 'Verktøy', value: 'Illustrator, InDesign, Photoshop' },
      { label: 'Leveranser', value: 'Logo, mønster, etiketter, eske, trykksaker' },
    ],
    sections: [
      // Utfordring/mål med prosjektet.
      {
        title: 'Utfordringen',
        text: 'Hvordan skille seg ut i en hylle full av like bokser? Kravløs skulle være en uformell og leken drikk – uten krav – med en emballasje som føles like naturlig på et vorspiel som til middag.',
        images: ['/images/prosjekter/kravlos/Meg_flaske1-kopi.webp'],
      },
      // Logo og symbol
      {
        title: 'Logo og symbol',
        text: 'Logoen er en enkel ordlogo. Ø-en er løftet ut som et eget symbol, som kan stå alene på eske, korker og sosiale medier.',
        layout: 'grid',
        fit: 'contain',
        images: ['/images/prosjekter/kravlos/Logo.webp', '/images/prosjekter/kravlos/Symbol.webp'],
      },
      // Mønster
      {
        title: 'Mønster',
        text: 'Mønsteret er inspirert av boblene i drikken. Den illuterer den lette og forfriskende følelsen av å drikke en Kravløs, samtidig som det gir et tydelig visuelt uttrykk som skiller seg ut i hylla og viser hvilke smak det er.',
        images: ['/images/prosjekter/kravlos/Monster.webp'],
      },
      // Bla mellom de tre smakene. 
      {
        title: 'Tre smaker',
        text: 'Ett mønster, tre farger – én for hver smak. Slik henger serien sammen, samtidig som det er lett å se forskjell på smakene. Velg en smak for å se logo, flasker og etikett.',
        showFlavors: true,
      },
      // Flasken som snurrer
      {
        title: 'Flasken',
        text: 'Etiketten er laget for å fungere hele veien rundt flasken. Beveg musa over bildet for å snurre den.',
        spin: Array.from(
          { length: 18 },
          (_, i) => `/images/prosjekter/kravlos/snurr2/${String(i + 1).padStart(2, '0')}.jpg`,
        ),
      },
      // Emballasje og trykksaker
      {
        title: 'Emballasje og trykksaker',
        text: 'Mønsteret går igjen på esken, handlenettet og visittkortene, i én farge for å holde det enkelt og rimelig å trykke.',
        layout: 'grid',
        images: [
          '/images/prosjekter/kravlos/Boks.webp',
          '/images/prosjekter/kravlos/Veske.webp',
          '/images/prosjekter/kravlos/Visittkort1.webp',
          '/images/prosjekter/kravlos/Visittkort3.webp',
        ],
      },
    ],

    flavors: [
      {
        name: 'Grapefrukt & tranebær',
        description: 'Frisk og syrlig, med en rød farge som spiller på tranebær.',
        color: '#d7192a',
        tint: '#fbe3e1',
        logo: '/images/prosjekter/kravlos/smak/rod/Logo_rod.webp',
        bottles: '/images/prosjekter/kravlos/smak/rod/Flaske_tegning_rod.webp',
        label: '/images/prosjekter/kravlos/smak/rod/Etikett_rod.webp',
      },
      {
        name: 'Blodappelsin & pepper',
        description: 'Søt sitrus med et lite stikk av pepper, i en varm oransje.',
        color: '#e1761c',
        tint: '#fdebd8',
        logo: '/images/prosjekter/kravlos/smak/orange/Logo_orange.webp',
        bottles: '/images/prosjekter/kravlos/smak/orange/Flaske_tegning_orange.webp',
        label: '/images/prosjekter/kravlos/smak/orange/Etikett_orange.webp',
      },
      {
        name: 'Eple, rips & sitron',
        description: 'Den friskeste i serien, med en grønn farge som minner om eple.',
        color: '#2f8a34',
        tint: '#e3f1dd',
        logo: '/images/prosjekter/kravlos/smak/gron/Logo_gron.webp',
        bottles: '/images/prosjekter/kravlos/smak/gron/Flaske_tegning_gron.webp',
        label: '/images/prosjekter/kravlos/smak/gron/Etikett_gron.webp',
      },
    ],
  },

  // ------------- Ukjent ------------- //
  {
    slug: 'ukjent',
    title: 'Ukjent',
    category: 'Konsept og visuell identitet',
    description:
      'En bar designet for å gjøre det lettere å møte nye mennesker, med sosiale arrangementer og et stempelsystem som viser hvilket bord du skal sitte ved.',
    intro:
      'I Norge kan det være utfordrende å møte nye mennesker på grunn av en tilbaketrukket kultur. Derfor er Ukjent designet som en bar med fokus på å gjøre det enklere å knytte nye kontakter. Gjennom arrangementer som fremmer sosialt samvær, og et system der gjestene får et stempel som viser hvilket bord de skal sitte ved, skaper Ukjent en inkluderende atmosfære som oppmuntrer folk til å besøke baren alene.',
    image: '/images/prosjekter/ukjent/skjerm2.webp',
    facts: [
      { label: 'Kontekst', value: 'Bachelor, Westerdals' },
      { label: 'Rolle', value: 'Konsept, identitet og emballasje' },
      { label: 'Verktøy', value: 'Illustrator, InDesign, Photoshop' },
      { label: 'Leveranser', value: 'Logo, mønster, etiketter, eske, trykksaker' },
    ],
    sections: [

      // Utfordring/mål med prosjektet.
      {
        title: 'Utfordringen',
        text: 'Hvordan klare å skape en bar som har som mål å gjøre det enklere å møte nye mennesker, i en kultur som er kjent for å være tilbaketrukket og skeptisk til å snakke med fremmede?',
        fit: 'cover',
        aspect: '3 / 4',
        images: [
          '/images/prosjekter/ukjent/eksterior.webp',
        ]
      },

      // Ide
      {
        title: 'Ide',
        text: 'For å få nordmen litt ut av komforsonen så bruker baren stempel som gir kundene et bord. Her kan det konne andre som også har fått samme bordnummer.',
        images: [
           '/images/prosjekter/ukjent/Stempel.jpg'
        ]
      },

      // Logo og symbol
      {
        title: 'Logo',
        text: 'Logoen viser hvordan man starter som ukjent og ender som kjent. Dette vises ved at U-en står alene og at KJENT er koblet sammen.',
        fit: 'contain',
        images: ['/images/prosjekter/ukjent/Logo.webp'],
      },

      // Mønster
      {
        title: 'Mønster',
        text: 'Mønsteret illustrerer hvordan mennesker beveger seg rundt i rommet. Det er inspirert av hvordan folk beveger seg i barer og på utesteder, og hvordan de finner hverandre og knytter nye kontakter.',
        video: '/images/prosjekter/ukjent/Film.mp4',
        videoAutoplay: true,
      },

      // Drikkemeny
      {
        title: 'Drikkemeny',
        text: 'Drikkemenyen er designet for å gi en unik opplevelse, med enkelte og kreative drikker som reflekterer baren sin kultur.',
        layout: 'carousel',
        aspect: '4 / 3',
        fit: 'contain',
        images: [
          '/images/prosjekter/ukjent/1.webp',
          '/images/prosjekter/ukjent/2.webp',
          '/images/prosjekter/ukjent/3.webp',
          '/images/prosjekter/ukjent/4.webp',
          '/images/prosjekter/ukjent/5.webp',
        ],
      },

      // Reklameplakater
      {
        title: 'Reklameplakater',
        text: 'Plakatene gjenspeiler et varmt og inkluderende miljø som samler folk gjennom god musikk og drikke.',
        layout: 'grid',
        aspect: '2 / 3',
        images: [
          '/images/prosjekter/ukjent/plakat2.webp',
          '/images/prosjekter/ukjent/plakat4.webp',
          '/images/prosjekter/ukjent/plakat1.webp',
          '/images/prosjekter/ukjent/plakat3.webp',
        ],
      },

      //Visittkort
      {
        title: 'Visittkort',
        images: [
          '/images/prosjekter/ukjent/kort3.jpg',
        ],
      },
      
      // Sosialbingo
      {
        title: 'Sosialbingo',
        text: 'For å gjøre det lettere å starte å snakke med ukjente kan man ta i bruk sosialbingoen.',
        layout: 'grid',
        aspect: '3 / 4',
        images: [
          '/images/prosjekter/ukjent/Sosialbingo1.webp',
          '/images/prosjekter/ukjent/Sosialbingo2.webp'
        ]
      },

      // Emballasje og trykksaker
      {
        layout: 'grid',
        aspect: '3 / 4',
        images: [
          '/images/prosjekter/ukjent/Mac.webp',
          '/images/prosjekter/ukjent/kort1.jpg',
        ],
      },
    ],
  },

  // ------------- Til Overs ------------- //
  {
    slug: 'til-overs',
    title: 'Til Overs',
    category: 'Festival og visuell identitet',
    description:
      'En festival med mat, musikk og foredrag som setter fokus på matsvinn – all maten lages av «uperfekte» råvarer og rester.',
    intro:
      'Denne festivalen kombinerer mat, musikk og foredrag med et stort fokus på å redusere matsvinn. All maten som serveres, lages av «uperfekte» råvarer og rester som vanligvis ville blitt kastet. Gjester får også oppskrifter med seg, slik at de kan lage rettene hjemme og bli inspirert til å bruke mat mer bærekraftig.',
    image: '/images/prosjekter/til-overs/plakat-fargerik.webp',
    facts: [
      { label: 'Kontekst', value: 'Skoleprosjekt, Gruppeprosjekt' },
      { label: 'Rolle', value: 'Konsept ogidentitet' },
      { label: 'Verktøy', value: 'Illustrator, InDesign, Photoshop' },
      { label: 'Leveranser', value: 'Logo, mønster, plakater, trykksaker'},
    ],
    sections: [

  { title: 'Utfordringen', 
    text: 'Hvordan lage en festival som setter fokus på matsvinn, og samtidig gjør det til en positiv opplevelse for gjestene? Festivalen skulle være både lærerik og underholdende, med mat, musikk og foredrag som inspirerer til å redusere matsvinn i hverdagen.', 
    images: ['/images/prosjekter/til-overs/skilt.webp'] 
  },

  // Logo
  { title: 'Logo', 
    text: 'Logoen er enkel og tydelig, som fungerer godt på både store og små flater.', 
    layout: 'grid',
    fit: 'contain',
    images: [
      '/images/prosjekter/til-overs/logo-2.svg', // den enkle logoen (ditt filnavn)
      '/images/prosjekter/til-overs/logo-1.svg',
    ],
  },

  {
    title: 'Mønster',
    text: 'Mønsteret er inspirert av mat som ellers ville blitt kastet. Det er et lekent mønsker som kan brukes på ulike måter.',
    pattern: {
      image: '/images/prosjekter/til-overs/monster2.webp',
      cream: '#fff9e3',
      colors: [
        { name: 'Oransje', color: '#e64d0c', light: '#f58c5c' },
        { name: 'Grønn', color: '#97bd00', light: '#c0d35c' },
        { name: 'Blå', color: '#1361af', light: '#719cc5' },
      ],
    },
    
  },

  {
    title: 'Logo og mønster',
    layout: 'grid',
    fit: 'contain',
    images: [
    '/images/prosjekter/til-overs/tilovers-oransje.svg',
      '/images/prosjekter/til-overs/tilovers-gron.svg',
      '/images/prosjekter/til-overs/tilovers-bla.webp',
      '/images/prosjekter/til-overs/tilovers-svart.svg',
    ],
  },

  {
    title: 'Plakater',
    text: 'Plakatene er bruker hovedsakelig farger til å skape blikkfang, og mønsteret brukes som et lekent element i bakgrunnen. De er laget i tre fargekombinasjoner, som kan brukes hver for seg eller sammen.',
    layout: 'carousel',
    aspect: '4 / 3',
    fit: 'contain',
    images: [
      '/images/prosjekter/til-overs/plakat-bla-3.jpg',
      '/images/prosjekter/til-overs/plakat-orange-3.jpg',
      '/images/prosjekter/til-overs/plakat-gron-3.jpg',
      '/images/prosjekter/til-overs/plakat-bla.webp',
      '/images/prosjekter/til-overs/plakat-orange.webp',
      '/images/prosjekter/til-overs/plakat-gron.webp',
      '/images/prosjekter/til-overs/plakat-fargerik-2.webp',
      '/images/prosjekter/til-overs/plakat-bla-2.webp',
      '/images/prosjekter/til-overs/plakat-orange-2.webp',
      '/images/prosjekter/til-overs/plakat-gron-2.webp',
      // …legg til alle plakatene her
    ],
  },

  {
  title: 'Kart',
  text: 'Kartet viser hvor alt befinner seg på festivalområdet, og har en lekende stil som matcher resten av identiteten.',
  layout: 'grid',
  aspect: '3 / 4',
  images: [
    '/images/prosjekter/til-overs/plakat-kart.webp',
    '/images/prosjekter/til-overs/kart2.webp'
  ]
  },

  // Trykksaker
  {
    title: 'Poser',
    text: 'Til en festival som har fokus på miljø og bærekraft, er det viktig å bruke gjenbrukbare poser. Her er to forslag til poser som kan brukes til festivalen.',
    layout: 'grid',
    aspect: '2 / 4',
    images: [
      '/images/prosjekter/til-overs/veske3.webp',
      '/images/prosjekter/til-overs/pose.webp',
    ],
  },
  ],
},

  // ------------- Monster Munch ------------- //
  {
    slug: 'monster_munch',
    title: 'Monster Munch',
    category: 'Programmering og spilldesign',
    description:
      'Kommer snart..',
    intro:
      'Monster Munch er et spill som skal hjelpe studenter med å lære seg pensum. Spillet er designet for å gjøre læringen mer engasjerende og effektiv.',
    image: '/images/prosjekter/monster-munch/monster.gif',
    comingSoon: true,
  },
]
