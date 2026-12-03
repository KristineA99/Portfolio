// Her ligger alt INNHOLDET på siden. Vil du endre tekst, legge til
// et prosjekt eller en ferdighet, gjør du det her – ikke i komponentene.

export type Education = {
  period: string
  title: string
  school: string
  courses: string[]
}

export type SkillGroup = {
  title: string
  skills: string[]
}

export type Project = {
  title: string
  description: string
  image?: string // valgfritt: f.eks. '/images/kravlos.jpg' (legg bildet i public/images)
}

export const name = 'Kristine Aga'

export const bio =
  'En bonde i byn som har lært seg design fra westerdals og programering fra Oslomet. Jeg er nyutdannet og ser etter en jobb innen fullstack-utvikling (også åpen for frontend- og backend- utvikling)!'

// Bildene til bildeveggen i biografien (maks 7).
// Legg bildene i public/images og skriv stien her, f.eks. '/images/strikking.jpg'.
// Mangler et bilde, vises en grå boks i stedet.
export const bioImages: string[] = [
  '/images/fjell.jpg',
  '/images/høns.jpg',
  '/images/spill.jpg',
  '/images/epletre.JPG',
  '/images/bading.jpg',
  '/images/bingo.jpg',
  '/images/meg.jpg',
]

export const education: Education[] = [
  {
    period: '08.2024 – 06.2027',
    title: 'Informasjonsteknologi (Bachelor)',
    school: 'Oslo Metropolitan University, Oslo',
    courses: [
      'Databaser',
      'Operativsystemer',
      'Datanettverk og skytjenester',
      'Algoritmer og datastrukturer',
      'Programmering',
      'Webprogrammering',
      'Webapplikasjoner',
      'Datasikkerhet',
      'Introduksjon til kunstig intelligens',
    ],
  },
  {
    period: '08.2020 – 06.2023',
    title: 'Grafisk Design (Bachelor)',
    school: 'Westerdals, Oslo',
    courses: [
      'Visuell identitet',
      'Historiefortellende design',
      'Interaksjonsdesign',
      'Tjenestedesign',
      'Designkritikk',
      'Design for fremtiden',
      'Animasjon',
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
      'Kanban',
    ],
  },
]

export const projects: Project[] = [
  {
    title: 'Kravløs',
    description:
      'Emballasje og identitet for en hard seltzer med smakskombinasjoner fra hele verden – lav på kalorier, mild og forfriskende.',
  },
  {
    title: 'Ukjent',
    description:
      'En bar designet for å gjøre det lettere å møte nye mennesker, med sosiale arrangementer og et stempelsystem som viser hvilket bord du skal sitte ved.',
  },
  {
    title: 'Rammer',
    description:
      'Et magasin om psykologi for barn og foreldre, der hver utgave tar for seg et nytt tema på en lettfattelig måte.',
  },
  {
    title: 'Til Overs',
    description:
      'En festival med mat, musikk og foredrag som setter fokus på matsvinn – all maten lages av «uperfekte» råvarer og rester.',
  },
  {
    title: 'Bakkar & Berg',
    description:
      'En nettside som skal engasjere unge i gårdsbruk, med innblikk i hverdagen til norske bønder og tips om hvordan man kan støtte landbruket.',
  },
]