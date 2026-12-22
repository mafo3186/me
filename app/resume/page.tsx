'use client'

import React, { useState } from 'react';
import { useLanguage } from '../language-context';

interface Experience {
  title: string;
  organization: string;
  period: string;
  description: string;
  current?: boolean;
}

interface Education {
  title: string;
  institution: string;
  period: string;
  description: string;
  thesis?: string;
  current?: boolean;
}

const experiencesDe: Experience[] = [
  {
    title: 'KI & Softwareentwicklung – Consultant',
    organization: 'ProcuVia AG',
    period: 'seit 05/2026',
    description:
      'Leite fachliche Anforderungen in technische Spezifikationen über und entwickle KI-gestützte interne und kundenspezifische Software. Pflege und erweitere Unternehmenswebsites, gestalte strukturierte KI-gestützte Entwicklungsworkflows und unterstütze Kolleg*innen beim Einsatz von KI. Automatisierte wiederkehrende Deployments in einer bestehenden AWS-/Terraform-Umgebung: 10 statt 180 Minuten.',
    current: true,
  },
  {
    title: 'Webentwicklung & E-Learning – Wissenschaftliche Mitarbeiterin',
    organization: 'Hochschule Düsseldorf',
    period: '2021 – 2025',
    description:
      'CoCre-HIT (2024–2025): Leitung des Programmierteams sowie Konzeption und Entwicklung einer digitalen Wissensplattform; hochschulübergreifende Koordination, Workshops und Anforderungsanalyse. EILD.nrw (2021–2023): offene E-Learning-Module zu Datenbanken konzipiert, entwickelt und evaluiert; Projektarbeit mit vier Hochschulen koordiniert und die Projektwebsite erstellt.',
  },
  {
    title: 'Fachtutorin für objektorientierte Programmierung (Java)',
    organization: 'Hochschule Düsseldorf',
    period: '2020 – 2021',
    description: 'Unterricht und fachliche Unterstützung für Programmieranfänger*innen.',
  },
  {
    title: 'Web, Marketing & Eventmanagement',
    organization: 'IIK Düsseldorf e.V.',
    period: '2007 – 2021',
    description:
      'Webrelaunch, Webdesign und Webredaktion (2017–2021), Relaunch-Projekt geplant und koordiniert (2018–2020); Marketing und Grafikdesign (2015–2021), kommissarische Abteilungsleitung (2018–2020); Projektleitung Eventmanagement (2007–2017) mit rund 250 Veranstaltungen pro Jahr und einem Team von fünf bis zehn Tutor*innen.',
  },
  {
    title: 'Tango Argentino – Dozentin',
    organization: 'Freiberuflich (u. a. im tanzhaus nrw)',
    period: 'seit 2007',
    description: 'Unterricht und Leitung von Tango Argentino Kursen.',
  },
];

const experiencesEn: Experience[] = [
  {
    title: 'AI & Software Development Consultant',
    organization: 'ProcuVia AG',
    period: 'since 05/2026',
    description:
      'Translate domain requirements into technical specifications and develop AI-powered internal and client-specific software. Maintain and extend company websites, shape structured AI-assisted development workflows, and support colleagues in using AI tools. Automated recurring deployments in an existing AWS/Terraform environment: 10 instead of 180 minutes.',
    current: true,
  },
  {
    title: 'Web Development & E-Learning Research Associate',
    organization: 'Düsseldorf University of Applied Sciences',
    period: '2021 to 2025',
    description:
      'CoCre-HIT (2024–2025): led the development team and co-designed and developed a digital knowledge platform; coordinated cross-university work, workshops, and requirements analysis. EILD.nrw (2021–2023): designed, developed, and evaluated open database e-learning modules; coordinated work across four universities and built the project website.',
  },
  {
    title: 'Academic Tutor – Object-Oriented Programming (Java)',
    organization: 'Düsseldorf University of Applied Sciences',
    period: '2020 to 2021',
    description: 'Taught and supported students new to programming.',
  },
  {
    title: 'Web, Marketing & Event Management',
    organization: 'IIK Düsseldorf e.V.',
    period: '2007 to 2021',
    description:
      'Website relaunch, design, and content management (2017–2021), including planning and coordination of the 2018–2020 relaunch; marketing and graphic design (2015–2021), acting department head (2018–2020); event management project lead (2007–2017), delivering around 250 events per year and leading a team of five to ten tutors.',
  },
  {
    title: 'Tango Argentino, Instructor',
    organization: 'Freelance (including at tanzhaus nrw)',
    period: 'since 2007',
    description: 'Teach complex movement patterns, non-verbal communication, and improvisation to diverse groups.',
  },
];

const educationsDe: Education[] = [
  {
    title: 'M.Sc. Medieninformatik (berufsbegleitend)',
    institution: 'Hochschule Düsseldorf',
    period: '2019 – 2026',
    description:
      'Abschluss Mai 2026 | Note 1,0 mit Auszeichnung | Schwerpunkte: Software Engineering und Data Science. 2019–2023: 90 ECTS im B.Sc.-Programm (Ø 1,3), anschließend Aufnahme ins M.Sc.-Programm (kein B.Sc.-Abschluss).',
    thesis: 'A Data-Driven Audio Processing Pipeline for Isolating Non-Verbal Vocalizations from In-the-Wild Recordings',
  },
  {
    title: 'M.A. Linguistik, Informationswissenschaft & Modernes Japan',
    institution: 'Heinrich-Heine-Universität Düsseldorf',
    period: '2001 – 2009',
    description:
      'Note 1,1 | Schwerpunkte: Computerlinguistik, Maschinelle Übersetzung und Wissensorganisation | Zusatzqualifikation Deutsch als Fremdsprache.',
  },
];

const educationsEn: Education[] = [
  {
    title: 'MSc Media Informatics (part-time)',
    institution: 'Düsseldorf University of Applied Sciences',
    period: '2019 to 2026',
    description:
      'Graduated May 2026 | Grade 1.0 with distinction | Focus: Software Engineering and Data Science. 2019–2023: completed 90 ECTS in the BSc programme (average 1.3), then admitted to the MSc programme (no BSc degree awarded).',
    thesis: 'A Data-Driven Audio Processing Pipeline for Isolating Non-Verbal Vocalizations from In-the-Wild Recordings',
  },
  {
    title: 'MA Linguistics, Information Science & Modern Japan',
    institution: 'Heinrich Heine University Düsseldorf',
    period: '2001 to 2009',
    description:
      'Grade 1.1 | Focus: Computational Linguistics, Machine Translation, and Knowledge Organization | Additional qualification in teaching German as a foreign language.',
  },
];

export default function Resume() {
  const [showMoreExp, setShowMoreExp] = useState(false);
  const { language } = useLanguage();
  const isGerman = language === 'de';

  const text = isGerman
    ? {
      currentDate: '14.11.2026',
      title: 'Lebenslauf',
      subtitle: 'KI & Softwareentwicklung – Consultant',
      updated: 'Stand',
      experience: 'Berufserfahrung',
      education: 'Bildungsweg',
      skills: 'Technische Kompetenzen',
      methods: 'Methoden',
      privateProjects: 'Private Projekte',
      languages: 'Sprachen',
      strengths: 'Persönliche Stärken',
      interests: 'Interessen',
      more: 'Mehr anzeigen',
      less: 'Weniger anzeigen',
      thesis: 'Masterarbeit',
      downloadPdf: 'PDF herunterladen (DE)',
      skillsList: [
        'Python', 'TypeScript', 'JavaScript', 'Java', 'React / Next.js', 'React Native', 'Node.js (Tooling)',
        'HTML5', 'CSS / Tailwind', 'SQL', 'Git', 'CI/CD', 'Claude Code', 'Codex', 'GitHub Copilot',
        'ChatGPT', 'Claude', 'Prompt Engineering', 'ML/DL', 'Audio Processing', 'ASR', 'VAD',
        'Source Separation', 'NLP', 'Adobe Suite',
      ],
      methodsList: [
        'Requirements Engineering', 'Scrum / Agile', 'Workshop-Moderation', 'Mediendidaktik',
        'Informationsarchitektur', 'UX/UI', 'Prototyping', 'KI-Enablement',
      ],
      privateProjectsList: [
        'Ehrenamtliche Pflege der Website des Hochschulchors (TYPO3)',
        'Websites für Freund*innen (React, TypeScript, JavaScript, HTML, CSS)',
      ],
      languagesList: [
        'Deutsch – Muttersprache', 'Englisch – C1 (GER)', 'Französisch – B2 (GER)',
        'Spanisch – A2 (GER)', 'Zusatzqualifikation Deutsch als Fremdsprache',
      ],
      strengthsList: ['Kommunikativ', 'Lösungsorientiert', 'Lernfähig'],
      interestsList: ['KI & sinnvolle Digitalisierung', 'Tango Argentino', 'Singen', 'Reisen'],
    }
    : {
      currentDate: '14 November 2026',
      title: 'Resume',
      subtitle: 'AI & Software Development Consultant',
      updated: 'Updated',
      experience: 'Professional Experience',
      education: 'Education',
      skills: 'Technical competencies',
      methods: 'Methods',
      privateProjects: 'Private projects',
      languages: 'Languages',
      strengths: 'Personal strengths',
      interests: 'Interests',
      more: 'Show more',
      less: 'Show less',
      thesis: 'Master’s thesis',
      downloadPdf: 'Download PDF (EN)',
      skillsList: [
        'Python', 'TypeScript', 'JavaScript', 'Java', 'React / Next.js', 'React Native', 'Node.js (tooling)',
        'HTML5', 'CSS / Tailwind', 'SQL', 'Git', 'CI/CD', 'Claude Code', 'Codex', 'GitHub Copilot',
        'ChatGPT', 'Claude', 'Prompt engineering', 'ML/DL', 'Audio processing', 'ASR', 'VAD',
        'Source separation', 'NLP', 'Adobe Suite',
      ],
      methodsList: [
        'Requirements engineering', 'Scrum / agile methods', 'Workshop facilitation',
        'Instructional design', 'Information architecture', 'UX/UI', 'Prototyping', 'AI enablement',
      ],
      privateProjectsList: [
        'Volunteer maintenance of the university choir website (TYPO3)',
        'Websites for friends (React, TypeScript, JavaScript, HTML, CSS)',
      ],
      languagesList: [
        'German – native', 'English – C1 (CEFR)', 'French – B2 (CEFR)', 'Spanish – A2 (CEFR)',
        'Additional qualification in teaching German as a foreign language',
      ],
      strengthsList: ['Strong communication skills', 'Solution-focused', 'Quick to learn'],
      interestsList: ['AI and purposeful digitalisation', 'Tango Argentino', 'Singing', 'Travel'],
    };

  const experiences = isGerman ? experiencesDe : experiencesEn;
  const educations = isGerman ? educationsDe : educationsEn;

  return (
    <section className="py-16 px-4 bg-gray-50 dark:bg-gray-900/30" id="cv">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">{text.title}</h2>
        <div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 flex flex-col gap-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm py-6">
          <div className="text-center px-6">
            <div className="leading-none font-semibold text-lg">Mareike&nbsp;Focken</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">{text.subtitle}</div>
            <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">{text.updated}: {text.currentDate}</div>
          </div>
          <div className="px-6 space-y-8">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{text.experience}</h3>
              <div className="space-y-4">
                {(showMoreExp ? experiences : experiences.slice(0, 4)).map((exp, idx) => (
                  <div
                    key={idx}
                    className={`border-l-2 pl-4 ${exp.current ? 'border-indigo-600 dark:border-indigo-400' : 'border-gray-300 dark:border-gray-600'}`}
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:gap-4">
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400 w-32 shrink-0 mb-1 md:mb-0">{exp.period}</p>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">{exp.title}</h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{exp.organization}</p>
                        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{exp.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {experiences.length > 4 && (
                <div className="mt-4 text-center">
                  <button
                    type="button"
                    aria-expanded={showMoreExp}
                    onClick={() => setShowMoreExp(!showMoreExp)}
                    className="inline-block px-4 py-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 border border-indigo-600 dark:border-indigo-400 rounded-md hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 transition-colors"
                  >
                    {showMoreExp ? text.less : text.more}
                  </button>
                </div>
              )}
            </div>
            <hr className="border-t border-gray-200 dark:border-gray-700" />
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{text.education}</h3>
              <div className="space-y-4">
                {educations.map((edu, idx) => (
                  <div
                    key={idx}
                    className={`border-l-2 pl-4 ${edu.current ? 'border-indigo-600 dark:border-indigo-400' : 'border-gray-300 dark:border-gray-600'}`}
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:gap-4">
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400 w-32 shrink-0 mb-1 md:mb-0">{edu.period}</p>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">{edu.title}</h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{edu.institution}</p>
                        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{edu.description}</p>
                        {edu.thesis && (
                          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 italic">{text.thesis}: {edu.thesis}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <hr className="border-t border-gray-200 dark:border-gray-700" />
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{text.skills}</h3>
              <div className="flex flex-wrap gap-3">
                {text.skillsList.map((skill) => (
                  <span
                    key={skill}
                    className="inline-block bg-indigo-100 dark:bg-indigo-800 text-indigo-700 dark:text-indigo-200 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <hr className="border-t border-gray-200 dark:border-gray-700" />
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{text.methods}</h3>
              <div className="flex flex-wrap gap-3">
                {text.methodsList.map((method) => (
                  <span
                    key={method}
                    className="inline-block bg-indigo-100 dark:bg-indigo-800 text-indigo-700 dark:text-indigo-200 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
            <hr className="border-t border-gray-200 dark:border-gray-700" />
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{text.privateProjects}</h3>
              <ul className="list-disc space-y-2 pl-5 text-sm text-gray-700 dark:text-gray-300">
                {text.privateProjectsList.map((project) => (
                  <li key={project}>{project}</li>
                ))}
              </ul>
            </div>
            <hr className="border-t border-gray-200 dark:border-gray-700" />
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{text.languages}</h3>
              <div className="flex flex-wrap gap-3">
                {text.languagesList.map((lang) => (
                  <span
                    key={lang}
                    className="inline-block bg-indigo-100 dark:bg-indigo-800 text-indigo-700 dark:text-indigo-200 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
            <hr className="border-t border-gray-200 dark:border-gray-700" />
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{text.strengths}</h3>
              <div className="flex flex-wrap gap-3">
                {text.strengthsList.map((strength) => (
                  <span
                    key={strength}
                    className="inline-block bg-indigo-100 dark:bg-indigo-800 text-indigo-700 dark:text-indigo-200 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {strength}
                  </span>
                ))}
              </div>
            </div>
            <hr className="border-t border-gray-200 dark:border-gray-700" />
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{text.interests}</h3>
              <div className="flex flex-wrap gap-3">
                {text.interestsList.map((interest) => (
                  <span
                    key={interest}
                    className="inline-block bg-indigo-100 dark:bg-indigo-800 text-indigo-700 dark:text-indigo-200 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="px-6">
            <a
              href={isGerman ? '/CV_mf.pdf' : '/CV_mf_en.pdf'}
              download
              className="inline-block px-4 py-2 mt-4 rounded-md text-sm font-medium text-indigo-600 dark:text-indigo-400 border border-indigo-600 dark:border-indigo-400 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 transition-colors"
            >
              {text.downloadPdf}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
