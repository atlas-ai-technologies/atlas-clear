export const VERSION='2.0.0';
export const PRICE={value:'490',currency:'HUF',label:'490 Ft'};
export const TESTS=[
  {
    "id": "personality",
    "name": "Mi a te ritmusod?",
    "category": "Önismeret",
    "description": "Kapcsolódás, saját keretek és nyitottság: fedezd fel, mi támogat a mindennapokban.",
    "dimensions": [
      "Kapcsolódás",
      "Tervezettség",
      "Nyitottság"
    ],
    "minutes": "3–4",
    "icon": "◈",
    "questions": [
      {
        "id": "q1",
        "text": "Miből töltekezel egy sűrű nap után?",
        "options": [
          {
            "id": "a",
            "text": "Beszélgetek valakivel, akivel jól érzem magam.",
            "weights": [
              4,
              1,
              2
            ]
          },
          {
            "id": "b",
            "text": "Csendet és kiszámítható esti rutint keresek.",
            "weights": [
              1,
              4,
              1
            ]
          },
          {
            "id": "c",
            "text": "Kipróbálok valamit, ami kizökkent a megszokásból.",
            "weights": [
              1,
              0,
              4
            ]
          },
          {
            "id": "d",
            "text": "A saját tempómban pihenek, társaság nélkül.",
            "weights": [
              0,
              3,
              2
            ]
          }
        ]
      },
      {
        "id": "q2",
        "text": "Új feladatot kapsz. Mi segít elindulni?",
        "options": [
          {
            "id": "a",
            "text": "Másokkal együtt gondolkodom az első lépésen.",
            "weights": [
              4,
              1,
              2
            ]
          },
          {
            "id": "b",
            "text": "Átlátható lépésekre bontom a feladatot.",
            "weights": [
              1,
              4,
              1
            ]
          },
          {
            "id": "c",
            "text": "Kísérletezem egy még ki nem próbált módszerrel.",
            "weights": [
              1,
              0,
              4
            ]
          },
          {
            "id": "d",
            "text": "Előbb egyedül elmélyülök benne.",
            "weights": [
              0,
              3,
              2
            ]
          }
        ]
      },
      {
        "id": "q3",
        "text": "Milyen programhoz csatlakoznál szívesen?",
        "options": [
          {
            "id": "a",
            "text": "Nagyobb társasághoz, ahol új embereket is megismerhetek.",
            "weights": [
              4,
              1,
              2
            ]
          },
          {
            "id": "b",
            "text": "Egy-két ismerőshöz egy előre egyeztetett estére.",
            "weights": [
              1,
              4,
              1
            ]
          },
          {
            "id": "c",
            "text": "Egy szokatlan programhoz, amiben még nem volt részem.",
            "weights": [
              1,
              0,
              4
            ]
          },
          {
            "id": "d",
            "text": "Most inkább magamnak szerveznék nyugodt délutánt.",
            "weights": [
              0,
              3,
              2
            ]
          }
        ]
      },
      {
        "id": "q4",
        "text": "Ha váratlanul megváltozik a nap terve, mi segít?",
        "options": [
          {
            "id": "a",
            "text": "Megbeszélem valakivel, hogyan alakítsuk át.",
            "weights": [
              4,
              1,
              2
            ]
          },
          {
            "id": "b",
            "text": "Új sorrendet állítok fel a teendők között.",
            "weights": [
              1,
              4,
              1
            ]
          },
          {
            "id": "c",
            "text": "Kíváncsian figyelem, mit hoz a változás.",
            "weights": [
              1,
              0,
              4
            ]
          },
          {
            "id": "d",
            "text": "Kérek egy kis saját időt az átrendeződéshez.",
            "weights": [
              0,
              3,
              2
            ]
          }
        ]
      },
      {
        "id": "q5",
        "text": "Új, a tiédtől eltérő véleménnyel találkozol. Hogyan reagálsz?",
        "options": [
          {
            "id": "a",
            "text": "Szívesen beszélgetek róla az illetővel.",
            "weights": [
              4,
              1,
              2
            ]
          },
          {
            "id": "b",
            "text": "Összevetem azzal, amit már megalapozottnak tartok.",
            "weights": [
              1,
              4,
              1
            ]
          },
          {
            "id": "c",
            "text": "Tovább keresgélek, mert érdekel az új nézőpont.",
            "weights": [
              1,
              0,
              4
            ]
          },
          {
            "id": "d",
            "text": "Inkább később, egyedül gondolom végig.",
            "weights": [
              0,
              3,
              2
            ]
          }
        ]
      },
      {
        "id": "q6",
        "text": "Hogyan szeretsz egy saját céllal haladni?",
        "options": [
          {
            "id": "a",
            "text": "Jólesik megosztani a haladást másokkal.",
            "weights": [
              4,
              1,
              2
            ]
          },
          {
            "id": "b",
            "text": "Mérföldköveket és reális időpontokat állítok.",
            "weights": [
              1,
              4,
              1
            ]
          },
          {
            "id": "c",
            "text": "Hagyok teret az irány menet közbeni változásának.",
            "weights": [
              1,
              0,
              4
            ]
          },
          {
            "id": "d",
            "text": "Csendben, a magam tempójában dolgozom rajta.",
            "weights": [
              0,
              3,
              2
            ]
          }
        ]
      },
      {
        "id": "q7",
        "text": "Milyen környezetben vagy most leginkább önmagad?",
        "options": [
          {
            "id": "a",
            "text": "Ahol történik valami, és könnyű kapcsolódni.",
            "weights": [
              4,
              1,
              2
            ]
          },
          {
            "id": "b",
            "text": "Ahol átláthatók a keretek, nyugodt a ritmus.",
            "weights": [
              1,
              4,
              1
            ]
          },
          {
            "id": "c",
            "text": "Ahol lehet kísérletezni és újítani.",
            "weights": [
              1,
              0,
              4
            ]
          },
          {
            "id": "d",
            "text": "Ahol van saját terem, és nem kell állandóan reagálnom.",
            "weights": [
              0,
              3,
              2
            ]
          }
        ]
      },
      {
        "id": "q8",
        "text": "Ha új készséget tanulsz, mi támogat?",
        "options": [
          {
            "id": "a",
            "text": "Másokkal közösen gyakorolni.",
            "weights": [
              4,
              1,
              2
            ]
          },
          {
            "id": "b",
            "text": "Egy jól felépített, követhető tanulási út.",
            "weights": [
              1,
              4,
              1
            ]
          },
          {
            "id": "c",
            "text": "Szabad próbálgatás, felfedezés.",
            "weights": [
              1,
              0,
              4
            ]
          },
          {
            "id": "d",
            "text": "Elmélyülni úgy, hogy senki nem sürget.",
            "weights": [
              0,
              3,
              2
            ]
          }
        ]
      },
      {
        "id": "q9",
        "text": "Sok lehetőség közül választasz. Mi számít neked?",
        "options": [
          {
            "id": "a",
            "text": "Kikkel élhetném meg az élményt.",
            "weights": [
              4,
              1,
              2
            ]
          },
          {
            "id": "b",
            "text": "Mi fér bele a mostani terveimbe.",
            "weights": [
              1,
              4,
              1
            ]
          },
          {
            "id": "c",
            "text": "Melyik hozna valami újat az életembe.",
            "weights": [
              1,
              0,
              4
            ]
          },
          {
            "id": "d",
            "text": "Mi hagyna elég időt és teret önmagamra.",
            "weights": [
              0,
              3,
              2
            ]
          }
        ]
      },
      {
        "id": "q10",
        "text": "Melyik mondat áll most közel hozzád?",
        "options": [
          {
            "id": "a",
            "text": "Másokkal kapcsolódva sok energiát kapok.",
            "weights": [
              4,
              1,
              2
            ]
          },
          {
            "id": "b",
            "text": "A saját kereteim között érzem magam igazán szabadnak.",
            "weights": [
              1,
              4,
              1
            ]
          },
          {
            "id": "c",
            "text": "Az új élmények segítenek mozgásban maradni.",
            "weights": [
              1,
              0,
              4
            ]
          },
          {
            "id": "d",
            "text": "A csendes, elmélyült idő is fontos nekem.",
            "weights": [
              0,
              3,
              2
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "stress",
    "name": "Terheltség és feltöltődés",
    "category": "Közérzet",
    "description": "Nézz rá az elmúlt hetedre: mennyi teher, pihenés és saját mozgástér jutott bele?",
    "dimensions": [
      "Észlelt terheltség",
      "Feltöltődés",
      "Saját határok"
    ],
    "minutes": "3–4",
    "icon": "≈",
    "questions": [
      {
        "id": "q1",
        "text": "Az elmúlt héten hogyan indultak a napjaid?",
        "options": [
          {
            "id": "a",
            "text": "Már reggel úgy éreztem, sok minden szorít.",
            "weights": [
              4,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Volt időm nyugodtan felvenni a ritmust.",
            "weights": [
              0,
              4,
              3
            ]
          },
          {
            "id": "c",
            "text": "Előre kiválasztottam, mi fér bele reálisan.",
            "weights": [
              1,
              3,
              4
            ]
          },
          {
            "id": "d",
            "text": "Változó volt, könnyebb és nehezebb reggelekkel.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      },
      {
        "id": "q2",
        "text": "Mennyire tudtál szünetet tartani?",
        "options": [
          {
            "id": "a",
            "text": "Sokszor kihagytam, mert mindig akadt még valami.",
            "weights": [
              4,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Rendszeresen megálltam néhány percre.",
            "weights": [
              0,
              4,
              3
            ]
          },
          {
            "id": "c",
            "text": "Akkor is kértem szünetet, ha más épp sietett.",
            "weights": [
              1,
              3,
              4
            ]
          },
          {
            "id": "d",
            "text": "Időnként sikerült, de nem következetesen.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      },
      {
        "id": "q3",
        "text": "Mi jellemezte az estéidet?",
        "options": [
          {
            "id": "a",
            "text": "A fejemben tovább futottak a feladatok.",
            "weights": [
              4,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Volt tevékenységem, ami valóban kikapcsolt.",
            "weights": [
              0,
              4,
              3
            ]
          },
          {
            "id": "c",
            "text": "Tudatosan lezártam az aznapi elérhetőségemet.",
            "weights": [
              1,
              3,
              4
            ]
          },
          {
            "id": "d",
            "text": "Néha pihentem, néha tovább intézkedtem.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      },
      {
        "id": "q4",
        "text": "Hogyan élted meg a feladatok mennyiségét?",
        "options": [
          {
            "id": "a",
            "text": "Gyakran többnek éreztem, mint amennyit elbírok.",
            "weights": [
              4,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Többnyire maradt mellettük energiám magamra.",
            "weights": [
              0,
              4,
              3
            ]
          },
          {
            "id": "c",
            "text": "Néhány feladatot elengedtem, egyszerűsítettem vagy átadtam.",
            "weights": [
              1,
              3,
              4
            ]
          },
          {
            "id": "d",
            "text": "Zsúfolt és kezelhetőbb időszakok is voltak.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      },
      {
        "id": "q5",
        "text": "Ha újabb kéréssel fordultak hozzád, mi volt jellemző?",
        "options": [
          {
            "id": "a",
            "text": "Sokszor akkor is igent mondtam, amikor már sok volt.",
            "weights": [
              4,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Volt kapacitásom, és szívesen segítettem.",
            "weights": [
              0,
              4,
              3
            ]
          },
          {
            "id": "c",
            "text": "Jeleztem, ha nem fér bele, vagy más időpontot ajánlottam.",
            "weights": [
              1,
              3,
              4
            ]
          },
          {
            "id": "d",
            "text": "Helyzettől függött, mennyire tudtam határt húzni.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      },
      {
        "id": "q6",
        "text": "Mennyi beleszólásod volt a saját napirendedbe?",
        "options": [
          {
            "id": "a",
            "text": "Többnyire csak reagáltam a kérésekre.",
            "weights": [
              4,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Jutott hely annak is, ami nekem fontos.",
            "weights": [
              0,
              4,
              3
            ]
          },
          {
            "id": "c",
            "text": "Előre védtem néhány szabad időszakot.",
            "weights": [
              1,
              3,
              4
            ]
          },
          {
            "id": "d",
            "text": "Néhány napot jobban tudtam alakítani, másokat kevésbé.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      },
      {
        "id": "q7",
        "text": "Mi segített visszanyerni az energiádat?",
        "options": [
          {
            "id": "a",
            "text": "Nehéz bármit megneveznem, amire tényleg jutott idő.",
            "weights": [
              4,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Pihenés, mozgás, csend vagy egy jó beszélgetés.",
            "weights": [
              0,
              4,
              3
            ]
          },
          {
            "id": "c",
            "text": "Az, hogy csökkentettem néhány vállalást.",
            "weights": [
              1,
              3,
              4
            ]
          },
          {
            "id": "d",
            "text": "Voltak jó pillanatok, de rövidnek éreztem őket.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      },
      {
        "id": "q8",
        "text": "Milyen volt a figyelmed a teendők közben?",
        "options": [
          {
            "id": "a",
            "text": "Gyakran kapkodtam több dolog között.",
            "weights": [
              4,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Többször tudtam egyetlen dologra figyelni.",
            "weights": [
              0,
              4,
              3
            ]
          },
          {
            "id": "c",
            "text": "Félretettem a zavaró megkereséseket.",
            "weights": [
              1,
              3,
              4
            ]
          },
          {
            "id": "d",
            "text": "Feladattól és napszaktól függően változott.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      },
      {
        "id": "q9",
        "text": "Ha elfáradtál, hogyan kezelted?",
        "options": [
          {
            "id": "a",
            "text": "Többnyire ugyanúgy mentem tovább.",
            "weights": [
              4,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Megengedtem magamnak a lassítást vagy pihenést.",
            "weights": [
              0,
              4,
              3
            ]
          },
          {
            "id": "c",
            "text": "Szóltam valakinek, segítséget vagy több időt kértem.",
            "weights": [
              1,
              3,
              4
            ]
          },
          {
            "id": "d",
            "text": "Néha figyeltem rá, néha felülírták a teendők.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      },
      {
        "id": "q10",
        "text": "Mire lenne most a legnagyobb szükséged?",
        "options": [
          {
            "id": "a",
            "text": "Kevesebb sürgetésre és egyszerűbb napokra.",
            "weights": [
              4,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "A működő feltöltődési szokásaim megtartására.",
            "weights": [
              0,
              4,
              3
            ]
          },
          {
            "id": "c",
            "text": "Több saját döntésre abban, mit vállalok el.",
            "weights": [
              1,
              3,
              4
            ]
          },
          {
            "id": "d",
            "text": "Arra, hogy átlássam, mely napok nehezebbek és miért.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "decision",
    "name": "Hogyan hozol döntéseket?",
    "category": "Önismeret",
    "description": "Átgondolás, megérzés és közös gondolkodás: milyen arányban támaszkodsz rájuk?",
    "dimensions": [
      "Mérlegelés",
      "Megérzés",
      "Egyeztetés"
    ],
    "minutes": "3–4",
    "icon": "◇",
    "questions": [
      {
        "id": "q1",
        "text": "Egy új lehetőségnél mi az első lépésed?",
        "options": [
          {
            "id": "a",
            "text": "Összegyűjtöm a biztosan ismert tényeket.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "Megfigyelem az első belső benyomásomat.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Átbeszélem valakivel, akiben megbízom.",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "Röviden többféle szempontnak időt hagyok.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      },
      {
        "id": "q2",
        "text": "Két hasonló ajánlat közül hogyan választanál?",
        "options": [
          {
            "id": "a",
            "text": "Egymás mellé teszem az előnyöket és költségeket.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "Figyelek arra is, melyik felé húzok belül.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Kérek egy külső nézőpontot.",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "Keresek egy kis próbalehetőséget a végleges döntés előtt.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      },
      {
        "id": "q3",
        "text": "Ha kevés az időd dönteni, mire támaszkodsz?",
        "options": [
          {
            "id": "a",
            "text": "Kijelölöm a legfontosabb két-három szempontot.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "A tapasztalaton alapuló első megérzésemre.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Gyorsan megkérdezek valakit.",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "Kis, később módosítható lépést választok.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      },
      {
        "id": "q4",
        "text": "Mitől érzed megalapozottnak a választásodat?",
        "options": [
          {
            "id": "a",
            "text": "Ha értem a következményeket és a fontos tényeket.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "Ha belül is összhangban érzem magammal.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Ha beszélgetésben más szempontokat is láttam.",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "Ha valamennyit ki is próbáltam a lehetőségből.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      },
      {
        "id": "q5",
        "text": "Ha valaki nem ért egyet a döntéseddel, mi segít?",
        "options": [
          {
            "id": "a",
            "text": "Átnézem, hozott-e új, ellenőrizhető információt.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "Megvizsgálom, sajátomnak érzem-e még az irányt.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Megpróbálom megérteni az ő nézőpontját.",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "Adok egy kis időt magamnak, mielőtt reagálok.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      },
      {
        "id": "q6",
        "text": "Milyen eszköz támogat egy összetettebb döntésben?",
        "options": [
          {
            "id": "a",
            "text": "Rövid lista vagy táblázat a fő szempontokkal.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "Elképzelem, milyen együtt élni az egyes választásokkal.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Egy jó kérdéseket feltevő emberrel gondolkodom.",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "Kis kísérlet vagy próbaidőszak.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      },
      {
        "id": "q7",
        "text": "Mikor szoktál még várni a döntéssel?",
        "options": [
          {
            "id": "a",
            "text": "Ha egy fontos adat vagy feltétel még nem tiszta.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "Ha a választás tartósan idegennek érződik belül.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Ha hiányzik egy érintett ember véleménye.",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "Ha pihentebben várhatóan tisztábban látnék.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      },
      {
        "id": "q8",
        "text": "Hogyan tekintesz vissza egy korábbi döntésedre?",
        "options": [
          {
            "id": "a",
            "text": "Megnézem, mely feltételezéseim igazolódtak be.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "Felidézem, mit jeleztek az akkori érzéseim.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Átbeszélem, mit tanultunk belőle.",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "Kiválasztok egy tanulságot, amit legközelebb kipróbálok.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      },
      {
        "id": "q9",
        "text": "Mi kell ahhoz, hogy lezárj egy döntést?",
        "options": [
          {
            "id": "a",
            "text": "Világos határidő és elég megbízható információ.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "Hogy meg tudjam fogalmazni a belső igenemet.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Egy utolsó egyeztetés egy fontos emberrel.",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "Elfogadni, hogy nem minden bizonytalanság tűnik el.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      },
      {
        "id": "q10",
        "text": "Melyik mondat illik a mostani működésedhez?",
        "options": [
          {
            "id": "a",
            "text": "Szeretem érteni, miért választok valamit.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "Fontos, hogy belül is a helyén legyen a választás.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Mások kérdései segítenek tisztábban látni.",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "A helyzet súlyához igazítom a döntésre szánt időt.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "aura",
    "name": "A te aurád színvilága",
    "category": "Szimbolikus játék",
    "description": "Fedezd fel a válaszaidból kirajzolódó, lángoló színkeveréket.",
    "dimensions": [
      "Arany",
      "Zöld",
      "Kék",
      "Lila",
      "Pink",
      "Narancs"
    ],
    "minutes": "3–4",
    "icon": "✦",
    "questions": [
      {
        "id": "q1",
        "text": "Milyen élményre vágysz most?",
        "options": [
          {
            "id": "a",
            "text": "Közös kalandra, tele lendülettel.",
            "weights": [
              4,
              0,
              0,
              0,
              1,
              3
            ]
          },
          {
            "id": "b",
            "text": "Nyugalomra a természetben.",
            "weights": [
              0,
              4,
              3,
              0,
              0,
              0
            ]
          },
          {
            "id": "c",
            "text": "Alkotásra és szabad képzeletre.",
            "weights": [
              1,
              0,
              1,
              4,
              0,
              2
            ]
          },
          {
            "id": "d",
            "text": "Meghitt kapcsolódásra valakivel.",
            "weights": [
              1,
              2,
              0,
              0,
              4,
              0
            ]
          }
        ]
      },
      {
        "id": "q2",
        "text": "Mit vinnél magaddal egy nehezebb napra?",
        "options": [
          {
            "id": "a",
            "text": "Bátorságot és egy új kezdés lehetőségét.",
            "weights": [
              4,
              0,
              0,
              0,
              1,
              3
            ]
          },
          {
            "id": "b",
            "text": "Türelmet és belső nyugalmat.",
            "weights": [
              0,
              4,
              3,
              0,
              0,
              0
            ]
          },
          {
            "id": "c",
            "text": "Egy ötletet, amely új nézőpontot nyit.",
            "weights": [
              1,
              0,
              1,
              4,
              0,
              2
            ]
          },
          {
            "id": "d",
            "text": "Valakinek a figyelmét és kedvességét.",
            "weights": [
              1,
              2,
              0,
              0,
              4,
              0
            ]
          }
        ]
      },
      {
        "id": "q3",
        "text": "Melyik környezet vonz ma?",
        "options": [
          {
            "id": "a",
            "text": "Napsütés, pezsgő élet és mozgás.",
            "weights": [
              4,
              0,
              0,
              0,
              1,
              3
            ]
          },
          {
            "id": "b",
            "text": "Erdő, növények, puha csend.",
            "weights": [
              0,
              4,
              3,
              0,
              0,
              0
            ]
          },
          {
            "id": "c",
            "text": "Csillagos ég és tágas tér.",
            "weights": [
              1,
              0,
              1,
              4,
              0,
              2
            ]
          },
          {
            "id": "d",
            "text": "Meleg fények és egy jó beszélgetés.",
            "weights": [
              1,
              2,
              0,
              0,
              4,
              0
            ]
          }
        ]
      },
      {
        "id": "q4",
        "text": "Mit adnál most szívesen másoknak?",
        "options": [
          {
            "id": "a",
            "text": "Lelkesítést és egy kis lendületet.",
            "weights": [
              3,
              0,
              0,
              0,
              1,
              4
            ]
          },
          {
            "id": "b",
            "text": "Gondoskodást és biztos jelenlétet.",
            "weights": [
              0,
              4,
              1,
              0,
              3,
              0
            ]
          },
          {
            "id": "c",
            "text": "Őszinte figyelmet és tiszta szavakat.",
            "weights": [
              1,
              1,
              4,
              1,
              0,
              0
            ]
          },
          {
            "id": "d",
            "text": "Inspirációt és egy szokatlan ötletet.",
            "weights": [
              1,
              0,
              0,
              4,
              1,
              2
            ]
          }
        ]
      },
      {
        "id": "q5",
        "text": "Hogyan szeretsz feltöltődni?",
        "options": [
          {
            "id": "a",
            "text": "Mozgással vagy új élményekkel.",
            "weights": [
              4,
              0,
              0,
              0,
              1,
              3
            ]
          },
          {
            "id": "b",
            "text": "Lassítással, természetközelben.",
            "weights": [
              0,
              4,
              3,
              0,
              0,
              0
            ]
          },
          {
            "id": "c",
            "text": "Zenével, képekkel, alkotással.",
            "weights": [
              1,
              0,
              1,
              4,
              0,
              2
            ]
          },
          {
            "id": "d",
            "text": "Egy szeretett ember társaságában.",
            "weights": [
              1,
              2,
              0,
              0,
              4,
              0
            ]
          }
        ]
      },
      {
        "id": "q6",
        "text": "Milyen belső minőségre figyelnél?",
        "options": [
          {
            "id": "a",
            "text": "Önbizalom és kezdeményezés.",
            "weights": [
              4,
              0,
              0,
              0,
              1,
              3
            ]
          },
          {
            "id": "b",
            "text": "Egyensúly és türelem.",
            "weights": [
              0,
              4,
              3,
              0,
              0,
              0
            ]
          },
          {
            "id": "c",
            "text": "Kíváncsiság és képzelőerő.",
            "weights": [
              1,
              0,
              1,
              4,
              0,
              2
            ]
          },
          {
            "id": "d",
            "text": "Elfogadás és érzelmi nyitottság.",
            "weights": [
              1,
              2,
              0,
              0,
              4,
              0
            ]
          }
        ]
      },
      {
        "id": "q7",
        "text": "Melyik mondat érint meg most?",
        "options": [
          {
            "id": "a",
            "text": "Van bennem erő egy új lépéshez.",
            "weights": [
              4,
              0,
              0,
              0,
              1,
              3
            ]
          },
          {
            "id": "b",
            "text": "Megengedhetem magamnak a lassabb ritmust.",
            "weights": [
              0,
              4,
              3,
              0,
              0,
              0
            ]
          },
          {
            "id": "c",
            "text": "Lehet másképp is ránézni a dolgokra.",
            "weights": [
              1,
              0,
              1,
              4,
              0,
              2
            ]
          },
          {
            "id": "d",
            "text": "A kapcsolódás apró gesztusokból épül.",
            "weights": [
              1,
              2,
              0,
              0,
              4,
              0
            ]
          }
        ]
      },
      {
        "id": "q8",
        "text": "Mivel tennéd szebbé a következő napodat?",
        "options": [
          {
            "id": "a",
            "text": "Egy izgalmas, régóta halogatott lépéssel.",
            "weights": [
              4,
              0,
              0,
              0,
              1,
              3
            ]
          },
          {
            "id": "b",
            "text": "Egy védett pihenővel vagy sétával.",
            "weights": [
              0,
              4,
              3,
              0,
              0,
              0
            ]
          },
          {
            "id": "c",
            "text": "Egy szabad órával, amiben alkothatok.",
            "weights": [
              1,
              0,
              1,
              4,
              0,
              2
            ]
          },
          {
            "id": "d",
            "text": "Egy figyelmes üzenettel vagy találkozással.",
            "weights": [
              1,
              2,
              0,
              0,
              4,
              0
            ]
          }
        ]
      },
      {
        "id": "q9",
        "text": "Új helyzetben mihez nyúlsz először?",
        "options": [
          {
            "id": "a",
            "text": "A lelkesedésemhez és kezdeményezőkedvemhez.",
            "weights": [
              4,
              0,
              0,
              0,
              1,
              3
            ]
          },
          {
            "id": "b",
            "text": "A türelmemhez és a biztos alapokhoz.",
            "weights": [
              0,
              4,
              3,
              0,
              0,
              0
            ]
          },
          {
            "id": "c",
            "text": "A megfigyeléshez és a belső képeimhez.",
            "weights": [
              1,
              0,
              1,
              4,
              0,
              2
            ]
          },
          {
            "id": "d",
            "text": "A másik ember felé forduló figyelmemhez.",
            "weights": [
              1,
              2,
              0,
              0,
              4,
              0
            ]
          }
        ]
      },
      {
        "id": "q10",
        "text": "Milyen hangulatot vinnél tovább?",
        "options": [
          {
            "id": "a",
            "text": "Derűt, erőt és mozgást.",
            "weights": [
              4,
              0,
              0,
              0,
              1,
              3
            ]
          },
          {
            "id": "b",
            "text": "Békét és kiegyensúlyozottságot.",
            "weights": [
              0,
              4,
              3,
              0,
              0,
              0
            ]
          },
          {
            "id": "c",
            "text": "Inspirációt és új lehetőségeket.",
            "weights": [
              1,
              0,
              1,
              4,
              0,
              2
            ]
          },
          {
            "id": "d",
            "text": "Melegséget és kapcsolódást.",
            "weights": [
              1,
              2,
              0,
              0,
              4,
              0
            ]
          }
        ]
      }
    ]
  }
];
export const getTest=id=>TESTS.find(t=>t.id===id);
export function validateAnswers(testId, answers) {
 const t=getTest(testId); if(!t||!answers||typeof answers!=='object'||Array.isArray(answers)||Object.keys(answers).length!==t.questions.length)throw new Error('Válaszolj mind a tíz kérdésre.');
 const out={};for(const q of t.questions){const a=answers[q.id];if(!Array.isArray(a)||a.length<1||a.length>2||new Set(a).size!==a.length||a.some(id=>!q.options.some(o=>o.id===id)))throw new Error('Kérdésenként egy vagy két különböző választ jelölhetsz.');out[q.id]=[...a].sort();}return out;
}
