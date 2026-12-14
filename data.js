// Données officielles extraites du Guide de Formation JUNIA - ISEN Cycle Master 2025-2026 (2e année / M1)

const EVALUATION_LABELS = {
  ei: "Épreuve Interm.",
  ef: "Épreuve Finale",
  cc1: "CC1",
  cc2: "CC2",
  tp1: "TP1",
  rap: "Rapport",
  sout: "Soutenance",
  proj: "Projet"
};

const COMMON_S7 = [
  {
    id: "ue6",
    code: "UE 6",
    name: "Projet Recherche et Développement",
    ects: 6,
    hours: 120,
    modules: [
      {
        id: "prd_s7",
        name: "Projet Recherche et Développement S7",
        hours: 120,
        weight: 1,
        evals: { rap: 100 }
      }
    ]
  },
  {
    id: "ue7",
    code: "UE 7",
    name: "Organisation et Management des Entreprises",
    ects: 5,
    hours: 51.5,
    modules: [
      {
        id: "compta",
        name: "Comptabilité Analytique et Contrôle de Gestion",
        hours: 16,
        weight: 0.3,
        evals: { ef: 100 }
      },
      {
        id: "mgt_innov",
        name: "Management de l'innovation",
        hours: 19.5,
        weight: 0.3,
        evals: { ef: 65, tp1: 35 }
      },
      {
        id: "enjeux_humains",
        name: "Enjeux humains du management",
        hours: 13,
        weight: 0.2,
        evals: { sout: 100 }
      },
      {
        id: "ppp_s7",
        name: "Projet Professionnel et Personnel",
        hours: 9,
        weight: 0.2,
        evals: { rap: 100 }
      }
    ]
  },
  {
    id: "ue8",
    code: "UE 8",
    name: "VES (Valorisation de l'Engagement Sociétal)",
    ects: 2,
    hours: 50,
    modules: [
      {
        id: "ves",
        name: "Valorisation de l'Engagement Sociétal",
        hours: 50,
        weight: 1,
        evals: { proj: 100 }
      }
    ]
  },
  {
    id: "ue9",
    code: "UE 9",
    name: "Humanités et langue",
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
  }
];

const COMMON_S8 = [
  {
    id: "ue15",
    code: "UE 15",
    name: "Projet Recherche et Développement",
    ects: 5,
    hours: 160,
    modules: [
      {
        id: "prd_s8",
        name: "Projet Recherche et Développement S8",
        hours: 160,
        weight: 1,
        evals: { sout: 30, proj: 70 }
      }
    ]
  },
  {
    id: "ue16",
    code: "UE 16",
    name: "Organisation et Management des Entreprises",
    ects: 2,
    hours: 27,
    modules: [
      {
        id: "gestion_projet",
        name: "Gestion de projet",
        hours: 12,
        weight: 0.4,
        evals: { ef: 50, rap: 50 }
      },
      {
        id: "sst",
        name: "Sécurité et Santé au Travail",
        hours: 10,
        weight: 0.4,
        evals: { cc1: 100 }
      },
      {
        id: "ppp_s8",
        name: "Projet Professionnel et Personnel",
        hours: 5,
        weight: 0.2,
        evals: { sout: 100 }
      }
    ]
  },
  {
    id: "ue17",
    code: "UE 17",
    name: "Humanités et langue",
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
    id: "ue18",
    code: "UE 18",
    name: "Stage de professionnalisation",
    ects: 6,
    hours: 6,
    isPassFail: true,
    noteText: "Validation par compétences (sans attribution de grade) — 12 semaines min.",
    modules: [
      {
        id: "stage_m1",
        name: "Stage de professionnalisation",
        hours: 6,
        weight: 1,
        isPassFail: true,
        evals: {}
      }
    ]
  }
];

const MANAGER_UE5 = {
  id: "ue5_manager",
  code: "UE 5",
  name: "Module de profil Manager",
  ects: 3,
  hours: 22,
  modules: [
    {
      id: "apprenti_manager",
      name: "Apprenti Manager",
      hours: 22,
      weight: 1,
      evals: { cc1: 100 }
    }
  ]
};

const MANAGER_UE14 = {
  id: "ue14_manager",
  code: "UE 14",
  name: "Module de profil Manager",
  ects: 3,
  hours: 28,
  modules: [
    {
      id: "culture_manageriale",
      name: "Culture Managériale",
      hours: 28,
      weight: 1,
      evals: { cc1: 100 }
    }
  ]
};

const IA_AFFAIRES_UE5 = {
  id: "ue5_iaff",
  code: "UE 5",
  name: "Module de base Ingénieur d'affaires",
  ects: 3,
  hours: 32,
  modules: [
    {
      id: "outils_iaff",
      name: "Outils de l'ingénierie d'affaires : Technique de Vente / Intelligence économique",
      hours: 32,
      weight: 1,
      evals: { cc1: 50, cc2: 50 }
    }
  ]
};

const IA_AFFAIRES_UE14 = {
  id: "ue14_iaff",
  code: "UE 14",
  name: "Module de base Ingénieur d'affaires",
  ects: 3,
  hours: 28,
  modules: [
    {
      id: "btob_marketing",
      name: "BtoB Marketing",
      hours: 28,
      weight: 1,
      evals: { ef: 50, proj: 50 }
    }
  ]
};

const DOMAINS = {
  big_data: {
    id: "big_data",
    name: "Big Data",
    hasProfileChoice: true,
    isSecondaryEligible: true,
    s7: {
      base: [
        {
          id: "bd_ue1",
          code: "UE 1",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "analyse_r", name: "Analyse des données avec R", hours: 28, weight: 1, evals: { ef: 50, cc1: 50 } }]
        },
        {
          id: "bd_ue2",
          code: "UE 2",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "ia_base", name: "Intelligence artificielle", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "bd_ue3",
          code: "UE 3",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "bdd_nosql", name: "Base de données non relationnelles", hours: 28, weight: 1, evals: { cc1: 40, proj: 60 } }]
        },
        {
          id: "bd_ue4",
          code: "UE 4",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "bdd_rel", name: "Conception et implémentation des bases de données relationnelles", hours: 28, weight: 1, evals: { ef: 100 } }]
        }
      ],
      expert: {
        id: "bd_ue5_exp",
        code: "UE 5",
        name: "Module de profil Expert",
        ects: 3,
        hours: 28,
        modules: [{ id: "python_scripting", name: "Python scripting", hours: 28, weight: 1, evals: { ef: 100 } }]
      },
      manager: MANAGER_UE5
    },
    s8: {
      base: [
        {
          id: "bd_ue10",
          code: "UE 10",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "ml_avance", name: "Apprentissage automatique avancé", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "bd_ue11",
          code: "UE 11",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "stat_avancee", name: "Analyse statistique avancée", hours: 28, weight: 1, evals: { cc1: 50, cc2: 50 } }]
        },
        {
          id: "bd_ue12",
          code: "UE 12",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "infra_deploiement", name: "Infrastructures de déploiement d'applications", hours: 28, weight: 1, evals: { ei: 30, proj: 70 } }]
        },
        {
          id: "bd_ue13",
          code: "UE 13",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "rech_op", name: "Recherche opérationnelle", hours: 28, weight: 1, evals: { ef: 100 } }]
        }
      ],
      expertChoices: [
        {
          id: "bd_ue14_blockchain",
          code: "UE 14",
          name: "Module de profil Expert (Au choix)",
          ects: 3,
          hours: 28,
          modules: [{ id: "blockchain", name: "Blockchain et applications", hours: 28, weight: 1, evals: { ef: 20, cc1: 60, proj: 20 } }]
        },
        {
          id: "bd_ue14_bioinfo",
          code: "UE 14",
          name: "Module de profil Expert (Au choix)",
          ects: 3,
          hours: 28,
          modules: [{ id: "bioinfo", name: "Bioinformatique", hours: 28, weight: 1, evals: { ef: 60, tp1: 40 } }]
        }
      ],
      manager: MANAGER_UE14
    }
  },

  cybersecurite: {
    id: "cybersecurite",
    name: "Cybersécurité",
    hasProfileChoice: true,
    isSecondaryEligible: true,
    s7: {
      base: [
        {
          id: "cyb_ue1",
          code: "UE 1",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "crypto", name: "Cryptographie", hours: 28, weight: 1, evals: { ef: 40, tp1: 60 } }]
        },
        {
          id: "cyb_ue2",
          code: "UE 2",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "reseaux", name: "Étude et mise en œuvre des réseaux", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "cyb_ue3",
          code: "UE 3",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "tech_web", name: "Technologies Web", hours: 28, weight: 1, evals: { proj: 100 } }]
        },
        {
          id: "cyb_ue4",
          code: "UE 4",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "python_scripting", name: "Python scripting", hours: 28, weight: 1, evals: { ef: 100 } }]
        }
      ],
      expertChoices: [
        {
          id: "cyb_ue5_ro",
          code: "UE 5",
          name: "Module de profil Expert (Au choix)",
          ects: 3,
          hours: 28,
          modules: [{ id: "rech_op", name: "Recherche opérationnelle", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "cyb_ue5_quantique",
          code: "UE 5",
          name: "Module de profil Expert (Au choix)",
          ects: 3,
          hours: 28,
          modules: [{ id: "comm_quantique", name: "Communication quantique", hours: 28, weight: 1, evals: { ef: 100 } }]
        }
      ],
      manager: MANAGER_UE5
    },
    s8: {
      base: [
        {
          id: "cyb_ue10",
          code: "UE 10",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "vuln_log", name: "Analyse des vulnérabilités logicielles", hours: 28, weight: 1, evals: { ef: 50, cc1: 50 } }]
        },
        {
          id: "cyb_ue11",
          code: "UE 11",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "qualite_log", name: "Approche qualité en développement logiciel", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "cyb_ue12",
          code: "UE 12",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "forensics", name: "Computer Forensics", hours: 28, weight: 1, evals: { ef: 30, proj: 70 } }]
        },
        {
          id: "cyb_ue13",
          code: "UE 13",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "pentest", name: "Test d'intrusion", hours: 28, weight: 1, evals: { ef: 60, tp1: 40 } }]
        }
      ],
      expertChoices: [
        {
          id: "cyb_ue14_blockchain",
          code: "UE 14",
          name: "Module de profil Expert (Au choix)",
          ects: 3,
          hours: 28,
          modules: [{ id: "blockchain", name: "Blockchain et applications", hours: 28, weight: 1, evals: { ef: 20, cc1: 60, proj: 20 } }]
        },
        {
          id: "cyb_ue14_intro_ia",
          code: "UE 14",
          name: "Module de profil Expert (Au choix)",
          ects: 3,
          hours: 28,
          modules: [{ id: "intro_ia", name: "Introduction à l'Intelligence Artificielle", hours: 28, weight: 1, evals: { ef: 100 } }]
        }
      ],
      manager: MANAGER_UE14
    }
  },

  dev_logiciel: {
    id: "dev_logiciel",
    name: "Développement logiciel",
    hasProfileChoice: true,
    isSecondaryEligible: true,
    s7: {
      base: [
        {
          id: "dev_ue1",
          code: "UE 1",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "bdd_rel", name: "Conception et implémentation des bases de données relationnelles", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "dev_ue2",
          code: "UE 2",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "python_scripting", name: "Python scripting", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "dev_ue3",
          code: "UE 3",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "tech_web", name: "Technologies Web", hours: 28, weight: 1, evals: { proj: 100 } }]
        },
        {
          id: "dev_ue4",
          code: "UE 4",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "java_app", name: "Développement d'applications avec Java", hours: 28, weight: 1, evals: { ef: 50, proj: 50 } }]
        }
      ],
      expert: {
        id: "dev_ue5_exp",
        code: "UE 5",
        name: "Module de profil Expert",
        ects: 3,
        hours: 28,
        modules: [{ id: "android", name: "Développement mobile avec Android", hours: 28, weight: 1, evals: { ef: 25, tp1: 25, proj: 50 } }]
      },
      manager: MANAGER_UE5
    },
    s8: {
      base: [
        {
          id: "dev_ue10",
          code: "UE 10",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "infra_deploiement", name: "Infrastructures de déploiement d'applications", hours: 28, weight: 1, evals: { ei: 30, proj: 70 } }]
        },
        {
          id: "dev_ue11",
          code: "UE 11",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "qualite_log", name: "Approche qualité en développement logiciel", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "dev_ue12",
          code: "UE 12",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "linux_scripts", name: "Programmation de scripts sous Linux", hours: 28, weight: 1, evals: { ef: 50, proj: 50 } }]
        },
        {
          id: "dev_ue13",
          code: "UE 13",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "java_services", name: "Développement de services avec Java", hours: 28, weight: 1, evals: { ef: 30, proj: 70 } }]
        }
      ],
      expertChoices: [
        {
          id: "dev_ue14_blockchain",
          code: "UE 14",
          name: "Module de profil Expert (Au choix)",
          ects: 3,
          hours: 28,
          modules: [{ id: "blockchain", name: "Blockchain et applications", hours: 28, weight: 1, evals: { ef: 20, cc1: 60, proj: 20 } }]
        },
        {
          id: "dev_ue14_intro_ia",
          code: "UE 14",
          name: "Module de profil Expert (Au choix)",
          ects: 3,
          hours: 28,
          modules: [{ id: "intro_ia", name: "Introduction à l'Intelligence Artificielle", hours: 28, weight: 1, evals: { ef: 100 } }]
        }
      ],
      manager: MANAGER_UE14
    }
  },

  elec_embarquee: {
    id: "elec_embarquee",
    name: "Électronique embarquée",
    hasProfileChoice: true,
    isSecondaryEligible: true,
    s7: {
      base: [
        {
          id: "ee_ue1",
          code: "UE 1",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "circuits_num", name: "Circuits micro-électroniques numériques", hours: 28, weight: 1, evals: { cc1: 50, tp1: 50 } }]
        },
        {
          id: "ee_ue2",
          code: "UE 2",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "cond_signal", name: "Conditionnement et traitement du signal", hours: 28, weight: 1, evals: { ei: 25, ef: 75 } }]
        },
        {
          id: "ee_ue3",
          code: "UE 3",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "fpga_vhdl", name: "Circuits Numériques Programmables : FPGA/VHDL", hours: 28, weight: 1, evals: { ef: 50, cc1: 25, cc2: 25 } }]
        },
        {
          id: "ee_ue4",
          code: "UE 4",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "arm_32", name: "Microcontrôleurs 32 bits ARM par la pratique", hours: 28, weight: 1, evals: { ef: 70, tp1: 30 } }]
        }
      ],
      expertChoices: [
        {
          id: "ee_ue5_python",
          code: "UE 5",
          name: "Module de profil Expert (Au choix)",
          ects: 3,
          hours: 28,
          modules: [{ id: "python_scripting", name: "Python scripting", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "ee_ue5_labview",
          code: "UE 5",
          name: "Module de profil Expert (Au choix)",
          ects: 3,
          hours: 28,
          modules: [{ id: "labview", name: "Interfaçage matériel/logiciel avec LabVIEW", hours: 28, weight: 1, evals: { proj: 100 } }]
        }
      ],
      manager: MANAGER_UE5
    },
    s8: {
      base: [
        {
          id: "ee_ue10",
          code: "UE 10",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "rf", name: "Circuits RadioFréquences", hours: 28, weight: 1, evals: { ef: 50, cc1: 20, proj: 30 } }]
        },
        {
          id: "ee_ue11",
          code: "UE 11",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "microelec", name: "Microelectronics", hours: 28, weight: 1, evals: { ef: 50, tp1: 50 } }]
        },
        {
          id: "ee_ue12",
          code: "UE 12",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "elec_puissance", name: "Électronique de puissance", hours: 28, weight: 1, evals: { cc1: 25, cc2: 25, proj: 50 } }]
        },
        {
          id: "ee_ue13",
          code: "UE 13",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "comm_sans_fil", name: "Communication sans fil et applications", hours: 28, weight: 1, evals: { ef: 100 } }]
        }
      ],
      expert: {
        id: "ee_ue14_exp",
        code: "UE 14",
        name: "Module de profil Expert",
        ects: 3,
        hours: 28,
        modules: [{ id: "linux_scripts", name: "Programmation de scripts sous Linux", hours: 28, weight: 1, evals: { ef: 50, proj: 50 } }]
      },
      manager: MANAGER_UE14
    }
  },

  ia: {
    id: "ia",
    name: "Intelligence artificielle",
    hasProfileChoice: true,
    isSecondaryEligible: true,
    s7: {
      base: [
        {
          id: "ia_ue1",
          code: "UE 1",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "analyse_r", name: "Analyse des données avec R", hours: 28, weight: 1, evals: { ef: 50, cc1: 50 } }]
        },
        {
          id: "ia_ue2",
          code: "UE 2",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "bdd_rel", name: "Conception et implémentation des bases de données relationnelles", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "ia_ue3",
          code: "UE 3",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "ia_base", name: "Intelligence artificielle", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "ia_ue4",
          code: "UE 4",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "prog_3d", name: "Programmation 3D", hours: 28, weight: 1, evals: { proj: 100 } }]
        }
      ],
      expertChoices: [
        {
          id: "ia_ue5_ro",
          code: "UE 5",
          name: "Module de profil Expert (Au choix)",
          ects: 3,
          hours: 28,
          modules: [{ id: "rech_op", name: "Recherche opérationnelle", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "ia_ue5_python",
          code: "UE 5",
          name: "Module de profil Expert (Au choix)",
          ects: 3,
          hours: 28,
          modules: [{ id: "python_scripting", name: "Python scripting", hours: 28, weight: 1, evals: { ef: 100 } }]
        }
      ],
      manager: MANAGER_UE5
    },
    s8: {
      base: [
        {
          id: "ia_ue10",
          code: "UE 10",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "ml_avance", name: "Apprentissage automatique avancé", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "ia_ue11",
          code: "UE 11",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "tech_web", name: "Technologies Web", hours: 28, weight: 1, evals: { proj: 100 } }]
        },
        {
          id: "ia_ue12",
          code: "UE 12",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "rl_ia", name: "Apprentissage par renforcement et programmation IA", hours: 28, weight: 1, evals: { proj: 100 } }]
        },
        {
          id: "ia_ue13",
          code: "UE 13",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "taln", name: "Traitement Automatique du Langage Naturel", hours: 28, weight: 1, evals: { proj: 100 } }]
        }
      ],
      expert: {
        id: "ia_ue14_exp",
        code: "UE 14",
        name: "Module de profil Expert",
        ects: 3,
        hours: 28,
        modules: [{ id: "realite_virtuelle", name: "Réalité virtuelle", hours: 28, weight: 1, evals: { proj: 100 } }]
      },
      manager: MANAGER_UE14
    }
  },

  microelec: {
    id: "microelec",
    name: "Microélectronique et nanotechnologies",
    hasProfileChoice: true,
    isSecondaryEligible: true,
    s7: {
      base: [
        {
          id: "me_ue1",
          code: "UE 1",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "circuits_num", name: "Circuits micro-électroniques numériques", hours: 28, weight: 1, evals: { cc1: 50, tp1: 50 } }]
        },
        {
          id: "me_ue2",
          code: "UE 2",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "labview", name: "Interfaçage matériel/logiciel avec LabVIEW", hours: 28, weight: 1, evals: { proj: 100 } }]
        },
        {
          id: "me_ue3",
          code: "UE 3",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "miniaturisation_bio", name: "Miniaturisation des techniques biologiques", hours: 28, weight: 1, evals: { ef: 50, cc1: 25, tp1: 25 } }]
        },
        {
          id: "me_ue4",
          code: "UE 4",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "physique_semi", name: "Physique des Semiconducteurs et Composants", hours: 28, weight: 1, evals: { ef: 100 } }]
        }
      ],
      expertChoices: [
        {
          id: "me_ue5_arm",
          code: "UE 5",
          name: "Module de profil Expert (Au choix)",
          ects: 3,
          hours: 28,
          modules: [{ id: "arm_32", name: "Microcontrôleurs 32 bits ARM par la pratique", hours: 28, weight: 1, evals: { ef: 70, tp1: 30 } }]
        },
        {
          id: "me_ue5_quantique",
          code: "UE 5",
          name: "Module de profil Expert (Au choix)",
          ects: 3,
          hours: 28,
          modules: [{ id: "comm_quantique", name: "Communication quantique", hours: 28, weight: 1, evals: { ef: 100 } }]
        }
      ],
      manager: MANAGER_UE5
    },
    s8: {
      base: [
        {
          id: "me_ue10",
          code: "UE 10",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "biomems", name: "Principe des BioMEMS", hours: 28, weight: 1, evals: { ef: 40, cc1: 60 } }]
        },
        {
          id: "me_ue11",
          code: "UE 11",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "ondes_composants", name: "Manipulation des Ondes et Composants Électroniques", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "me_ue12",
          code: "UE 12",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "rf", name: "Circuits RadioFréquences", hours: 28, weight: 1, evals: { ef: 50, cc1: 20, proj: 30 } }]
        },
        {
          id: "me_ue13",
          code: "UE 13",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "microelec", name: "Microelectronics", hours: 28, weight: 1, evals: { ef: 50, tp1: 50 } }]
        }
      ],
      expert: {
        id: "me_ue14_exp",
        code: "UE 14",
        name: "Module de profil Expert",
        ects: 3,
        hours: 28,
        modules: [{ id: "comm_sans_fil", name: "Communication sans fil et applications", hours: 28, weight: 1, evals: { ef: 100 } }]
      },
      manager: MANAGER_UE14
    }
  },

  ing_affaires: {
    id: "ing_affaires",
    name: "Ingénieur d'affaires",
    hasProfileChoice: false,
    requiresSecondaryDomain: true,
    isSecondaryEligible: false,
    s7: {
      profileFixed: IA_AFFAIRES_UE5
    },
    s8: {
      profileFixed: IA_AFFAIRES_UE14
    }
  },

  info_finance: {
    id: "info_finance",
    name: "Informatique et finance",
    hasProfileChoice: false,
    isSecondaryEligible: false,
    s7: {
      base: [
        {
          id: "if_ue1",
          code: "UE 1",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "bdd_rel", name: "Conception et implémentation des bases de données relationnelles", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "if_ue2",
          code: "UE 2",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "python_scripting", name: "Python scripting", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "if_ue3",
          code: "UE 3",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "tech_web", name: "Technologies Web", hours: 28, weight: 1, evals: { proj: 100 } }]
        },
        {
          id: "if_ue4",
          code: "UE 4",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "java_app", name: "Développement d'applications avec Java", hours: 28, weight: 1, evals: { ef: 50, proj: 50 } }]
        },
        IA_AFFAIRES_UE5
      ]
    },
    s8: {
      base: [
        {
          id: "if_ue10",
          code: "UE 10",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "infra_deploiement", name: "Infrastructures de déploiement d'applications", hours: 28, weight: 1, evals: { ei: 30, proj: 70 } }]
        },
        {
          id: "if_ue11",
          code: "UE 11",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "qualite_log", name: "Approche qualité en développement logiciel", hours: 28, weight: 1, evals: { ef: 100 } }]
        },
        {
          id: "if_ue12",
          code: "UE 12",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "linux_scripts", name: "Programmation de scripts sous Linux", hours: 28, weight: 1, evals: { ef: 50, proj: 50 } }]
        },
        {
          id: "if_ue13",
          code: "UE 13",
          name: "Module de base domaine",
          ects: 3,
          hours: 28,
          modules: [{ id: "java_services", name: "Développement de services avec Java", hours: 28, weight: 1, evals: { ef: 30, proj: 70 } }]
        },
        {
          id: "if_ue14",
          code: "UE 14",
          name: "Module de base domaine",
          ects: 3,
          hours: 45,
          modules: [{ id: "cas_finance", name: "Cas de finance", hours: 45, weight: 1, evals: { rap: 40, sout: 60 } }]
        }
      ]
    }
  }
};
