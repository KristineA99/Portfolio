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

export type Project = {
  slug: string // brukes i lenken, f.eks. /prosjekter/kravlos (små bokstaver, ingen æøå eller mellomrom)
  title: string
  category: string // hva slags prosjekt det er
  description: string // kort tekst som vises på forsiden
  intro: string // lengre tekst som vises på prosjektsiden
  image?: string // forsidebilde, f.eks. '/images/prosjekter/kravlos/forside.jpg'
  images?: string[] // flere bilder som vises på prosjektsiden
  spin?: string[] // valgfritt: bilder som byttes når man beveger musa (f.eks. en flaske som snurrer)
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
  '/images/mario.png',
  '/images/strikk.jpg',
  '/images/bingo.jpg',
  '/images/tur.png',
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

export const projects: Project[] = [
  {
    slug: 'kravlos',
    title: 'Kravløs',
    category: 'Emballasjedesign og visuell identitet',
    description:
      'Emballasje og identitet for en hard seltzer med smakskombinasjoner fra hele verden – lav på kalorier, mild og forfriskende.',
    intro:
      'Kravløs er en hard seltzer med unike og spennende smakskombinasjoner som tar deg med på en smakfull reise verden rundt. Med lavt kaloriinnhold og en forfriskende, mild smak er Kravløs det perfekte valget for enhver anledning.',
    images: [
      '/images/prosjekter/kravlos/1-kopi.jpg'
    ],
        spin: Array.from(
      { length: 24 },
      (_, i) => `/images/prosjekter/kravlos/snurr/${String(i + 1).padStart(2, '0')}.jpg`,
    ),
  },
  {
    slug: 'ukjent',
    title: 'Ukjent',
    category: 'Konsept og visuell identitet',
    description:
      'En bar designet for å gjøre det lettere å møte nye mennesker, med sosiale arrangementer og et stempelsystem som viser hvilket bord du skal sitte ved.',
    intro:
      'I Norge kan det være utfordrende å møte nye mennesker på grunn av en tilbaketrukket kultur. Derfor er Ukjent designet som en bar med fokus på å gjøre det enklere å knytte nye kontakter. Gjennom arrangementer som fremmer sosialt samvær, og et system der gjestene får et stempel som viser hvilket bord de skal sitte ved, skaper Ukjent en inkluderende atmosfære som oppmuntrer folk til å besøke baren alene.',
    images: [],
  },
  {
    slug: 'rammer',
    title: 'Rammer',
    category: 'Redaksjonell design',
    description:
      'Et magasin om psykologi for barn og foreldre, der hver utgave tar for seg et nytt tema på en lettfattelig måte.',
    intro:
      'Rammer er et magasin som utforsker psykologiens verden med fokus på barn og foreldre. Hver utgave dykker ned i et nytt og viktig tema, presentert på en forståelig og lettfattelig måte. Magasinet gir foreldre verktøyene de trenger for å skape et trygt og omsorgsfullt hjem for sine barn.',
    images: [],
  },
  {
    slug: 'til-overs',
    title: 'Til Overs',
    category: 'Festival og visuell identitet',
    description:
      'En festival med mat, musikk og foredrag som setter fokus på matsvinn – all maten lages av «uperfekte» råvarer og rester.',
    intro:
      'Denne festivalen kombinerer mat, musikk og foredrag med et stort fokus på å redusere matsvinn. All maten som serveres, lages av «uperfekte» råvarer og rester som vanligvis ville blitt kastet. Gjester får også oppskrifter med seg, slik at de kan lage rettene hjemme og bli inspirert til å bruke mat mer bærekraftig.',
    images: [],
  },
  {
    slug: 'bakkar-og-berg',
    title: 'Bakkar & Berg',
    category: 'Nettside og interaksjonsdesign',
    description:
      'En nettside som skal engasjere unge i gårdsbruk, med innblikk i hverdagen til norske bønder og tips om hvordan man kan støtte landbruket.',
    intro:
      'Nettsiden Bakkar & Berg har som mål å engasjere flere unge i gårdsbruk. Den gir et innblikk i hverdagen til norske bønder og tilbyr nyttige tips, inspirasjon og råd om hvordan man kan støtte norsk landbruk.',
    images: [],
  },
]