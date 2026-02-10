const fs = require("fs");
const path = require("path");

const contentDir = path.resolve(__dirname, "../src/content/modules");

const themes = [
  "městské plánování",
  "vysokoškolská výuka",
  "veřejné knihovny",
  "zdravotní prevence",
  "energetická infrastruktura",
  "dopravní obsluha regionu",
  "digitální služby státu",
  "sociální péče",
  "kybernetická bezpečnost",
  "finanční gramotnost",
  "kulturní granty",
  "městská zeleň"
];

const archetypes = [
  "inference",
  "inconsistent",
  "comparison",
  "conditionals",
  "relative_absolute",
  "chronology",
  "assumption",
  "data_interpretation",
  "best_explanation",
  "not_follow"
];

const pad = (n) => String(n).padStart(3, "0");
const escapeUnicode = (input) =>
  input.replace(/[\u007f-\uffff]/g, (char) => `\\u${char.charCodeAt(0).toString(16).padStart(4, "0")}`);

function makeModule(idNum, archetype, topic) {
  const id = `module-${pad(idNum)}`;
  const qid = (q) => `${id}-q${q}`;

  if (archetype === "inference") {
    return {
      id,
      title: `${topic} - Co vyplývá z textu`,
      passage: `Pilotní program pro oblast ${topic} běžel šest měsíců. Tým sledoval dostupnost služby, stabilitu provozu a spokojenost uživatelů. Dostupnost se zlepšila ve všech částech regionu, ale největší nárůst byl v místech s původně nejnižší úrovní služeb. Analytici upozornili, že celkový průměr zlepšení skrývá rozdíly mezi lokalitami a proto doporučili hodnotit výsledky po segmentech.`,
      questions: [
        {
          id: qid(1),
          text: "Který závěr z textu nejlépe vyplývá?",
          options: [
            "Průměrná hodnota vždy přesně popíše všechny lokality.",
            "Výsledky je vhodné hodnotit i po segmentech, ne jen průměrem.",
            "Program zlepšil situaci pouze v jedné části regionu.",
            "Text tvrdí, že sledování spokojenosti je zbytečné."
          ],
          correctOption: 1
        },
        {
          id: qid(2),
          text: "Které tvrzení je v rozporu s textem?",
          options: [
            "Program sledoval více metrik.",
            "Největší nárůst byl tam, kde byla původně nejnižší úroveň.",
            "Analytici doporučili segmentované vyhodnocení.",
            "Dostupnost se zhoršila ve všech částech regionu."
          ],
          correctOption: 3
        },
        {
          id: qid(3),
          text: "Na co text klade největší důraz?",
          options: [
            "Na potřebu číst výsledky v kontextu rozdílů mezi lokalitami.",
            "Na osobní spor mezi členy týmu.",
            "Na historický vývoj tématu bez dat.",
            "Na jednorázový mediální efekt."
          ],
          correctOption: 0
        }
      ]
    };
  }

  if (archetype === "inconsistent") {
    return {
      id,
      title: `${topic} - Nekonzistentní věta`,
      passage: `1) Organizace upravila proces pro oblast ${topic} a zveřejnila přesný harmonogram kroků. 2) V prvním čtvrtletí se zkrátila čekací doba a současně vzrostla předvídatelnost služby. 3) Součástí změny bylo i průběžné sbírání zpětné vazby od uživatelů. 4) Z toho plyne, že transparentní plánování vždy snižuje kvalitu a vede ke ztrátě přehledu. 5) Vedení proto dál porovnává provozní data s hodnocením uživatelů.`,
      questions: [
        {
          id: qid(1),
          text: "Která věta je významově nekonzistentní?",
          options: ["Věta 2", "Věta 3", "Věta 4", "Věta 5"],
          correctOption: 2
        },
        {
          id: qid(2),
          text: "Které tvrzení z textu vyplývá?",
          options: [
            "Organizace nesledovala zpětnou vazbu.",
            "Byl zaveden harmonogram a průběžné vyhodnocování.",
            "Čekací doba se prodloužila.",
            "Vedení zrušilo porovnávání dat."
          ],
          correctOption: 1
        },
        {
          id: qid(3),
          text: "Jaký postup text výslovně popisuje?",
          options: [
            "Porovnání provozních dat s hodnocením uživatelů.",
            "Rozhodování bez dat.",
            "Úplné vypnutí zpětné vazby.",
            "Nahrazení harmonogramu improvizací."
          ],
          correctOption: 0
        }
      ]
    };
  }

  if (archetype === "comparison") {
    return {
      id,
      title: `${topic} - Srovnání dvou pohledů`,
      passage: `Text A uvádí, že v oblasti ${topic} je klíčové rychlé zavedení změn, aby se projevil krátkodobý efekt. Text B připouští význam rychlosti, ale zdůrazňuje, že bez průběžných úprav podle dat se počáteční přínos rychle vyčerpá. Oba texty se shodují, že rozhodování bez měřitelných ukazatelů vede k chybným závěrům.`,
      questions: [
        {
          id: qid(1),
          text: "V čem se oba texty shodují?",
          options: [
            "Že měření není potřeba.",
            "Že změny mají být vždy pomalé.",
            "Že rozhodování má být opřené o ukazatele.",
            "Že krátkodobý efekt nemá význam."
          ],
          correctOption: 2
        },
        {
          id: qid(2),
          text: "Jakou výhradu přidává Text B?",
          options: [
            "Že rychlé zavedení je vždy škodlivé.",
            "Že je potřeba průběžně upravovat postup podle dat.",
            "Že ukazatele nelze sledovat.",
            "Že změna má proběhnout jednorázově bez revize."
          ],
          correctOption: 1
        },
        {
          id: qid(3),
          text: "Které tvrzení je v rozporu s oběma texty?",
          options: [
            "Ukazatele pomáhají rozhodování.",
            "Data lze využít k průběžné úpravě postupu.",
            "Rozhodování bez měření je spolehlivé.",
            "Rychlost i kvalita implementace se mohou doplňovat."
          ],
          correctOption: 2
        }
      ]
    };
  }

  if (archetype === "conditionals") {
    return {
      id,
      title: `${topic} - Podmíněná logika`,
      passage: `Proces v oblasti ${topic} má tři kroky: registraci, ověření a finální schválení. Bez registrace nelze pokračovat k ověření. Pokud účastník dokončí registraci, ale neprojde ověřením, vrací se na začátek. Jen účastníci, kteří projdou registrací i ověřením, mohou být finálně schváleni v řádném termínu.`,
      questions: [
        {
          id: qid(1),
          text: "Kdo může být schválen v řádném termínu?",
          options: [
            "Každý registrovaný účastník.",
            "Pouze účastník po registraci i ověření.",
            "Účastník bez registrace.",
            "Účastník, který přeskočí ověření."
          ],
          correctOption: 1
        },
        {
          id: qid(2),
          text: "Které tvrzení je nutně pravdivé?",
          options: [
            "Bez registrace lze přejít k ověření.",
            "Neúspěch v ověření neovlivní proces.",
            "Registrace je podmínkou pro ověření.",
            "Řádný termín nevyžaduje ověření."
          ],
          correctOption: 2
        },
        {
          id: qid(3),
          text: "Které tvrzení je v rozporu s textem?",
          options: [
            "Proces má tři kroky.",
            "Po neúspěchu v ověření se účastník vrací na začátek.",
            "Bez registrace není možné ověřování.",
            "Finální schválení je možné i bez ověření."
          ],
          correctOption: 3
        }
      ]
    };
  }

  if (archetype === "relative_absolute") {
    return {
      id,
      title: `${topic} - Relativní vs. absolutní změna`,
      passage: `Tým porovnal tři podsložky programu ${topic}. První složka vzrostla o 14 %, druhá o 6 % a třetí o 11 %. Největší absolutní přínos však měla druhá složka, protože vycházela z největší základny. Zpráva proto upozorňuje, že procentní změna sama o sobě nestačí pro určení celkového dopadu.`,
      questions: [
        {
          id: qid(1),
          text: "Které tvrzení je v souladu s textem?",
          options: [
            "Největší procentní růst měl i největší absolutní dopad.",
            "Druhá složka měla největší absolutní přínos.",
            "Třetí složka měla nulovou změnu.",
            "Procenta a absolutní dopad jsou zaměnitelné."
          ],
          correctOption: 1
        },
        {
          id: qid(2),
          text: "Které tvrzení je v rozporu s textem?",
          options: [
            "První složka vzrostla dvouciferně.",
            "Druhá složka vycházela z velké základny.",
            "Procentní změna vždy stačí k určení dopadu.",
            "Zpráva rozlišuje relativní a absolutní efekt."
          ],
          correctOption: 2
        },
        {
          id: qid(3),
          text: "Jaké metodické pravidlo text doporučuje?",
          options: [
            "Vyhodnocovat jen procentní změnu.",
            "Oddělovat relativní změnu od absolutního dopadu.",
            "Ignorovat výchozí hodnotu.",
            "Sledovat jen nejmenší složku."
          ],
          correctOption: 1
        }
      ]
    };
  }

  if (archetype === "chronology") {
    return {
      id,
      title: `${topic} - Pořadí kroků`,
      passage: `Projekt v oblasti ${topic} měl fáze: návrh, pilot, revize, ostré spuštění a vyhodnocení. Revize proběhla až po pilotu. Ostré spuštění začalo po dokončení revize. Vyhodnocení následovalo po uzavření ostrého provozu.`,
      questions: [
        {
          id: qid(1),
          text: "Co následovalo bezprostředně po pilotu?",
          options: ["Vyhodnocení", "Revize", "Návrh", "Ostré spuštění"],
          correctOption: 1
        },
        {
          id: qid(2),
          text: "Které tvrzení je v souladu s textem?",
          options: [
            "Ostré spuštění předcházelo revizi.",
            "Vyhodnocení proběhlo po ostrém provozu.",
            "Pilot proběhl až po vyhodnocení.",
            "Návrh byl poslední fáze."
          ],
          correctOption: 1
        },
        {
          id: qid(3),
          text: "Které tvrzení je v rozporu s textem?",
          options: [
            "Projekt obsahoval pět fází.",
            "Revize následovala po pilotu.",
            "Vyhodnocení předcházelo ostrému spuštění.",
            "Návrh byl úvodní fáze."
          ],
          correctOption: 2
        }
      ]
    };
  }

  if (archetype === "assumption") {
    return {
      id,
      title: `${topic} - Skrytý předpoklad`,
      passage: `Vedení tvrdí, že zvýšení kapacity služby v oblasti ${topic} sníží čekací dobu. Kritici upozorňují, že bez změny pravidel přidělování termínů se efekt může ztratit. Obě strany se odkazují na data z různých regionů, které se však liší poptávkou i dostupností personálu.`,
      questions: [
        {
          id: qid(1),
          text: "Jaký předpoklad používá tvrzení vedení?",
          options: [
            "Že vyšší kapacita ovlivní čekání i při stejných pravidlech.",
            "Že regiony mají identickou poptávku.",
            "Že personál není důležitý.",
            "Že data z regionů nelze porovnávat."
          ],
          correctOption: 0
        },
        {
          id: qid(2),
          text: "Proč je podle textu potřeba opatrnost při přenosu závěrů?",
          options: [
            "Regiony se liší podmínkami, které ovlivňují výsledek.",
            "Všechna data jsou neplatná.",
            "Nikde není evidována čekací doba.",
            "Pravidla přidělování neexistují."
          ],
          correctOption: 0
        },
        {
          id: qid(3),
          text: "Které tvrzení je v rozporu s textem?",
          options: [
            "Kritici zdůrazňují roli pravidel přidělování.",
            "Obě strany používají data.",
            "Regiony mají odlišné podmínky.",
            "Text tvrdí, že kontext regionu je nepodstatný."
          ],
          correctOption: 3
        }
      ]
    };
  }

  if (archetype === "data_interpretation") {
    return {
      id,
      title: `${topic} - Interpretace trendu`,
      passage: `Sledování programu ${topic} mělo tři období. V prvním období rostl počet uživatelů i celkové náklady. Ve druhém období počet uživatelů stagnoval, ale náklady klesaly díky úpravě procesů. Ve třetím období počet uživatelů opět rostl, zatímco náklady na jednoho uživatele dále klesly.`,
      questions: [
        {
          id: qid(1),
          text: "V kterém období náklady klesaly při stagnujícím počtu uživatelů?",
          options: ["V prvním období", "Ve druhém období", "Ve třetím období", "V žádném období"],
          correctOption: 1
        },
        {
          id: qid(2),
          text: "Které tvrzení je v souladu s textem?",
          options: [
            "Ve třetím období rostly náklady na uživatele.",
            "Ve druhém období náklady neklesaly.",
            "Ve třetím období pokračoval pokles nákladů na uživatele.",
            "Počet uživatelů nikdy nerostl."
          ],
          correctOption: 2
        },
        {
          id: qid(3),
          text: "Které tvrzení je v rozporu s textem?",
          options: [
            "První období mělo růst uživatelů i nákladů.",
            "Druhé období přineslo procesní úspory.",
            "Třetí období mělo stagnaci uživatelů.",
            "Program měl tři sledovaná období."
          ],
          correctOption: 2
        }
      ]
    };
  }

  if (archetype === "best_explanation") {
    return {
      id,
      title: `${topic} - Nejlepší vysvětlení`,
      passage: `Po úpravě procesu v oblasti ${topic} se celkový výkon zlepšil o 9 %. Současně byla rozšířena metodická podpora týmů a zpřesněna interní pravidla. Největší zlepšení nastalo v týmech, které dříve měly nejvyšší rozkolísanost výsledků. Autoři zprávy proto považují kombinaci jasnějších pravidel a podpory za hlavní vysvětlení změny.`,
      questions: [
        {
          id: qid(1),
          text: "Jaké vysvětlení text preferuje?",
          options: [
            "Náhodný výkyv bez souvislosti s opatřeními.",
            "Kombinaci jasnějších pravidel a podpory týmů.",
            "Pouze jednorázové zvýšení rozpočtu.",
            "Vliv externího faktoru, který text nezmiňuje."
          ],
          correctOption: 1
        },
        {
          id: qid(2),
          text: "Které tvrzení je v rozporu s textem?",
          options: [
            "Největší zlepšení bylo u dříve rozkolísaných týmů.",
            "Výkon se po úpravě zlepšil.",
            "Zpráva neuvádí žádné možné vysvětlení.",
            "Byla rozšířena metodická podpora."
          ],
          correctOption: 2
        },
        {
          id: qid(3),
          text: "Co text naznačuje o roli podpory?",
          options: [
            "Že je irelevantní.",
            "Že mohla být důležitá hlavně tam, kde byly výsledky nestabilní.",
            "Že se týká jen administrativy.",
            "Že nahradí všechna pravidla."
          ],
          correctOption: 1
        }
      ]
    };
  }

  return {
    id,
    title: `${topic} - Co z textu nevyplývá`,
    passage: `Instituce spustila nový režim pro oblast ${topic}. V prvních týdnech vzrostl počet podaných žádostí i počet nedokončených podání. Analýza ukázala, že nejvíce chyb vzniká ve fázi ověření údajů. Po úpravě instrukcí se míra dokončení zlepšila, avšak nedosáhla původně plánované úrovně.`,
    questions: [
      {
        id: qid(1),
        text: "Které tvrzení z textu nevyplývá?",
        options: [
          "Počet podaných žádostí po spuštění vzrostl.",
          "Po úpravě instrukcí se dokončování zlepšilo.",
          "Nejvíce chyb bylo ve fázi ověření údajů.",
          "Po úpravě instrukcí byla překonána plánovaná úroveň dokončení."
        ],
        correctOption: 3
      },
      {
        id: qid(2),
        text: "Která část procesu byla podle textu nejproblematičtější?",
        options: ["Závěrečné odeslání", "Úvodní registrace", "Ověření údajů", "Export potvrzení"],
        correctOption: 2
      },
      {
        id: qid(3),
        text: "Které tvrzení je v souladu s textem?",
        options: [
          "Po úpravě instrukcí došlo ke zlepšení, ale ne k úplnému cíli.",
          "Počet žádostí po spuštění klesl.",
          "Chyby nesouvisely s ověřením údajů.",
          "Instituce režim po týdnu zrušila."
        ],
        correctOption: 0
      }
    ]
  };
}

for (let pack = 3; pack <= 10; pack += 1) {
  const start = (pack - 1) * 10 + 1;
  const end = pack * 10;
  const modules = [];

  for (let idNum = start; idNum <= end; idNum += 1) {
    const archetype = archetypes[(idNum - 1) % archetypes.length];
    const topic = themes[(idNum - 1) % themes.length];
    modules.push(makeModule(idNum, archetype, topic));
  }

  const packNo = String(pack).padStart(2, "0");
  const varName = `modulesPack${packNo}`;
  const filePath = path.join(contentDir, `modules-pack-${packNo}.ts`);
  const encodedJson = escapeUnicode(JSON.stringify(modules, null, 2));
  const content = `import type { Module } from "../../types";\n\nexport const ${varName}: Module[] = ${encodedJson};\n`;
  fs.writeFileSync(filePath, content, "utf8");
  console.log("rewrote", path.basename(filePath));
}
