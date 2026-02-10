import type { Module } from "../../types";

export const modulesPack01: Module[] = [
  {
    id: "module-001",
    title: "Městská doprava - Inference",
    passage:
      "Město zavedlo tři změny současně: vyhrazené pruhy pro autobusy, preference na semaforech a nový tarif s denním stropem. Po šesti měsících se průměrná doba cesty autobusem ve špičce zkrátila o 11 %, ale počet cestujících vzrostl jen o 3 %. Analytici upozorňují, že část lidí začala jezdit mimo špičku, což samotný průměrný údaj maskuje. Zároveň se ukázalo, že největší zlepšení nastalo na linkách s nejvyšší nepravidelností.",
    questions: [
      {
        id: "module-001-q1",
        text: "Který závěr nejlépe vyplývá z textu?",
        options: [
          "Zkrácení cestovní doby automaticky znamená stejný růst poptávky.",
          "Průměrná hodnota bez rozdělení podle času může zkreslovat realitu.",
          "Největší efekt nastal na linkách, které už byly stabilní.",
          "Tarifní změna byla jedinou příčinou všech pozorovaných změn.",
        ],
        correctOption: 1,
      },
      {
        id: "module-001-q2",
        text: "Které tvrzení je v rozporu s textem?",
        options: [
          "Byly zavedeny tři změny najednou.",
          "Doba cesty ve špičce se zkrátila.",
          "Počet cestujících vzrostl dvouciferným tempem.",
          "Největší zlepšení bylo na nepravidelných linkách.",
        ],
        correctOption: 2,
      },
      {
        id: "module-001-q3",
        text: "Na co text klade největší důraz?",
        options: [
          "Na to, že průměry je vhodné doplnit detailnější analýzou.",
          "Na historický vývoj městské dopravy v Evropě.",
          "Na personální spory mezi dopravním podnikem a radnicí.",
          "Na stavební parametry autobusových zastávek.",
        ],
        correctOption: 0,
      },
    ],
  },
  {
    id: "module-002",
    title: "Veřejné knihovny - Nekonzistentní věta",
    passage:
      "1) Knihovny v regionu prodloužily otevírací dobu ve všedních dnech. 2) Současně zavedly rezervaci studoven přes aplikaci, aby omezily fronty. 3) První měsíce ukázaly vyšší návštěvnost odpoledne i večer. 4) Z toho plyne, že digitalizace služeb vždy snižuje zájem o fyzickou návštěvu knihovny. 5) Vedení proto hodnotí úspěch změn podle obsazenosti studoven a dostupnosti personálu.",
    questions: [
      {
        id: "module-002-q1",
        text: "Která věta je nekonzistentní se zbytkem textu?",
        options: ["Věta 2", "Věta 3", "Věta 4", "Věta 5"],
        correctOption: 2,
      },
      {
        id: "module-002-q2",
        text: "Které tvrzení z textu vyplývá?",
        options: [
          "Rezervační aplikace byla zavedena kvůli zvýšení sankcí za zpoždění.",
          "Po změnách návštěvnost v pozdějších hodinách narostla.",
          "Knihovny zkrátily provoz ve všedních dnech.",
          "Vedení hodnotí úspěch pouze podle počtu nových titulů.",
        ],
        correctOption: 1,
      },
      {
        id: "module-002-q3",
        text: "Jaké měřítko úspěchu text výslovně uvádí?",
        options: [
          "Obsazenost studoven a dostupnost personálu.",
          "Počet vyřazených knih ročně.",
          "Počet kulturních akcí v okolních obcích.",
          "Změnu cen energií.",
        ],
        correctOption: 0,
      },
    ],
  },
  {
    id: "module-003",
    title: "Středoškolská výuka - Srovnání dvou přístupů",
    passage:
      "Škola testovala dvě verze semináře. Varianta A stavěla na krátkých týdenních úkolech a průběžné zpětné vazbě. Varianta B měla méně úkolů, ale delší závěrečný projekt. U varianty A se snížila míra odkládání práce, u varianty B studenti častěji hlásili hlubší porozumění tématu. Vedení školy proto řeší, zda je cílem stabilní pracovní návyk, nebo maximální hloubka výstupu.",
    questions: [
      {
        id: "module-003-q1",
        text: "V čem se varianty nejvýrazněji lišily?",
        options: [
          "V počtu učitelů zapojených do výuky.",
          "V tom, zda preferují průběžnou disciplínu, nebo hloubku závěrečného výstupu.",
          "V tom, že jedna varianta neobsahovala žádné hodnocení.",
          "V povinné docházce na ranní konzultace.",
        ],
        correctOption: 1,
      },
      {
        id: "module-003-q2",
        text: "Které tvrzení je v rozporu s textem?",
        options: [
          "U varianty A klesalo odkládání práce.",
          "U varianty B studenti častěji uváděli hlubší porozumění.",
          "Obě varianty měly stejný typ průběžných úkolů.",
          "Vedení řeší volbu mezi dvěma legitimními cíli.",
        ],
        correctOption: 2,
      },
      {
        id: "module-003-q3",
        text: "Jaký typ rozhodnutí text popisuje?",
        options: [
          "Rozhodnutí mezi krátkodobým a dlouhodobým cílem bez dat.",
          "Rozhodnutí mezi dvěma přístupy s odlišnými přínosy.",
          "Rozhodnutí vynucené technickou poruchou systému.",
          "Rozhodnutí založené pouze na finančních nákladech.",
        ],
        correctOption: 1,
      },
    ],
  },
  {
    id: "module-004",
    title: "Energetika - Číselná interpretace",
    passage:
      "Podnik sledoval spotřebu elektřiny ve třech halách. Hala A snížila spotřebu o 8 %, hala B o 3 % a hala C o 12 %. Nejvyšší absolutní úsporu však vytvořila hala B, protože původně měla výrazně vyšší odběr než ostatní. Vedení proto upozornilo, že procentní změna a absolutní úspora nejsou totéž a je nutné hodnotit obojí současně.",
    questions: [
      {
        id: "module-004-q1",
        text: "Které tvrzení nejlépe odpovídá textu?",
        options: [
          "Největší procentní pokles vždy znamená i nejvyšší absolutní úsporu.",
          "Hala B měla největší absolutní úsporu navzdory nižšímu procentnímu poklesu.",
          "Hala A i C měly stejný původní odběr.",
          "Procentní změny byly ve všech halách stejné.",
        ],
        correctOption: 1,
      },
      {
        id: "module-004-q2",
        text: "Které tvrzení je v rozporu s textem?",
        options: [
          "Hala C měla nejvyšší procentní pokles.",
          "Hala B měla nejvyšší absolutní úsporu.",
          "Vedení doporučuje sledovat jen procenta.",
          "Původní velikost odběru ovlivňuje absolutní úsporu.",
        ],
        correctOption: 2,
      },
      {
        id: "module-004-q3",
        text: "Jakou hlavní metodickou chybu text varuje?",
        options: [
          "Záměnu procentní změny za absolutní efekt.",
          "Záměnu měsíčních a ročních dat.",
          "Porovnávání dat z různých států.",
          "Používání mediánu místo průměru.",
        ],
        correctOption: 0,
      },
    ],
  },
  {
    id: "module-005",
    title: "Zdravotní prevence - Podmíněná logika",
    passage:
      "Program prevence má tři kroky: vstupní screening, konzultaci a kontrolu po šesti týdnech. Pokud účastník vynechá screening, nemůže být zařazen do konzultace. Pokud absolvuje screening, ale vynechá konzultaci, kontrola se odkládá. Jen účastníci, kteří dokončí první dva kroky, mohou být vyhodnoceni ve standardním termínu.",
    questions: [
      {
        id: "module-005-q1",
        text: "Kdy může být účastník vyhodnocen ve standardním termínu?",
        options: [
          "Stačí dokončit screening.",
          "Musí dokončit screening i konzultaci.",
          "Stačí absolvovat jen závěrečnou kontrolu.",
          "Stačí se registrovat do programu.",
        ],
        correctOption: 1,
      },
      {
        id: "module-005-q2",
        text: "Které tvrzení je nutně pravdivé?",
        options: [
          "Každý registrovaný účastník absolvuje konzultaci.",
          "Bez screeningu není možné absolvovat konzultaci.",
          "Vynechání konzultace nemá vliv na termín kontroly.",
          "Kontrola vždy proběhne přesně po šesti týdnech.",
        ],
        correctOption: 1,
      },
      {
        id: "module-005-q3",
        text: "Které tvrzení je v rozporu s textem?",
        options: [
          "Vynechání konzultace může odložit kontrolu.",
          "Screening je podmínkou pro konzultaci.",
          "Vyhodnocení ve standardním termínu vyžaduje dokončení prvních dvou kroků.",
          "Konzultaci lze absolvovat i bez screeningu.",
        ],
        correctOption: 3,
      },
    ],
  },
  {
    id: "module-006",
    title: "Kulturní granty - Pořadí událostí",
    passage:
      "Komise nejprve zveřejnila výzvu, poté přijímala žádosti a až následně prováděla formální kontrolu. Teprve po formální kontrole začalo odborné hodnocení. Některé projekty byly vyřazeny před odborným hodnocením kvůli chybějícím přílohám. Vyhlášení výsledků proběhlo až po uzavření odvolací lhůty.",
    questions: [
      {
        id: "module-006-q1",
        text: "Která událost nastala bezprostředně před odborným hodnocením?",
        options: [
          "Zveřejnění výzvy.",
          "Formální kontrola žádostí.",
          "Vyhlášení výsledků.",
          "Uzavření odvolací lhůty.",
        ],
        correctOption: 1,
      },
      {
        id: "module-006-q2",
        text: "Které tvrzení je v souladu s textem?",
        options: [
          "Odvolací lhůta začala po vyhlášení výsledků.",
          "Všechny projekty prošly odborným hodnocením.",
          "Některé projekty byly vyřazeny ještě před odborným hodnocením.",
          "Formální kontrola proběhla před příjmem žádostí.",
        ],
        correctOption: 2,
      },
      {
        id: "module-006-q3",
        text: "Které tvrzení je v rozporu s textem?",
        options: [
          "Výzva předcházela příjmu žádostí.",
          "Výsledky byly vyhlášeny před uzavřením odvolací lhůty.",
          "Formální kontrola předcházela odbornému hodnocení.",
          "Některé žádosti neprošly kvůli chybějícím přílohám.",
        ],
        correctOption: 1,
      },
    ],
  },
  {
    id: "module-007",
    title: "Pracovní trh - Dvě perspektivy",
    passage:
      "Text A tvrdí, že kratší pracovní týden zvyšuje produktivitu díky nižšímu vyčerpání. Text B připouští tento efekt, ale varuje před nerovnoměrným dopadem mezi profesemi, kde je směnný provoz. Oba texty se shodují, že bez změn v organizaci práce nelze očekávat stejný výsledek ve všech odvětvích.",
    questions: [
      {
        id: "module-007-q1",
        text: "V čem se texty shodují?",
        options: [
          "Že kratší týden funguje stejně ve všech odvětvích.",
          "Že klíčová je organizace práce, ne jen samotné zkrácení.",
          "Že směnný provoz je vždy efektivnější.",
          "Že produktivita není měřitelná.",
        ],
        correctOption: 1,
      },
      {
        id: "module-007-q2",
        text: "Jakou výhradu přidává Text B?",
        options: [
          "Že kratší týden je právně nemožný.",
          "Že dopad může být různý podle typu profese.",
          "Že únava zaměstnanců neexistuje.",
          "Že produktivita je vždy stejná bez ohledu na směny.",
        ],
        correctOption: 1,
      },
      {
        id: "module-007-q3",
        text: "Které tvrzení je v rozporu s oběma texty?",
        options: [
          "Výsledek závisí i na organizačním nastavení.",
          "Odvětví se mohou v dopadech lišit.",
          "Zkrácení samo o sobě automaticky garantuje stejný výsledek všude.",
          "Text A zdůrazňuje roli únavy.",
        ],
        correctOption: 2,
      },
    ],
  },
  {
    id: "module-008",
    title: "Muzejní návštěvnost - Práce s grafem (slovní popis)",
    passage:
      "Muzeum porovnalo tři období. V prvním období rostla návštěvnost i tržby. Ve druhém období návštěvnost stagnovala, ale tržby dále rostly díky změně cenové struktury vstupného. Ve třetím období návštěvnost opět rostla, avšak průměrná útrata na návštěvníka klesla kvůli vyššímu podílu školních skupin.",
    questions: [
      {
        id: "module-008-q1",
        text: "Kdy rostly tržby bez růstu návštěvnosti?",
        options: [
          "V prvním období.",
          "Ve druhém období.",
          "Ve třetím období.",
          "V žádném období.",
        ],
        correctOption: 1,
      },
      {
        id: "module-008-q2",
        text: "Co vysvětluje pokles průměrné útraty ve třetím období?",
        options: [
          "Nižší ceny energií.",
          "Vyšší podíl školních skupin.",
          "Uzavření části expozice.",
          "Zrušení online prodeje.",
        ],
        correctOption: 1,
      },
      {
        id: "module-008-q3",
        text: "Které tvrzení je v rozporu s textem?",
        options: [
          "Ve druhém období tržby rostly i při stagnující návštěvnosti.",
          "V prvním období rostla návštěvnost i tržby.",
          "Ve třetím období rostla návštěvnost i průměrná útrata na osobu.",
          "Cenová struktura ovlivnila vývoj tržeb.",
        ],
        correctOption: 2,
      },
    ],
  },
  {
    id: "module-009",
    title: "Městský park - Rozpoznání předpokladu",
    passage:
      "Radnice tvrdí, že rozšíření osvětlení v parku sníží večerní vandalismus. Opozice namítá, že bez zvýšené přítomnosti hlídek se efekt neprojeví. Obě strany se opírají o data z jiných měst, ale každé z nich mělo odlišnou hustotu provozu a jinou dostupnost noční dopravy.",
    questions: [
      {
        id: "module-009-q1",
        text: "Jaký skrytý předpoklad používá tvrzení radnice?",
        options: [
          "Že osvětlení ovlivňuje chování v parku i bez dalších zásahů.",
          "Že noční doprava je v každém městě stejná.",
          "Že vandalismus nelze měřit.",
          "Že opozice nepoužívá žádná data.",
        ],
        correctOption: 0,
      },
      {
        id: "module-009-q2",
        text: "Proč text varuje před přímým přenosem závěrů mezi městy?",
        options: [
          "Protože všechna města mají identické podmínky.",
          "Protože se liší klíčové podmínky, které mohou výsledek změnit.",
          "Protože data z jiných měst jsou vždy neplatná.",
          "Protože téma vandalismu je čistě subjektivní.",
        ],
        correctOption: 1,
      },
      {
        id: "module-009-q3",
        text: "Které tvrzení je v rozporu s textem?",
        options: [
          "Obě strany používají data z jiných měst.",
          "Města se liší hustotou provozu a noční dopravou.",
          "Text tvrdí, že kontext jednotlivých měst není podstatný.",
          "Opozice zdůrazňuje i roli hlídek.",
        ],
        correctOption: 2,
      },
    ],
  },
  {
    id: "module-010",
    title: "Digitální služby - Co z textu nevyplývá",
    passage:
      "Úřad spustil nový portál pro podávání žádostí. V prvních týdnech prudce vzrostl počet online podání, současně ale narostl i počet nedokončených formulářů. Analýza ukázala, že nejčastější problém nastává v kroku ověření identity. Po úpravě instrukcí se míra dokončení zlepšila, i když ne na původně očekávanou úroveň.",
    questions: [
      {
        id: "module-010-q1",
        text: "Které tvrzení z textu nevyplývá?",
        options: [
          "Počet online podání po spuštění portálu vzrostl.",
          "Krok ověření identity byl častým zdrojem nedokončení.",
          "Po úpravě instrukcí došlo ke zlepšení dokončování formulářů.",
          "Po úpravě instrukcí byla překonána původně očekávaná úroveň.",
        ],
        correctOption: 3,
      },
      {
        id: "module-010-q2",
        text: "Který problém text identifikuje jako nejčastější?",
        options: [
          "Výběr typu žádosti na úvodní stránce.",
          "Nahrávání příloh v posledním kroku.",
          "Ověření identity.",
          "Platba správního poplatku.",
        ],
        correctOption: 2,
      },
      {
        id: "module-010-q3",
        text: "Které tvrzení je v souladu s textem?",
        options: [
          "Počet nedokončených formulářů po spuštění klesl.",
          "Úprava instrukcí zcela odstranila problém.",
          "I po zlepšení nebyla dosažena očekávaná úroveň dokončení.",
          "Portál neovlivnil počet online podání.",
        ],
        correctOption: 2,
      },
    ],
  },
];
