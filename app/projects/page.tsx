'use client'

import React, { useState } from 'react';
import { useLanguage } from '../language-context';

type LocalizedText = {
  de: string;
  en: string;
};

interface ProjectCard {
  title: LocalizedText;
  description: LocalizedText;
  technologies: string[];
  link?: string;
}

const professionalProjects: ProjectCard[] = [
  {
    title: {
      de: 'KI-gestützte Dokumentenverarbeitung für Kundenprojekte',
      en: 'AI-assisted document processing for client projects',
    },
    description: {
      de: 'Ich übersetze Anforderungen aus Kundengesprächen in Spezifikationen und entwickle eine bestehende Anwendung weiter: unter anderem durch klarere Abläufe und Rückmeldungen, zusätzliche CRUD-Funktionen, präzisere Extraktionsprompts sowie Verbesserungen an Datenmodell und ERP-Schnittstelle. Backend und technische Grundarchitektur bestanden bereits; Nutzung im regulären Kundenbetrieb ist nicht bestätigt.',
      en: 'I translate client requirements into specifications and extend an existing application: improving workflows and feedback, adding CRUD functionality, refining extraction prompts, and improving the data model and ERP integration. The backend and technical foundation already existed; regular client use has not been confirmed.',
    },
    technologies: ['Python', 'FastAPI', 'REST / OpenAPI', 'React', 'Material UI', 'Mistral', 'SQL', 'Alembic'],
  },
  {
    title: {
      de: 'Lokales Werkzeug zur Rechnungsverarbeitung',
      en: 'Local invoice-processing tool',
    },
    description: {
      de: 'Für interne Beratungsarbeit konzipierte und entwickelte ich ein lokal ausführbares Python-Werkzeug, das Rechnungspositionen extrahiert und nach Excel exportiert. Zwischenergebnisse lassen sich wiederverwenden; Prüfspalten und Fehlerauswertung unterstützen die gezielte Kontrolle. Das Werkzeug wird intern genutzt.',
      en: 'For internal consulting work, I designed and developed a locally run Python tool that extracts invoice line items and exports them to Excel. Intermediate results can be reused, while review columns and error analysis support targeted checks. The tool is used internally.',
    },
    technologies: ['Python', 'Mistral OCR', 'Mistral LLM', 'Prompt Engineering', 'Excel export', 'Data quality'],
  },
  {
    title: {
      de: 'Automatisierung wiederkehrender AWS-Deployments',
      en: 'Automating recurring AWS deployments',
    },
    description: {
      de: 'In einer bestehenden AWS-/Terraform-Umgebung analysierte ich wiederkehrende Deployment-Schritte und entwickelte mit Claude Code ein Skript mit nachvollziehbarem Logging. Laut aktuellem Lebenslauf sank die Ausführungszeit von etwa 180 auf 10 Minuten; die bestehende Infrastruktur wurde dabei nicht von mir aufgebaut.',
      en: 'Within an existing AWS/Terraform environment, I analysed recurring deployment steps and used Claude Code to develop a script with actionable logging. The current CV reports a reduction in execution time from about 180 to 10 minutes; I did not build the underlying infrastructure.',
    },
    technologies: ['AWS', 'Terraform', 'Scripting', 'Logging', 'Claude Code'],
  },
  {
    title: {
      de: 'Zweisprachige Lieferantenplattform',
      en: 'Bilingual supplier platform',
    },
    description: {
      de: 'Auf Basis eines extern entwickelten technischen Grundsystems gestaltete und implementierte ich das zweisprachige Frontend, entwickelte Inhalte aus Gesprächen im Team und prüfte Übersetzungen sowie Code auf Verständlichkeit und Wartbarkeit. Ein öffentlicher Projektlink ist nicht bestätigt.',
      en: 'Building on a technical foundation developed externally, I designed and implemented the bilingual frontend, developed content from team interviews, and reviewed translations and code for clarity and maintainability. No public project link has been confirmed.',
    },
    technologies: ['React', 'Next.js', 'TypeScript', 'Payload CMS', 'German / English'],
  },
  {
    title: {
      de: 'CoCre-HIT-Kompendium',
      en: 'CoCre-HIT Compendium',
    },
    description: {
      de: 'Für eine digitale Wissensplattform zu partizipativer Technikentwicklung im Gesundheitsbereich leitete ich das Programmierteam, moderierte Workshops und verantwortete Anforderungen, Informationsarchitektur und eigene Frontend-Beiträge. Die bewusst schlanke, JSON-basierte Lösung entstand im Team; MVP und Übergabe wurden begleitet.',
      en: 'For a digital knowledge platform on participatory technology development in healthcare, I led the development team, facilitated workshops, and took responsibility for requirements, information architecture, and my own frontend contributions. The intentionally lightweight, JSON-based solution was built collaboratively; I also supported the MVP release and handover.',
    },
    technologies: ['React', 'Next.js', 'TypeScript', 'JSON Schema', 'GitLab CI/CD', 'Requirements engineering'],
    link: 'https://cocre-hit-kompendium.wineme.wiwi.uni-siegen.de/',
  },
  {
    title: {
      de: 'EILD.nrw – Lernmodule zu Datenbanken',
      en: 'EILD.nrw – Database learning modules',
    },
    description: {
      de: 'In einem Forschungsprojekt mit vier Hochschulen konzipierte, entwickelte und evaluierte ich offene digitale Lernmodule zu Datenbankkonzepten und SQL. Außerdem wertete ich studentisches Feedback aus, koordinierte die hochschulübergreifende Projektarbeit und erstellte die Projektwebsite.',
      en: 'As part of a four-university research project, I designed, developed, and evaluated open digital learning modules on database concepts and SQL. I also reviewed student feedback, coordinated cross-university work, and built the project website.',
    },
    technologies: ['Moodle', 'H5P', 'SQL', 'JavaScript', 'Open Educational Resources'],
    link: 'https://eild.nrw',
  },
  {
    title: {
      de: 'Website-Relaunch am IIK Düsseldorf',
      en: 'IIK Düsseldorf website relaunch',
    },
    description: {
      de: 'Ich plante und koordinierte den Relaunch der Instituts-Websites, arbeitete an Nutzererfahrung und Prototypen mit und übernahm die inhaltliche und technische Pflege. Die CMS- und Shop-Systeme waren Teil des Projektkontexts; eine vollständige Eigenentwicklung behaupte ich nicht.',
      en: 'I planned and coordinated the institute website relaunch, contributed to user experience and prototyping, and maintained website content and technology. The CMS and shop systems were part of the project context; I did not develop them from scratch.',
    },
    technologies: ['TYPO3', 'Magento', 'HTML', 'CSS', 'UX/UI', 'Prototyping'],
    link: 'https://iik-deutschland.de',
  },
];

const studentProjects: ProjectCard[] = [
  {
    title: {
      de: 'Masterarbeit: NVV Isolation Pipeline',
      en: 'Master’s thesis: NVV Isolation Pipeline',
    },
    description: {
      de: 'Als Beitrag zum VOCAL-Forschungsprojekt entwickelte und evaluierte ich eine Pipeline, die Kandidatensegmente menschlicher nonverbaler Lautäußerungen aus natürlichen, unannotierten Audioaufnahmen herausfiltert. Sie unterstützt die anschließende menschliche Prüfung; sie klassifiziert die Laute nicht abschließend automatisch.',
      en: 'As a contribution to the VOCAL research project, I developed and evaluated a pipeline that isolates candidate segments of human non-verbal vocalisations from natural, unlabelled audio recordings. It supports subsequent human review; it does not provide definitive automatic classification.',
    },
    technologies: ['Python', 'Audio processing', 'Source separation', 'VAD', 'ASR', 'NLP'],
    link: 'https://github.com/mafo3186/nvv-isolation-pipeline',
  },
  {
    title: {
      de: 'MyHSD WebApp',
      en: 'MyHSD WebApp',
    },
    description: {
      de: 'In zwei Masterprojekten arbeitete ich zunächst mit Lean-Methoden an der Validierung von Produktideen und anschließend im Scrum-Team als Product Ownerin und Entwicklerin. Zu meinen Beiträgen gehörten Frontend-Features, Refactoring, Dokumentation und Code Reviews; die bestehende App und Infrastruktur wurden weiterentwickelt.',
      en: 'Across two master’s projects, I first used Lean methods to validate product ideas and then contributed as both Product Owner and developer in a Scrum team. My work included frontend features, refactoring, documentation, and code reviews; the existing app and infrastructure were extended.',
    },
    technologies: ['React', 'TypeScript', 'Lean', 'Scrum', 'Refactoring', 'Code review'],
  },
  {
    title: {
      de: 'StudentTimer',
      en: 'StudentTimer',
    },
    description: {
      de: 'In einem studentischen Teamprojekt entwickelte ich Teile des mobilen Frontends, insbesondere Registrierung, Profilverwaltung und Onboarding. Ich ergänzte Validierungs- und Rückmeldungsabläufe und band vorhandene Backend-Schnittstellen an; das Java-Backend wurde von anderen Teammitgliedern entwickelt.',
      en: 'In a student team project, I developed parts of the mobile frontend, particularly registration, profile management, and onboarding. I added validation and feedback flows and connected existing backend endpoints; other team members developed the Java backend.',
    },
    technologies: ['React Native', 'Expo', 'TypeScript', 'REST APIs', 'Accessibility'],
    link: 'https://github.com/mafo3186/StudentTimer',
  },
  {
    title: {
      de: 'Venezia Website',
      en: 'Venezia Website',
    },
    description: {
      de: 'Für ein studentisches Teamprojekt zur Biennale 2024 entwickelte ich den statischen Website-Teil und arbeitete an Seitenstruktur, Gestaltung und experimenteller Navigation mit. Die interaktive 3D-Welt wurde von anderen Teammitgliedern umgesetzt.',
      en: 'For a student team project about the 2024 Biennale, I developed the static website section and contributed to its structure, design, and experimental navigation. Other team members created the interactive 3D world.',
    },
    technologies: ['React', 'Next.js', 'TypeScript', 'HTML', 'CSS'],
    link: 'https://venezia-website.vercel.app/',
  },
  {
    title: {
      de: 'Wir sollten viel mehr reisen',
      en: 'We Should Travel Much More',
    },
    description: {
      de: 'In diesem interaktiven Flowchart-Projekt entwickelte ich Konzept, Inhalte, visuelle Gestaltung und eigene Tonspur. Für die Interaktion passte ich ein bestehendes Open-Source-Template an und würdigte dessen Urheber*innen.',
      en: 'For this interactive flowchart project, I developed the concept, content, visual design, and original audio narration. I adapted an existing open-source template for the interaction and credited its creators.',
    },
    technologies: ['HTML', 'CSS', 'SVG', 'Audacity', 'GitHub Pages'],
    link: 'https://mafo3186.github.io/wir-sollten-viel-mehr-reisen/',
  },
];

const personalProjects: ProjectCard[] = [
  {
    title: {
      de: 'Portfolio-Website',
      en: 'Portfolio website',
    },
    description: {
      de: 'Meine eigene zweisprachige Portfolio-Website: von der Konzeption und Struktur bis zu responsivem Layout, Sprachumschaltung und statischem Export.',
      en: 'My own bilingual portfolio website: from concept and structure to responsive layout, language switching, and static export.',
    },
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Static export'],
  },
  {
    title: {
      de: 'Websites für Freund*innen',
      en: 'Websites for friends',
    },
    description: {
      de: 'Für private Webprojekte kläre ich Anforderungen direkt mit den Auftraggeber*innen und entwickle passende Websites. Die konkreten Technologien unterscheiden sich je nach Projekt.',
      en: 'For private web projects, I discuss requirements directly with the people commissioning the work and build websites to suit. The specific technologies vary by project.',
    },
    technologies: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: {
      de: 'Website-Pflege für den Hochschulchor',
      en: 'University choir website maintenance',
    },
    description: {
      de: 'Ehrenamtliche inhaltliche und technische Pflege der bestehenden Hochschulchor-Website.',
      en: 'Volunteer content and technical maintenance of the existing university choir website.',
    },
    technologies: ['TYPO3'],
  },
];

export default function Projects() {
  const [showMoreProfessional, setShowMoreProfessional] = useState(false);
  const [showMoreStudents, setShowMoreStudents] = useState(false);
  const [showMorePersonal, setShowMorePersonal] = useState(false);
  const { language } = useLanguage();

  const isGerman = language === 'de';
  const text = isGerman
    ? {
      title: 'Projekte & Erfahrungen',
      professionalTitle: 'Berufliche Projekte',
      studentTitle: 'Studium & studentische Projekte',
      personalTitle: 'Eigene & ehrenamtliche Projekte',
      projectCta: 'Zum Projekt',
      more: 'Mehr Projekte anzeigen',
      less: 'Weniger Projekte anzeigen',
    }
    : {
      title: 'Projects & Experience',
      professionalTitle: 'Professional projects',
      studentTitle: 'Study & student projects',
      personalTitle: 'Personal & volunteer projects',
      projectCta: 'View project',
      more: 'Show more projects',
      less: 'Show fewer projects',
    };

  const renderProjectCard = (project: ProjectCard) => (
    <div
      key={project.title.en}
      className="flex flex-col overflow-hidden rounded-lg border border-gray-200 shadow-sm transition-shadow hover:shadow-md dark:border-gray-700"
    >
      <div className="flex-1 p-6">
        <h4 className="mb-2 text-xl font-semibold text-indigo-700 dark:text-indigo-300">
          {project.title[language]}
        </h4>
        <p className="mb-4 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
          {project.description[language]}
        </p>
        <div className="mb-2 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="inline-block rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-800 dark:text-indigo-200"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
      {project.link && (
        <div className="bg-gray-50 p-4 text-right dark:bg-gray-800">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-md border border-indigo-600 px-4 py-2 text-sm font-medium text-indigo-600 transition-colors hover:bg-indigo-600 hover:text-white dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-500"
          >
            {text.projectCta}
          </a>
        </div>
      )}
    </div>
  );

  const renderSection = (
    id: string,
    title: string,
    projects: ProjectCard[],
    showMore: boolean,
    setShowMore: (showMore: boolean) => void,
  ) => (
    <section className="mb-16 last:mb-0" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`} className="mb-8 text-center text-2xl font-bold text-gray-900 dark:text-white">
        {title}
      </h3>
      <div id={id} className="mb-8 grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {(showMore ? projects : projects.slice(0, 3)).map(renderProjectCard)}
      </div>
      {projects.length > 3 && (
        <div className="text-center">
          <button
            type="button"
            aria-expanded={showMore}
            aria-controls={id}
            onClick={() => setShowMore(!showMore)}
            className="inline-block rounded-md border border-indigo-600 px-4 py-2 text-sm font-medium text-indigo-600 transition-colors hover:bg-indigo-600 hover:text-white dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-500"
          >
            {showMore ? text.less : text.more}
          </button>
        </div>
      )}
    </section>
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <h2 className="mb-12 text-center text-3xl font-bold text-gray-900 dark:text-white">{text.title}</h2>
      {renderSection('professional-projects', text.professionalTitle, professionalProjects, showMoreProfessional, setShowMoreProfessional)}
      {renderSection('student-projects', text.studentTitle, studentProjects, showMoreStudents, setShowMoreStudents)}
      {renderSection('personal-projects', text.personalTitle, personalProjects, showMorePersonal, setShowMorePersonal)}
    </section>
  );
}
