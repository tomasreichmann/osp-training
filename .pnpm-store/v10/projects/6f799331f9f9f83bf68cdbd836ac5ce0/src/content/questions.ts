import type { Module } from "../types";

export const modules: Module[] = [
  {
    id: "history-of-music",
    title: "Historie hudby",
    passage:
      "Hudba v dějinách plnila více funkcí: rituální, vzdělávací i zábavní. V různých obdobích se měnila nejen forma skladeb, ale i role posluchače. V novověku se hudba začala více institucionalizovat skrze koncertní sály a vydavatelství. Zároveň však technický pokrok umožnil širší dostupnost nahrávek, což změnilo i ekonomiku hudebního trhu.",
    questions: [
      {
        id: "hm-1",
        text: "Které tvrzení z textu nejspíše vyplývá?",
        options: [
          "Všechny historické hudební formy měly stejnou funkci.",
          "Technický pokrok ovlivnil nejen distribuci, ale i trh.",
          "Hudba se v novověku přestala poslouchat mimo koncertní sály.",
          "Posluchač měl v dějinách vždy stejnou roli."
        ],
        correctOption: 1
      },
      {
        id: "hm-2",
        text: "Které tvrzení je v rozporu s textem?",
        options: [
          "Role posluchače se měnila.",
          "Hudba měla i rituální funkci.",
          "Vydavatelství neměla na novověkou hudbu žádný vliv.",
          "Dostupnost nahrávek souvisela s technikou."
        ],
        correctOption: 2
      },
      {
        id: "hm-3",
        text: "Na co text klade největší důraz?",
        options: [
          "Na vývoj funkce hudby a podmínek jejího šíření.",
          "Na podrobný seznam hudebních nástrojů.",
          "Na biografie konkrétních skladatelů.",
          "Na hudbu pouze ve středověku."
        ],
        correctOption: 0
      }
    ]
  },
  {
    id: "comparative-analysis",
    title: "Komparativní analýza",
    passage:
      "Text A: Autor tvrdí, že univerzity mají podporovat otevřenou diskusi i kontroverzních názorů. Text B: Autorka upozorňuje, že otevřená diskuse má limity tam, kde může docházet k normalizaci dehumanizujících postojů. Oba texty se shodují, že akademické prostředí má být odpovědné vůči kvalitě argumentů.",
    questions: [
      {
        id: "ca-1",
        text: "V čem se texty nejvíce shodují?",
        options: [
          "Že některé názory nesmí být nikdy slyšet.",
          "Že kvalita argumentů je důležitá.",
          "Že univerzity nemají mít žádná pravidla.",
          "Že kontroverze je sama o sobě hodnotou."
        ],
        correctOption: 1
      },
      {
        id: "ca-2",
        text: "Která interpretace Textu B je nejpřesnější?",
        options: [
          "Diskuse je vždy škodlivá.",
          "Diskuse má být otevřená bez jakýchkoli hranic.",
          "Diskuse má být otevřená, ale ne bez odpovědnosti za dopady.",
          "Akademické prostředí nemá řešit etiku."
        ],
        correctOption: 2
      },
      {
        id: "ca-3",
        text: "Co by pravděpodobně oba autoři odmítli?",
        options: [
          "Posuzovat argumenty podle kvality.",
          "Vzít v úvahu dopady veřejné diskuse.",
          "Debatovat o obtížných tématech.",
          "Nahradit argumentaci osobními útoky."
        ],
        correctOption: 3
      }
    ]
  }
];
