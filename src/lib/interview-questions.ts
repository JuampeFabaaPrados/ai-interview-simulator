import { InterviewSetup } from "../types/interview";

function getIntroByLanguage(language: "es" | "en") {
  if (language === "en") {
    return "Hi, thanks for being here today. Let's start the interview.";
  }

  return "Hola, gracias por estar aquí hoy. Vamos a comenzar la entrevista.";
}

function getClosingByLanguage(language: "es" | "en") {
  if (language === "en") {
    return "Final question: is there anything else you would like to add before we finish?";
  }

  return "Última pregunta: ¿hay algo más que te gustaría añadir antes de terminar?";
}

export function generateMockInterviewQuestions(setup: InterviewSetup): string[] {
  const { jobTitle, level, companyType, language } = setup;

  if (language === "en") {
    return [
      `${getIntroByLanguage(language)} Can you briefly introduce yourself and explain why you are interested in the ${jobTitle} role?`,
      `What experience do you have that makes you a good fit for a ${level} ${jobTitle} position?`,
      `How would you approach your work differently in a ${companyType} environment?`,
      `Tell me about a challenge you faced in a previous project and how you handled it.`,
      `What do you consider your strongest skill for this role, and why?`,
      `Describe a situation where you had to collaborate with others to achieve a result.`,
      `What areas are you currently trying to improve professionally?`,
      getClosingByLanguage(language),
    ];
  }

  return [
    `${getIntroByLanguage(language)} ¿Podrías presentarte brevemente y contarme por qué te interesa el puesto de ${jobTitle}?`,
    `¿Qué experiencia tienes que te hace encajar en una posición ${level} de ${jobTitle}?`,
    `¿Cómo adaptarías tu forma de trabajar a una empresa tipo ${companyType}?`,
    `Cuéntame sobre un reto que hayas tenido en un proyecto anterior y cómo lo resolviste.`,
    `¿Cuál consideras que es tu habilidad más fuerte para este puesto y por qué?`,
    `Descríbeme una situación en la que tuviste que colaborar con otras personas para lograr un resultado.`,
    `¿Qué áreas estás intentando mejorar actualmente a nivel profesional?`,
    getClosingByLanguage(language),
  ];
}