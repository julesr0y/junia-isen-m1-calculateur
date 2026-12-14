// Données extraites de la présentation de rentrée JUNIA - ISEN Cycle Ingénieur 4e année (M1) 2026-2027

const EVALUATION_LABELS = {
  ei: "Épreuve Interm.",
  ef: "Épreuve Finale",
  cc1: "CC1",
  cc2: "CC2",
  tp1: "TP1",
  rap: "Rapport",
  sout: "Soutenance",
  proj: "Projet",
  note: "Note"
};

const COMMON_S7 = [
  {
    id: "ue6",
    code: "UE 6",
    name: "Projet Recherche et Développement S7",
    ects: 6,
    hours: 175,
    modules: [
      {
        id: "prd_s7",
        name: "Projet Recherche et Développement S7",
        hours: 175,
        weight: 1,
        evals: { rap: 100 }
      }
    ]
  },
  {
    id: "ue7",
    code: "UE 7",
    name: "Organisation et Management des Entreprises S7",
    ects: 5,
    hours: 47,
    modules: [
      {
        id: "compta",
        name: "Comptabilité analytique et contrôle de gestion",
        hours: 16,
        weight: 0.3,
        evals: { ef: 100 }
      },
      {
        id: "mgt_innov",
        name: "Management de l'innovation",
        hours: 17,
        weight: 0.3,
        evals: { ef: 65, tp1: 35 }
      },
      {
        id: "enjeux_humains",
        name: "Enjeux humains du management",
        hours: 9,
        weight: 0.2,
        evals: { sout: 100 }
      },
      {
        id: "ppp_s7",
        name: "Projet professionnel et Personnel S7",
        hours: 5,
        weight: 0.2,
        evals: { rap: 100 }
      }
    ]
  },
  {
    id: "ue8",
    code: "UE 8",
    name: "Humanités et langues S7",
    ects: 2,
    hours: 32,
    modules: [
      {
        id: "geopolitique",
        name: "Géopolitique du monde actuel",
        hours: 16,
        weight: 0.5,
        evals: { cc1: 100 }
      },
      {
        id: "anglais_s7",
        name: "Anglais",
        hours: 16,
        weight: 0.5,
        evals: { cc1: 100 }
      },
      {
        id: "option_s7",
        name: "Option (Music & Tech, Théâtre, Sport, LV2…)",
        hours: 0,
        weight: 0.15,
        isOptional: true,
        evals: { cc1: 100 }
      }
    ]
  },
  {
    id: "ue9",
    code: "UE 9",
    name: "VES (Valorisation de l'Engagement Sociétal)",
    ects: 2,
    hours: 50,
    modules: [
      {
        id: "ves",
        name: "Valorisation de l'engagement sociétal",
        hours: 50,
        weight: 1,
        evals: { proj: 100 }
      }
    ]
  }
];

const COMMON_S8 = [
  {
    id: "ue10",
    code: "UE 10",
    name: "Projet Recherche et Développement S8",
    ects: 5,
    hours: 210,
    modules: [
      {
        id: "prd_s8",
        name: "Projet Recherche et Développement S8",
        hours: 210,
        weight: 1,
        evals: { sout: 30, proj: 70 }
      }
    ]
  },
  {
    id: "ue11",
    code: "UE 11",
    name: "Organisation et Management des Entreprises S8",
    ects: 2,
    hours: 17,
    modules: [
      {
        id: "gestion_projet",
        name: "Gestion de projet",
        hours: 12,
        weight: 0.7,
        evals: { ef: 50, rap: 50 }
      },
      {
        id: "ppp_s8",
        name: "Projet professionnel et Personnel S8",
        hours: 5,
        weight: 0.3,
        evals: { sout: 100 }
      }
    ]
  },
  {
    id: "ue12",
    code: "UE 12",
    name: "Humanités et langues S8",
    ects: 2,
    hours: 32,
    modules: [
      {
        id: "ethique_mgt",
        name: "Éthique managériale",
        hours: 16,
        weight: 0.5,
        evals: { cc1: 100 }
      },
      {
        id: "anglais_s8",
        name: "Anglais",
        hours: 16,
        weight: 0.5,
        evals: { cc1: 100 }
      },
      {
        id: "option_s8",
        name: "Option (Music & Tech, Théâtre, Sport, LV2…)",
        hours: 0,
        weight: 0.15,
        isOptional: true,
        evals: { cc1: 100 }
      }
    ]
  },
  {
    id: "ue13",
    code: "UE 13",
    name: "Stage de professionnalisation",
    ects: 6,
    hours: 0,
    isPassFail: true,
    noteText: "Validation par compétences (sans attribution de grade) — 12 à 16 semaines.",
    modules: [
      {
        id: "stage_m1",
        name: "Stage de professionnalisation",
        hours: 0,
        weight: 1,
        isPassFail: true,
        evals: {}
      }
    ]
  }
];

const OUVERTURE_S7 = [
  {
    id: "ue5_s7_blockchain",
    code: "UE 5",
    name: "Ouverture S7 au choix",
    ects: 3,
    hours: 28,
    modules: [{ id: "blockchain", name: "Blockchains & Applications", hours: 28, weight: 1, evals: { ef: 20, cc1: 60, proj: 20 } }]
  },
  {
    id: "ue5_s7_quantum",
    code: "UE 5",
    name: "Ouverture S7 au choix",
    ects: 3,
    hours: 28,
    modules: [{ id: "comm_quantique", name: "Quantum Communication", hours: 28, weight: 1, evals: { ef: 100 } }]
  },
  {
    id: "ue5_s7_analyse_r",
    code: "UE 5",
    name: "Ouverture S7 au choix",
    ects: 3,
    hours: 28,
    modules: [{ id: "analyse_r", name: "Analyse des données avec R", hours: 28, weight: 1, evals: { ef: 50, cc1: 50 } }]
  },
  {
    id: "ue5_s7_miniaturisation_bio",
    code: "UE 5",
    name: "Ouverture S7 au choix",
    ects: 3,
    hours: 28,
    modules: [{ id: "miniaturisation_bio", name: "Miniaturisation des techniques biologiques", hours: 28, weight: 1, evals: { ef: 50, cc1: 25, tp1: 25 } }]
  },
  {
    id: "ue5_s7_outils_iaff",
    code: "UE 5",
    name: "Ouverture S7 au choix",
    ects: 3,
    hours: 28,
    modules: [{ id: "outils_iaff", name: "Outils de l'ingénierie d'affaires : Technique de Vente / Intelligence économique", hours: 28, weight: 1, evals: { cc1: 50, cc2: 50 } }]
  },
  {
    id: "ue5_s7_apprenti_manager",
    code: "UE 5",
    name: "Ouverture S7 au choix",
    ects: 3,
    hours: 18,
    modules: [{ id: "apprenti_manager", name: "Apprentis managers", hours: 18, weight: 1, evals: { cc1: 100 } }]
  }
];

const OUVERTURE_S8 = [
  {
    id: "ue5_s8_python",
    code: "UE 5",
    name: "Ouverture S8 au choix",
    ects: 3,
    hours: 28,
    excludedDomains: ["data_ia"],
    modules: [{ id: "python_scripting_ouv", name: "Python Scripting", hours: 28, weight: 1, evals: { ef: 100 } }]
  },
  {
    id: "ue5_s8_tech_web",
    code: "UE 5",
    name: "Ouverture S8 au choix",
    ects: 3,
    hours: 28,
    excludedDomains: ["systemes_info"],
    modules: [{ id: "tech_web_ouv", name: "Technologies Web", hours: 28, weight: 1, evals: { proj: 100 } }]
  },
  {
    id: "ue5_s8_indus_elec",
    code: "UE 5",
    name: "Ouverture S8 au choix",
    ects: 3,
    hours: 28,
    modules: [{ id: "indus_sys_elec", name: "Industrialisation des Systèmes Électroniques", hours: 28, weight: 1, evals: { note: 100 } }]
  },
  {
    id: "ue5_s8_elec_puissance",
    code: "UE 5",
    name: "Ouverture S8 au choix",
    ects: 3,
    hours: 28,
    modules: [{ id: "elec_puissance", name: "Électronique de puissance", hours: 28, weight: 1, evals: { cc1: 25, cc2: 25, proj: 50 } }]
  },
  {
    id: "ue5_s8_3d_prog",
    code: "UE 5",
    name: "Ouverture S8 au choix",
    ects: 3,
    hours: 28,
    modules: [{ id: "prog_3d", name: "3D Programming", hours: 28, weight: 1, evals: { proj: 100 } }]
  },
  {
    id: "ue5_s8_bioinfo",
    code: "UE 5",
    name: "Ouverture S8 au choix",
    ects: 3,
    hours: 28,
    modules: [{ id: "bioinfo", name: "Bioinformatique", hours: 28, weight: 1, evals: { ef: 60, tp1: 40 } }]
  },
  {
    id: "ue5_s8_culture_mgt",
    code: "UE 5",
    name: "Ouverture S8 au choix",
    ects: 3,
    hours: 26,
    modules: [{ id: "culture_manageriale", name: "Culture Managériale", hours: 26, weight: 1, evals: { cc1: 100 } }]
  },
  {
    id: "ue5_s8_conception_durable",
    code: "UE 5",
    name: "Ouverture S8 au choix",
    ects: 3,
    hours: 28,
    modules: [{ id: "conception_durable", name: "Conception Durable et Low-Tech", hours: 28, weight: 1, evals: { note: 100 } }]
  },
  {
    id: "ue5_s8_btob_marketing",
    code: "UE 5",
    name: "Ouverture S8 au choix",
    ects: 3,
    hours: 28,
    modules: [{ id: "btob_marketing", name: "BtoB Marketing", hours: 28, weight: 1, evals: { ef: 50, proj: 50 } }]
  },
  {
    id: "ue5_s8_cas_finance",
    code: "UE 5",
    name: "Ouverture S8 au choix",
    ects: 3,
    hours: 25,
    modules: [{ id: "cas_finance", name: "Cas de finance", hours: 25, weight: 1, evals: { rap: 40, sout: 60 } }]
  }
];

const DOMAINS = {
  data_ia: {
    id: "data_ia",
    name: "Data – IA",
    s7: {
      base: [
        {
          id: "dia_s7_ue1",
          code: "UE 1",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "ia_base", name: "Introduction to AI", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "dia_s7_ue2",
          code: "UE 2",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "stat_avancee", name: "Advanced Statistical Analysis", hours: 28, weight: 1, evals: { cc1: 50, cc2: 50 } }]
        },
        {
          id: "dia_s7_ue3",
          code: "UE 3",
          name: "Module de base du domaine",
          ects: 3,
          hours: 24,
          modules: [{ id: "databases", name: "Databases", hours: 24, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "dia_s7_ue4",
          code: "UE 4",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "python_scripting", name: "Python Scripting", hours: 28, weight: 1, evals: { ef: 100 } }]
        }
      ]
    },
    s8: {
      base: [
        {
          id: "dia_s8_ue1",
          code: "UE 1",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "ml_avance", name: "Machine Learning", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "dia_s8_ue2",
          code: "UE 2",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "rech_op", name: "Operations Research", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "dia_s8_ue3",
          code: "UE 3",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "cloud_computing", name: "Cloud Computing", hours: 28, weight: 1, evals: { note: 100 } }]
        },
        {
          id: "dia_s8_ue4",
          code: "UE 4",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "business_intelligence", name: "Business Intelligence", hours: 28, weight: 1, evals: { note: 100 } }]
        }
      ]
    }
  },

  elec_embarque: {
    id: "elec_embarque",
    name: "Électronique & Systèmes embarqués",
    s7: {
      base: [
        {
          id: "ee_s7_ue1",
          code: "UE 1",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "microelec_1", name: "Microelectronics I - Basics", hours: 28, weight: 1, evals: { ef: 50, tp1: 50 } }]
        },
        {
          id: "ee_s7_ue2",
          code: "UE 2",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "microcontrollers", name: "Microcontrollers", hours: 28, weight: 1, evals: { ef: 70, tp1: 30 } }]
        },
        {
          id: "ee_s7_ue3",
          code: "UE 3",
          name: "Module de base du domaine",
          ects: 3,
          hours: 18,
          modules: [{ id: "elec_industry_rd", name: "Electronics industry, R&D, processes and methods", hours: 18, weight: 1, evals: { note: 100 } }]
        },
        {
          id: "ee_s7_ue4",
          code: "UE 4",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "physique_semi", name: "Semiconductor Physics", hours: 28, weight: 1, evals: { ef: 100 } }]
        }
      ]
    },
    s8: {
      base: [
        {
          id: "ee_s8_ue1",
          code: "UE 1",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "micro_nanofab", name: "Micro-Nanofabrication", hours: 28, weight: 1, evals: { note: 100 } }]
        },
        {
          id: "ee_s8_ue2",
          code: "UE 2",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "microelec_2", name: "Microelectronics II - Design", hours: 28, weight: 1, evals: { note: 100 } }]
        },
        {
          id: "ee_s8_ue3",
          code: "UE 3",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "fpga_vhdl", name: "Circuits Numériques Programmables : FPGA/VHDL", hours: 28, weight: 1, evals: { ef: 50, cc1: 25, cc2: 25 } }]
        },
        {
          id: "ee_s8_ue4",
          code: "UE 4",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "signaux_instru", name: "Signaux et Instrumentation", hours: 28, weight: 1, evals: { note: 100 } }]
        }
      ]
    }
  },

  systemes_info: {
    id: "systemes_info",
    name: "Systèmes d'information",
    s7: {
      base: [
        {
          id: "si_s7_ue1",
          code: "UE 1",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "tech_web", name: "Web Technologies", hours: 28, weight: 1, evals: { proj: 100 } }]
        },
        {
          id: "si_s7_ue2",
          code: "UE 2",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "java_app", name: "Application Development in Java", hours: 28, weight: 1, evals: { ef: 50, proj: 50 } }]
        },
        {
          id: "si_s7_ue3",
          code: "UE 3",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "intro_cyber", name: "Introduction to Cybersecurity", hours: 28, weight: 1, evals: { note: 100 } }]
        },
        {
          id: "si_s7_ue4",
          code: "UE 4",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "qualite_log", name: "Software Quality", hours: 28, weight: 1, evals: { ef: 100 } }]
        }
      ]
    },
    s8: {
      base: [
        {
          id: "si_s8_ue1",
          code: "UE 1",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "reseaux", name: "Networks", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "si_s8_ue2",
          code: "UE 2",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "operating_systems", name: "Operating Systems", hours: 28, weight: 1, evals: { note: 100 } }]
        },
        {
          id: "si_s8_ue3",
          code: "UE 3",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "infra_deploiement", name: "Application Delivery Infrastructures", hours: 28, weight: 1, evals: { ei: 30, proj: 70 } }]
        },
        {
          id: "si_s8_ue4",
          code: "UE 4",
          name: "Module de base du domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "intro_ia", name: "Introduction to Artificial Intelligence", hours: 28, weight: 1, evals: { ef: 100 } }]
        }
      ]
    }
  }
};
