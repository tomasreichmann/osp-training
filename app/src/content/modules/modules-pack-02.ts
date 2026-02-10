import type { Module } from "../../types";

export const modulesPack02: Module[] = [
  {
    id: "module-011",
    title: "Středoškolská výuka - Co z textu vyplývá",
    passage:
      "Škola zavedla povinné konzultační hodiny před odevzdáním seminárních prací. V prvním pololetí vzrostl podíl prací odevzdaných včas z 62 % na 79 %. Zároveň ale učitelé hlásili vyšší časovou zátěž v období před termíny. Vedení proto uvažuje o tom, že část konzultací přesune do skupinového režimu, aby snížilo individuální přetížení.",
    questions: [
      {
        id: "module-011-q1",
        text: "Které tvrzení nejlépe vyplývá z textu?",
        options: [
          "Povinné konzultace zhoršily včasné odevzdávání prací.",
          "Opatření přineslo zlepšení, ale zároveň vytvořilo nový organizační problém.",
          "Učitelé nebyli do konzultací zapojeni.",
          "Vedení zruší konzultace bez náhrady."
        ],
        correctOption: 1
      },
      {
        id: "module-011-q2",
        text: "Které tvrzení je v rozporu s textem?",
        options: [
          "Podíl včasných odevzdání se zvýšil.",
          "Učitelé hlásili vyšší zátěž před termíny.",
          "Vedení uvažuje o skupinových konzultacích.",
          "Včasné odevzdávání kleslo pod původní hodnotu."
        ],
        correctOption: 3
      },
      {
        id: "module-011-q3",
        text: "Jaký cíl má navrhovaná změna konzultací?",
        options: [
          "Snížit individuální přetížení učitelů.",
          "Zvýšit počet domácích úkolů.",
          "Nahradit seminární práce testy.",
          "Omezit počet studentů v ročníku."
        ],
        correctOption: 0
      }
    ]
  },
  {
    id: "module-012",
    title: "Městská správa - Nekonzistentní věta",
    passage:
      "1) Radnice zveřejnila nový plán údržby chodníků podle rizikovosti úseků. 2) Úseky u škol a nemocnic dostaly vyšší prioritu než okrajové části. 3) Součástí plánu je i veřejný harmonogram zásahů, aby šla kontrolovat plnění. 4) Z toho jasně plyne, že transparentní harmonogram vždy zvyšuje náklady bez jakéhokoli přínosu. 5) První zimní sezóna ukázala méně stížností na neudržované kritické trasy.",
    questions: [
      {
        id: "module-012-q1",
        text: "Která věta je nekonzistentní se zbytkem textu?",
        options: ["Věta 2", "Věta 3", "Věta 4", "Věta 5"],
        correctOption: 2
      },
      {
        id: "module-012-q2",
        text: "Který výsledek text uvádí po první sezóně?",
        options: [
          "Nárůst stížností na kritické trasy.",
          "Méně stížností na neudržované kritické trasy.",
          "Zrušení prioritizace úseků.",
          "Přesun všech zásahů na okraj města."
        ],
        correctOption: 1
      },
      {
        id: "module-012-q3",
        text: "Které tvrzení vyplývá z textu?",
        options: [
          "Prioritizace byla nastavena náhodně.",
          "Plán rozlišuje úseky podle rizikovosti.",
          "Harmonogram není veřejný.",
          "Kritické úseky byly bez zásahů."
        ],
        correctOption: 1
      }
    ]
  },
  {
    id: "module-013",
    title: "Univerzitní semináře - Dvě stanoviska",
    passage:
      "Text A tvrdí, že anonymní hodnocení seminářů zvyšuje otevřenost zpětné vazby. Text B souhlasí, ale upozorňuje, že bez následného vysvětlení metody mohou výsledky vést k chybným závěrům o kvalitě výuky. Oba texty se shodují, že samotná čísla nejsou dostatečná bez kvalitativního komentáře.",
    questions: [
      {
        id: "module-013-q1",
        text: "Na čem se oba texty shodují?",
        options: [
          "Že anonymita je vždy škodlivá.",
          "Že číselné hodnocení má být doplněno kontextem.",
          "Že komentáře studentů je nutné zrušit.",
          "Že výsledky hodnocení nemají žádnou hodnotu."
        ],
        correctOption: 1
      },
      {
        id: "module-013-q2",
        text: "Jakou výhradu přidává Text B?",
        options: [
          "Že anonymita brání sběru dat.",
          "Že bez vysvětlení metody lze data chybně interpretovat.",
          "Že semináře nelze hodnotit vůbec.",
          "Že je lepší hodnotit pouze docházku."
        ],
        correctOption: 1
      },
      {
        id: "module-013-q3",
        text: "Které tvrzení je v rozporu s oběma texty?",
        options: [
          "Kvalitativní komentář může být užitečný.",
          "Čísla bez kontextu mohou být zavádějící.",
          "Anonymní hodnocení samo o sobě vždy stačí.",
          "Metodika sběru dat ovlivňuje interpretaci."
        ],
        correctOption: 2
      }
    ]
  },
  {
    id: "module-014",
    title: "Digitální hygiena - Podmínky a důsledky",
    passage:
      "Program digitální hygieny doporučuje tři kroky: vypnutí notifikací, časové bloky pro práci a večerní omezení sociálních sítí. Účastník je označen jako „stabilní“ jen pokud dodrží alespoň první dva kroky po dobu čtyř týdnů. Pokud vynechá časové bloky, ale drží ostatní pravidla, zůstává ve skupině „částečné plnění“. Jen skupina „stabilní“ vstupuje do finální evaluace dopadu na soustředění.",
    questions: [
      {
        id: "module-014-q1",
        text: "Kdo vstupuje do finální evaluace?",
        options: [
          "Každý účastník po jednom týdnu.",
          "Jen skupina „stabilní“.",
          "Jen účastníci, kteří plní večerní omezení.",
          "Pouze účastníci ve skupině „částečné plnění“."
        ],
        correctOption: 1
      },
      {
        id: "module-014-q2",
        text: "Které tvrzení je nutně pravdivé?",
        options: [
          "Bez časových bloků nelze být ve skupině „stabilní“.",
          "Večerní omezení je jedinou podmínkou stability.",
          "Každý účastník se dostane do evaluace.",
          "Skupina „částečné plnění“ se nevyhodnocuje vůbec."
        ],
        correctOption: 0
      },
      {
        id: "module-014-q3",
        text: "Které tvrzení je v rozporu s textem?",
        options: [
          "Stabilita vyžaduje minimálně první dva kroky.",
          "Skupina „stabilní“ se vyhodnocuje ve finále.",
          "Vynechání časových bloků může vést do „částečného plnění“.",
          "Stabilita je definována splněním libovolného jednoho kroku."
        ],
        correctOption: 3
      }
    ]
  },
  {
    id: "module-015",
    title: "Univerzitní rozpočet - Interpretace tabulky (slovní)",
    passage:
      "Fakulta porovnala tři položky: stipendia, laboratorní vybavení a externí výuku. Stipendia meziročně vzrostla o 6 %, laboratorní vybavení kleslo o 4 % a externí výuka vzrostla o 12 %. Největší absolutní nárůst výdajů ale nastal u stipendií, protože šlo o největší položku rozpočtu už v předchozím roce. Děkanát proto upozorňuje, že procentní růst a absolutní dopad je nutné oddělovat.",
    questions: [
      {
        id: "module-015-q1",
        text: "Které tvrzení odpovídá textu?",
        options: [
          "Nejvyšší procentní růst vždy znamená nejvyšší absolutní dopad.",
          "Největší absolutní nárůst byl u stipendií.",
          "Laboratorní vybavení meziročně rostlo.",
          "Externí výuka byla jediná položka s růstem."
        ],
        correctOption: 1
      },
      {
        id: "module-015-q2",
        text: "Které tvrzení je v rozporu s textem?",
        options: [
          "Stipendia vzrostla o 6 %.",
          "Laboratorní vybavení kleslo o 4 %.",
          "Externí výuka vzrostla o 12 %.",
          "Největší absolutní nárůst měl segment s nejvyšším procentem."
        ],
        correctOption: 3
      },
      {
        id: "module-015-q3",
        text: "Jaké metodické doporučení text dává?",
        options: [
          "Hodnotit jen procentní změnu bez kontextu.",
          "Rozlišovat relativní a absolutní změny.",
          "Sledovat pouze nejmenší rozpočtové položky.",
          "Ignorovat meziroční data."
        ],
        correctOption: 1
      }
    ]
  },
  {
    id: "module-016",
    title: "Výzkumný projekt - Pořadí kroků",
    passage:
      "Projekt měl pět fází: návrh metodiky, pilotní sběr dat, revize nástroje, hlavní sběr dat a interpretace výsledků. Revize nástroje proběhla až po pilotním sběru. Hlavní sběr dat byl spuštěn teprve po dokončení revize. Interpretace začala po uzavření hlavního sběru, nikoli dříve.",
    questions: [
      {
        id: "module-016-q1",
        text: "Co následovalo bezprostředně po pilotním sběru dat?",
        options: [
          "Interpretace výsledků.",
          "Revize nástroje.",
          "Návrh metodiky.",
          "Zahájení hlavního sběru."
        ],
        correctOption: 1
      },
      {
        id: "module-016-q2",
        text: "Které tvrzení je v souladu s textem?",
        options: [
          "Hlavní sběr začal před revizí nástroje.",
          "Interpretace začala až po uzavření hlavního sběru.",
          "Pilotní sběr proběhl po interpretaci.",
          "Návrh metodiky následoval po pilotu."
        ],
        correctOption: 1
      },
      {
        id: "module-016-q3",
        text: "Které tvrzení je v rozporu s textem?",
        options: [
          "Revize přišla po pilotním sběru.",
          "Hlavní sběr byl navázán na revizi.",
          "Interpretace předcházela hlavnímu sběru.",
          "Projekt měl pět fází."
        ],
        correctOption: 2
      }
    ]
  },
  {
    id: "module-017",
    title: "Městský park - Nejlepší vysvětlení",
    passage:
      "Po rekonstrukci parku vzrostla návštěvnost o 18 %. Současně město rozšířilo víkendové spojení MHD k parku a spustilo kulturní program na náměstí o dvě zastávky dál. Data ukazují, že největší růst návštěvnosti byl v časech po příjezdu posílených linek. Autoři zprávy proto považují dopravní dostupnost za klíčový faktor, i když připouštějí vliv dalších změn.",
    questions: [
      {
        id: "module-017-q1",
        text: "Jaké vysvětlení text preferuje?",
        options: [
          "Že hlavní roli hrála dopravní dostupnost.",
          "Že jediným faktorem byl kulturní program mimo park.",
          "Že návštěvnost vzrostla náhodně bez souvislosti s opatřeními.",
          "Že rekonstrukce neměla žádný vliv."
        ],
        correctOption: 0
      },
      {
        id: "module-017-q2",
        text: "Které tvrzení je v rozporu s textem?",
        options: [
          "Návštěvnost po rekonstrukci vzrostla.",
          "Největší růst byl po příjezdu posílených linek.",
          "Autoři připouštějí více vlivů.",
          "Zpráva označuje kulturní program za jedinou příčinu."
        ],
        correctOption: 3
      },
      {
        id: "module-017-q3",
        text: "Jak text pracuje s příčinami změny?",
        options: [
          "Uvádí jeden faktor jako pravděpodobně hlavní, ale nezavírá dveře dalším.",
          "Tvrdí, že příčiny nelze vůbec odhadovat.",
          "Výslovně odmítá vliv dopravy.",
          "Uvádí pouze ekonomické faktory."
        ],
        correctOption: 0
      }
    ]
  },
  {
    id: "module-018",
    title: "Kyberbezpečnost - Riziko a opatření",
    passage:
      "Firma zavedla dvoufaktorové ověření, povinné školení a simulované phishingové kampaně. Podíl kliknutí na podvodné odkazy klesl během tří měsíců z 21 % na 9 %. Bezpečnostní tým ale upozornil, že část uživatelů používá stejná hesla ve více službách. Proto navrhl doplnit správce hesel a cílené školení pro nejrizikovější skupiny.",
    questions: [
      {
        id: "module-018-q1",
        text: "Který problém text označuje jako přetrvávající?",
        options: [
          "Nedostatek simulovaných kampaní.",
          "Používání stejných hesel ve více službách.",
          "Absenci dvoufaktorového ověření.",
          "Nulové zapojení uživatelů do školení."
        ],
        correctOption: 1
      },
      {
        id: "module-018-q2",
        text: "Které tvrzení je v souladu s textem?",
        options: [
          "Kliknutí na podvodné odkazy po opatřeních narostlo.",
          "Bezpečnostní tým navrhl další kroky i po zlepšení výsledků.",
          "Firma zavedla pouze jeden typ opatření.",
          "Riziko bylo po třech měsících úplně odstraněno."
        ],
        correctOption: 1
      },
      {
        id: "module-018-q3",
        text: "Které tvrzení je v rozporu s textem?",
        options: [
          "Dvoufaktorové ověření bylo zavedeno.",
          "Podíl kliknutí klesl na jednocifernou hodnotu.",
          "Tým navrhl správce hesel.",
          "Po školení zůstala hodnota kliknutí na 21 %."
        ],
        correctOption: 3
      }
    ]
  },
  {
    id: "module-019",
    title: "Sociální služby - Data vs. dojem",
    passage:
      "Centrum krizové pomoci rozšířilo provoz do večerních hodin. Část pracovníků měla pocit, že večerní služba je málo využitá, protože během některých směn přišlo jen několik klientů. Měsíční data však ukázala, že právě ve večerních hodinách je nejvyšší podíl akutních případů a nejkratší čekací doba. Vedení proto rozhodlo službu zachovat a upravit rozpis personálu.",
    questions: [
      {
        id: "module-019-q1",
        text: "Jaký konflikt text popisuje?",
        options: [
          "Konflikt mezi měsíčními daty a dojmem ze jednotlivých směn.",
          "Konflikt mezi dvěma odděleními bez dat.",
          "Konflikt mezi cenou a dostupností energií.",
          "Konflikt mezi denním a nočním provozem nemocnice."
        ],
        correctOption: 0
      },
      {
        id: "module-019-q2",
        text: "Které tvrzení je v souladu s textem?",
        options: [
          "Večer byl nejnižší podíl akutních případů.",
          "Vedení večerní službu zrušilo.",
          "Večerní provoz měl podle dat významný přínos.",
          "Čekací doba ve večerních hodinách byla nejdelší."
        ],
        correctOption: 2
      },
      {
        id: "module-019-q3",
        text: "Které tvrzení je v rozporu s textem?",
        options: [
          "Někteří pracovníci vycházeli ze subjektivního dojmu.",
          "Měsíční přehled ukázal důležitost večerních směn.",
          "Vedení měnilo rozpis personálu.",
          "Rozhodnutí padlo bez ohledu na data."
        ],
        correctOption: 3
      }
    ]
  },
  {
    id: "module-020",
    title: "Finanční gramotnost - Logický důsledek",
    passage:
      "Kurz finanční gramotnosti učí tři pravidla: mít rezervu, sledovat celkovou cenu úvěru a oddělovat potřebné výdaje od impulzivních nákupů. Závěrečné cvičení ukázalo, že studenti dobře počítají splátku, ale hůře porovnávají nabídky s různými poplatky. Lektoři proto zařadili nový blok věnovaný RPSN a modelovým scénářům dlouhodobého zadlužení.",
    questions: [
      {
        id: "module-020-q1",
        text: "Jaký problém vedl k úpravě kurzu?",
        options: [
          "Studenti nezvládali základní aritmetiku splátky.",
          "Studenti hůře porovnávali nabídky s různými poplatky.",
          "Studenti odmítali pracovat se scénáři.",
          "Kurz neobsahoval téma rezervy."
        ],
        correctOption: 1
      },
      {
        id: "module-020-q2",
        text: "Které tvrzení vyplývá z textu?",
        options: [
          "Nový blok se zaměřuje na RPSN a dlouhodobé dopady dluhu.",
          "Lektoři odstranili téma celkové ceny úvěru.",
          "Kurz byl po cvičení zkrácen na polovinu.",
          "Studenti neuměli oddělit potřebné výdaje od impulzivních nákupů."
        ],
        correctOption: 0
      },
      {
        id: "module-020-q3",
        text: "Které tvrzení je v rozporu s textem?",
        options: [
          "Studenti dobře počítali splátku.",
          "Porovnání úvěrů s poplatky bylo slabší částí.",
          "Lektoři přidali blok k RPSN.",
          "Kurz po úpravě vypustil modelové scénáře."
        ],
        correctOption: 3
      }
    ]
  }
];

