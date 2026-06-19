export const languages = {
  es: 'Español',
  en: 'English',
};

export const defaultLang = 'es';

export const ui = {
  es: {
    // Navbar
    'nav.inicio': 'Inicio',
    'nav.perfil': 'Perfil',
    'nav.trayectoria': 'Trayectoria',
    'nav.habilidades': 'Habilidades',
    'nav.competencias': 'Competencias',
    'nav.experiencia': 'Experiencia',
    'nav.formacion': 'Formación',
    'nav.educacion': 'Educación',
    'nav.certificaciones': 'Certificaciones',
    'nav.cursos': 'Cursos',
    'nav.reconocimientos': 'Reconocimientos',
    'nav.referencias': 'Referencias',
    'nav.contacto': 'Contacto',
    
    // Hero
    'hero.badge': 'Licencia Vigente',
    'hero.badge.desc': 'Nacional · 10 años',
    'hero.title.prefix': 'Especialista en',
    'hero.title.highlight': 'Seguridad y Salud',
    'hero.title.suffix': 'en el Trabajo',
    'hero.subtitle': 'Administrador SST con Licencia Nacional Vigente (Resolución 988 de 2024). Especializado en trabajo seguro en alturas, gestión de riesgos, investigación de accidentes y cumplimiento normativo. Comprometido con la cultura de prevención y el bienestar organizacional.',
    'hero.btn.perfil': 'Ver Perfil Completo',
    'hero.btn.licencias': 'Ver Licencias',
    'hero.btn.whatsapp': 'WhatsApp',
    'hero.metric.exp': 'Años de Experiencia',
    'hero.metric.sec': 'Sectores Atendidos',
    'hero.metric.cert': 'Cursos y Certificaciones',
    
    // Experiencia
    'exp.title': 'Experiencia',
    'exp.title.highlight': 'Laboral',
    'exp.subtitle': 'Trayectoria profesional en gestión de riesgos, coordinación de trabajo en alturas y auditoría en Sistemas de Gestión de Seguridad y Salud en el Trabajo.',
    
    // Educación
    'edu.title': 'Trayectoria',
    'edu.title.highlight': 'Académica',
    'edu.subtitle': 'Mi formación profesional es el cimiento de mi experiencia. Siempre en constante actualización.',
    
    // Cursos
    'cur.badge': 'Educación Continua',
    'cur.title': 'Cursos y',
    'cur.title.highlight': 'Diplomados',
    'cur.subtitle': 'Desliza horizontalmente para ver las diferentes áreas de conocimiento en las que me he especializado y actualizado.',
    
    // Referencias
    'ref.title': 'Referencias',
    'ref.title.highlight': 'Profesionales',
    'ref.subtitle': 'Personas de contacto que pueden dar testimonio sobre mi desempeño, profesionalismo y calidad humana.',
    'ref.laborales': 'Referencias Laborales',
    'ref.personales': 'Referencias Personales',
  },
  en: {
    // Navbar
    'nav.inicio': 'Home',
    'nav.perfil': 'Profile',
    'nav.trayectoria': 'Career',
    'nav.habilidades': 'Skills',
    'nav.competencias': 'Competencies',
    'nav.experiencia': 'Experience',
    'nav.formacion': 'Education',
    'nav.educacion': 'Academic',
    'nav.certificaciones': 'Certifications',
    'nav.cursos': 'Courses',
    'nav.reconocimientos': 'Awards',
    'nav.referencias': 'References',
    'nav.contacto': 'Contact',
    
    // Hero
    'hero.badge': 'Active License',
    'hero.badge.desc': 'National · 10 years',
    'hero.title.prefix': 'Specialist in',
    'hero.title.highlight': 'Occupational Health',
    'hero.title.suffix': 'and Safety',
    'hero.subtitle': 'OHS Administrator with Active National License (Resolution 988 of 2024). Specialized in safe work at heights, risk management, accident investigation, and regulatory compliance. Committed to prevention culture and organizational well-being.',
    'hero.btn.perfil': 'View Full Profile',
    'hero.btn.licencias': 'View Licenses',
    'hero.btn.whatsapp': 'WhatsApp',
    'hero.metric.exp': 'Years of Experience',
    'hero.metric.sec': 'Sectors Served',
    'hero.metric.cert': 'Courses & Certs',
    
    // Experiencia
    'exp.title': 'Work',
    'exp.title.highlight': 'Experience',
    'exp.subtitle': 'Professional background in risk management, coordination of work at heights, and auditing Occupational Health and Safety Management Systems.',
    
    // Educación
    'edu.title': 'Academic',
    'edu.title.highlight': 'Background',
    'edu.subtitle': 'My professional education is the foundation of my experience. Always in constant update.',
    
    // Cursos
    'cur.badge': 'Continuing Education',
    'cur.title': 'Courses and',
    'cur.title.highlight': 'Diplomas',
    'cur.subtitle': 'Swipe horizontally to see the different knowledge areas in which I have specialized and updated myself.',
    
    // Referencias
    'ref.title': 'Professional',
    'ref.title.highlight': 'References',
    'ref.subtitle': 'Contact persons who can testify about my performance, professionalism, and human quality.',
    'ref.laborales': 'Work References',
    'ref.personales': 'Personal References',
  },
} as const;

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof typeof ui[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  }
}
