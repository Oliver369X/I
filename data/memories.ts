import { MemoryNode, GraphData } from "@/lib/types";

export const memories: MemoryNode[] = [
  {
    id: "diego",
    label: "Diego Oliver",
    type: "meta",
    short: "Entrando a mi mente...",
    sections: {
      story: "AI Engineer apasionado por construir sistemas que importan. Mi viaje comenzó con la curiosidad de entender cómo las máquinas pueden aprender y evolucionó hacia crear soluciones que impactan vidas reales.",
      tech: "Python • TypeScript • Machine Learning • Systems Architecture",
      learnings: [
        "La tecnología sin propósito es solo ruido",
        "Los mejores sistemas son los que desaparecen",
        "Cada fracaso es un dato más para el modelo"
      ]
    }
  },
  {
    id: "aura",
    label: "AURA",
    type: "project",
    short: "Cuando el humo se volvió datos.",
    sections: {
      story: "AURA nació de la urgencia de los incendios forestales. Un sistema de inteligencia para detectar y predecir la propagación del fuego usando datos satelitales en tiempo real.\n\nEl proyecto comenzó como un hackathon y evolucionó hacia una plataforma que puede salvar vidas.",
      tech: "Python • FastAPI • Satellite Imagery • ML Prediction Models • Real-time Processing",
      learnings: [
        "Los datos satelitales tienen más ruido del que esperas",
        "La latencia es crítica cuando hay vidas en juego",
        "Simplificar la interfaz para bomberos fue más difícil que el modelo"
      ]
    }
  },
  {
    id: "yais",
    label: "YAIS",
    type: "project",
    short: "IA segura para las próximas generaciones.",
    sections: {
      story: "Youth AI Safety es mi contribución a que la próxima generación entienda y moldee la IA de forma responsable. Educación, comunidad y acción.\n\nCreemos que los jóvenes no solo deben usar IA, sino entenderla y guiarla.",
      tech: "Community Building • Educational Content • Research Synthesis • Policy Engagement",
      learnings: [
        "Los jóvenes entienden los riesgos de IA mejor que muchos adultos",
        "La educación escala mejor que las regulaciones",
        "Construir comunidad es construir el futuro"
      ]
    }
  },
  {
    id: "bms",
    label: "BMS Agents",
    type: "project",
    short: "Edificios que piensan por sí mismos.",
    sections: {
      story: "Building Management System con agentes inteligentes. Cada edificio tiene miles de decisiones por segundo: temperatura, iluminación, energía. Los agentes aprenden a optimizar.\n\nEl objetivo: edificios que se adaptan a sus habitantes, no al revés.",
      tech: "Multi-Agent Systems • IoT Integration • Energy Optimization • Reinforcement Learning",
      learnings: [
        "Los edificios tienen personalidad en sus datos",
        "El confort humano es subjetivo pero predecible",
        "La eficiencia energética y el confort pueden coexistir"
      ]
    }
  },
  {
    id: "fracasos",
    label: "Fracasos",
    type: "learning",
    short: "Lo que no funcionó enseña más.",
    sections: {
      story: "No todo lo que construí sobrevivió. Proyectos abandonados, demos que fallaron, ideas que el mundo no estaba listo para recibir.\n\nCada fracaso dejó cicatrices y lecciones. Los guardo aquí no como trofeos, sino como recordatorios.",
      tech: "Humildad • Iteración • Resiliencia • Post-mortems",
      learnings: [
        "Un MVP que nadie quiere sigue siendo inútil",
        "La tecnología perfecta con mal timing es un fracaso",
        "Fallar rápido es un privilegio que hay que aprovechar"
      ]
    }
  },
  {
    id: "research",
    label: "Research",
    type: "learning",
    short: "Donde las preguntas importan más que las respuestas.",
    sections: {
      story: "Mi investigación se centra en la intersección de sistemas multiagente, interpretabilidad y aplicaciones de impacto social.\n\nNo busco publicar por publicar. Busco entender para construir mejor.",
      tech: "Interpretability • Multi-Agent Systems • AI Safety • Applied ML",
      learnings: [
        "Leer papers es fácil, entenderlos es otra cosa",
        "La investigación sin aplicación es filosofía costosa",
        "Las mejores preguntas vienen de problemas reales"
      ]
    }
  },
  {
    id: "talks",
    label: "Charlas",
    type: "talk",
    short: "Ideas que merecen ser compartidas.",
    sections: {
      story: "Compartir conocimiento es multiplicarlo. He dado charlas sobre IA, impacto social, y el futuro que queremos construir.\n\nCada presentación es una oportunidad de plantar semillas en otras mentes.",
      tech: "Public Speaking • Technical Communication • Community Events • Workshops",
      learnings: [
        "Una buena historia vale más que mil slides",
        "El público técnico también necesita contexto humano",
        "Las preguntas del público son el verdadero feedback"
      ]
    }
  },
  {
    id: "timeline",
    label: "Timeline",
    type: "meta",
    short: "El camino que me trajo aquí.",
    sections: {
      story: "Desde mis primeros scripts hasta sistemas en producción. Un viaje de curiosidad, obsesión y propósito.\n\n2020: Primeros pasos en ML\n2021: AURA comienza\n2022: Comunidades de AI Safety\n2023: Sistemas en producción\n2024: Conectando todo",
      tech: "Continuous Learning • Iteration • Growth",
      learnings: [
        "El camino nunca es lineal",
        "Cada etapa prepara para la siguiente",
        "El mejor momento para empezar fue ayer, el segundo mejor es hoy"
      ]
    }
  },
  {
    id: "impact",
    label: "AI for Impact",
    type: "meta",
    short: "Tecnología con propósito.",
    sections: {
      story: "Mi filosofía: la IA más poderosa es la que resuelve problemas reales para personas reales. No persigo la complejidad por la complejidad.\n\nCada línea de código debe justificar su existencia con impacto.",
      tech: "Social Impact • Responsible AI • Human-Centered Design • Sustainability",
      learnings: [
        "El impacto se mide en vidas tocadas, no en métricas",
        "La tecnología accesible es tecnología útil",
        "El mejor código es el que alguien más puede mantener"
      ]
    }
  },
  {
    id: "next",
    label: "Next Chapter",
    type: "meta",
    short: "Lo que viene después...",
    sections: {
      story: "El futuro no está escrito, pero tengo direcciones claras: sistemas más inteligentes, impacto más profundo, comunidades más fuertes.\n\n¿Quieres ser parte del próximo capítulo?",
      tech: "Collaboration • Innovation • Vision • Open to Opportunities",
      learnings: [
        "El futuro se construye, no se espera",
        "Las mejores oportunidades vienen de conexiones inesperadas",
        "Siempre hay espacio para crecer"
      ]
    }
  }
];

export const graphData: GraphData = {
  nodes: [
    { id: "diego", label: "Diego Oliver", type: "meta", short: "Entrando a mi mente...", val: 20 },
    { id: "aura", label: "AURA", type: "project", short: "Cuando el humo se volvió datos.", val: 10 },
    { id: "yais", label: "YAIS", type: "project", short: "IA segura para las próximas generaciones.", val: 10 },
    { id: "bms", label: "BMS", type: "project", short: "Edificios que piensan por sí mismos.", val: 10 },
    { id: "fracasos", label: "Fracasos", type: "learning", short: "Lo que no funcionó enseña más.", val: 8 },
    { id: "research", label: "Research", type: "learning", short: "Donde las preguntas importan más.", val: 8 },
    { id: "talks", label: "Charlas", type: "talk", short: "Ideas que merecen ser compartidas.", val: 8 },
    { id: "timeline", label: "Timeline", type: "meta", short: "El camino que me trajo aquí.", val: 8 },
    { id: "impact", label: "AI for Impact", type: "meta", short: "Tecnología con propósito.", val: 9 },
    { id: "next", label: "Next Chapter", type: "meta", short: "Lo que viene después...", val: 9 },
  ],
  links: [
    { source: "diego", target: "aura" },
    { source: "diego", target: "yais" },
    { source: "diego", target: "bms" },
    { source: "diego", target: "fracasos" },
    { source: "diego", target: "research" },
    { source: "diego", target: "talks" },
    { source: "diego", target: "timeline" },
    { source: "diego", target: "impact" },
    { source: "diego", target: "next" },
    // Conexiones secundarias para crear red neuronal
    { source: "aura", target: "research" },
    { source: "yais", target: "impact" },
    { source: "bms", target: "research" },
    { source: "fracasos", target: "timeline" },
    { source: "talks", target: "yais" },
    { source: "impact", target: "next" },
  ]
};

export function getMemoryById(id: string): MemoryNode | undefined {
  return memories.find(m => m.id === id);
}
