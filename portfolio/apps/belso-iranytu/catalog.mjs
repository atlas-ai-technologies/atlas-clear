export const VERSION='2.0.0';
export const QUESTIONNAIRE_REVISION='2027-01-01.1';
export const PRICE={value:'490',currency:'HUF',label:'490 Ft'};
export const TESTS=[
  {
    "id": "personality",
    "name": "Személyiség – öt nézőpont",
    "category": "Pszichológiai szemlélet",
    "description": "Kapcsolódás, együttműködés, szervezettség, érzelmi egyensúly és nyitottság. Rövid önismereti körkép az ötfaktoros modell nyomán.",
    "dimensions": [
      "Kapcsolódás",
      "Együttműködés",
      "Tudatos szervezés",
      "Érzelmi egyensúly",
      "Nyitottság"
    ],
    "minutes": "3–4",
    "icon": "◈",
    "questions": [
      {
        "id": "q1",
        "text": "Mennyire jellemző rád, hogy egy társaságban magadtól kezdeményezel beszélgetést?",
        "dimension": 0,
        "reverse": false,
        "options": [
          {
            "id": "a",
            "text": "Egyáltalán nem jellemző rám.",
            "weights": [
              0,
              0,
              0,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Inkább nem jellemző rám.",
            "weights": [
              1,
              0,
              0,
              0,
              0
            ]
          },
          {
            "id": "c",
            "text": "Inkább jellemző rám.",
            "weights": [
              3,
              0,
              0,
              0,
              0
            ]
          },
          {
            "id": "d",
            "text": "Nagyon jellemző rám.",
            "weights": [
              4,
              0,
              0,
              0,
              0
            ]
          }
        ]
      },
      {
        "id": "q2",
        "text": "Mennyire jellemző rád, hogy ismeretlen társaságban inkább háttérben maradsz?",
        "dimension": 0,
        "reverse": true,
        "options": [
          {
            "id": "a",
            "text": "Egyáltalán nem jellemző rám.",
            "weights": [
              4,
              0,
              0,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Inkább nem jellemző rám.",
            "weights": [
              3,
              0,
              0,
              0,
              0
            ]
          },
          {
            "id": "c",
            "text": "Inkább jellemző rám.",
            "weights": [
              1,
              0,
              0,
              0,
              0
            ]
          },
          {
            "id": "d",
            "text": "Nagyon jellemző rám.",
            "weights": [
              0,
              0,
              0,
              0,
              0
            ]
          }
        ]
      },
      {
        "id": "q3",
        "text": "Mennyire jellemző rád, hogy vitában is igyekszel megérteni a másik érzéseit?",
        "dimension": 1,
        "reverse": false,
        "options": [
          {
            "id": "a",
            "text": "Egyáltalán nem jellemző rám.",
            "weights": [
              0,
              0,
              0,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Inkább nem jellemző rám.",
            "weights": [
              0,
              1,
              0,
              0,
              0
            ]
          },
          {
            "id": "c",
            "text": "Inkább jellemző rám.",
            "weights": [
              0,
              3,
              0,
              0,
              0
            ]
          },
          {
            "id": "d",
            "text": "Nagyon jellemző rám.",
            "weights": [
              0,
              4,
              0,
              0,
              0
            ]
          }
        ]
      },
      {
        "id": "q4",
        "text": "Mennyire jellemző rád, hogy egy nézeteltérésben nehezen engedsz teret a másik szempontjainak?",
        "dimension": 1,
        "reverse": true,
        "options": [
          {
            "id": "a",
            "text": "Egyáltalán nem jellemző rám.",
            "weights": [
              0,
              4,
              0,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Inkább nem jellemző rám.",
            "weights": [
              0,
              3,
              0,
              0,
              0
            ]
          },
          {
            "id": "c",
            "text": "Inkább jellemző rám.",
            "weights": [
              0,
              1,
              0,
              0,
              0
            ]
          },
          {
            "id": "d",
            "text": "Nagyon jellemző rám.",
            "weights": [
              0,
              0,
              0,
              0,
              0
            ]
          }
        ]
      },
      {
        "id": "q5",
        "text": "Mennyire jellemző rád, hogy a fontos feladatokhoz előre kialakítasz egy követhető tervet?",
        "dimension": 2,
        "reverse": false,
        "options": [
          {
            "id": "a",
            "text": "Egyáltalán nem jellemző rám.",
            "weights": [
              0,
              0,
              0,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Inkább nem jellemző rám.",
            "weights": [
              0,
              0,
              1,
              0,
              0
            ]
          },
          {
            "id": "c",
            "text": "Inkább jellemző rám.",
            "weights": [
              0,
              0,
              3,
              0,
              0
            ]
          },
          {
            "id": "d",
            "text": "Nagyon jellemző rám.",
            "weights": [
              0,
              0,
              4,
              0,
              0
            ]
          }
        ]
      },
      {
        "id": "q6",
        "text": "Mennyire jellemző rád, hogy az eltervezett teendők helyett újra és újra másba kezdesz?",
        "dimension": 2,
        "reverse": true,
        "options": [
          {
            "id": "a",
            "text": "Egyáltalán nem jellemző rám.",
            "weights": [
              0,
              0,
              4,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Inkább nem jellemző rám.",
            "weights": [
              0,
              0,
              3,
              0,
              0
            ]
          },
          {
            "id": "c",
            "text": "Inkább jellemző rám.",
            "weights": [
              0,
              0,
              1,
              0,
              0
            ]
          },
          {
            "id": "d",
            "text": "Nagyon jellemző rám.",
            "weights": [
              0,
              0,
              0,
              0,
              0
            ]
          }
        ]
      },
      {
        "id": "q7",
        "text": "Mennyire jellemző rád, hogy egy kisebb kudarc után hamar visszatalálsz a megszokott ritmusodhoz?",
        "dimension": 3,
        "reverse": false,
        "options": [
          {
            "id": "a",
            "text": "Egyáltalán nem jellemző rám.",
            "weights": [
              0,
              0,
              0,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Inkább nem jellemző rám.",
            "weights": [
              0,
              0,
              0,
              1,
              0
            ]
          },
          {
            "id": "c",
            "text": "Inkább jellemző rám.",
            "weights": [
              0,
              0,
              0,
              3,
              0
            ]
          },
          {
            "id": "d",
            "text": "Nagyon jellemző rám.",
            "weights": [
              0,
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
        "text": "Mennyire jellemző rád, hogy egy bizonytalan helyzet sokáig foglalkoztat és kizökkent?",
        "dimension": 3,
        "reverse": true,
        "options": [
          {
            "id": "a",
            "text": "Egyáltalán nem jellemző rám.",
            "weights": [
              0,
              0,
              0,
              4,
              0
            ]
          },
          {
            "id": "b",
            "text": "Inkább nem jellemző rám.",
            "weights": [
              0,
              0,
              0,
              3,
              0
            ]
          },
          {
            "id": "c",
            "text": "Inkább jellemző rám.",
            "weights": [
              0,
              0,
              0,
              1,
              0
            ]
          },
          {
            "id": "d",
            "text": "Nagyon jellemző rám.",
            "weights": [
              0,
              0,
              0,
              0,
              0
            ]
          }
        ]
      },
      {
        "id": "q9",
        "text": "Mennyire jellemző rád, hogy szívesen próbálsz ki a megszokottól eltérő ötleteket?",
        "dimension": 4,
        "reverse": false,
        "options": [
          {
            "id": "a",
            "text": "Egyáltalán nem jellemző rám.",
            "weights": [
              0,
              0,
              0,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Inkább nem jellemző rám.",
            "weights": [
              0,
              0,
              0,
              0,
              1
            ]
          },
          {
            "id": "c",
            "text": "Inkább jellemző rám.",
            "weights": [
              0,
              0,
              0,
              0,
              3
            ]
          },
          {
            "id": "d",
            "text": "Nagyon jellemző rám.",
            "weights": [
              0,
              0,
              0,
              0,
              4
            ]
          }
        ]
      },
      {
        "id": "q10",
        "text": "Mennyire jellemző rád, hogy az ismerős megoldásokat akkor is előnyben részesíted, ha lenne mód kísérletezni?",
        "dimension": 4,
        "reverse": true,
        "options": [
          {
            "id": "a",
            "text": "Egyáltalán nem jellemző rám.",
            "weights": [
              0,
              0,
              0,
              0,
              4
            ]
          },
          {
            "id": "b",
            "text": "Inkább nem jellemző rám.",
            "weights": [
              0,
              0,
              0,
              0,
              3
            ]
          },
          {
            "id": "c",
            "text": "Inkább jellemző rám.",
            "weights": [
              0,
              0,
              0,
              0,
              1
            ]
          },
          {
            "id": "d",
            "text": "Nagyon jellemző rám.",
            "weights": [
              0,
              0,
              0,
              0,
              0
            ]
          }
        ]
      }
    ],
    "family": "grounded",
    "instructions": "Általában hogyan szoktál működni? Ne csak a mai hangulatodra gondolj. Ha két szomszédos válasz között vagy, mindkettőt jelölheted.",
    "methodNote": "Saját, tízkérdéses önismereti változat a Big Five modell nyomán. Nem standardizált személyiségteszt; dimenziónként csak két helyzetre kérdez rá.",
    "references": [
      {
        "title": "IPIP – az ötfaktoros modell és nyilvános skálák",
        "url": "https://ipip.ori.org/newBigFive5broadKey.htm"
      }
    ]
  },
  {
    "id": "stress",
    "name": "Terheltség és regenerálódás",
    "category": "Pszichológiai szemlélet",
    "description": "Az elmúlt hét nap konkrét tapasztalatai: feszültség, pihenés és a vállalásaid feletti mozgástér.",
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
        "text": "Az elmúlt hét napból mennyin érezted úgy, hogy a teendőid miatt folyamatos készenlétben maradsz?",
        "dimension": 0,
        "options": [
          {
            "id": "a",
            "text": "Az elmúlt héten egy napon sem.",
            "weights": [
              0,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Az elmúlt héten egy-két napon.",
            "weights": [
              1,
              0,
              0
            ]
          },
          {
            "id": "c",
            "text": "Az elmúlt héten három-négy napon.",
            "weights": [
              3,
              0,
              0
            ]
          },
          {
            "id": "d",
            "text": "Az elmúlt héten öt-hét napon.",
            "weights": [
              4,
              0,
              0
            ]
          }
        ]
      },
      {
        "id": "q2",
        "text": "Hány napon vittél magaddal feladatokkal kapcsolatos gondolatokat a pihenőidődbe?",
        "dimension": 0,
        "options": [
          {
            "id": "a",
            "text": "Az elmúlt héten egy napon sem.",
            "weights": [
              0,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Az elmúlt héten egy-két napon.",
            "weights": [
              1,
              0,
              0
            ]
          },
          {
            "id": "c",
            "text": "Az elmúlt héten három-négy napon.",
            "weights": [
              3,
              0,
              0
            ]
          },
          {
            "id": "d",
            "text": "Az elmúlt héten öt-hét napon.",
            "weights": [
              4,
              0,
              0
            ]
          }
        ]
      },
      {
        "id": "q3",
        "text": "Hány napon szakadt meg gyakran a figyelmed a párhuzamos kérések és teendők miatt?",
        "dimension": 0,
        "options": [
          {
            "id": "a",
            "text": "Az elmúlt héten egy napon sem.",
            "weights": [
              0,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Az elmúlt héten egy-két napon.",
            "weights": [
              1,
              0,
              0
            ]
          },
          {
            "id": "c",
            "text": "Az elmúlt héten három-négy napon.",
            "weights": [
              3,
              0,
              0
            ]
          },
          {
            "id": "d",
            "text": "Az elmúlt héten öt-hét napon.",
            "weights": [
              4,
              0,
              0
            ]
          }
        ]
      },
      {
        "id": "q4",
        "text": "Hány napon vettél észre feszültséget a testedben egy sűrű nap végén?",
        "dimension": 0,
        "options": [
          {
            "id": "a",
            "text": "Az elmúlt héten egy napon sem.",
            "weights": [
              0,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Az elmúlt héten egy-két napon.",
            "weights": [
              1,
              0,
              0
            ]
          },
          {
            "id": "c",
            "text": "Az elmúlt héten három-négy napon.",
            "weights": [
              3,
              0,
              0
            ]
          },
          {
            "id": "d",
            "text": "Az elmúlt héten öt-hét napon.",
            "weights": [
              4,
              0,
              0
            ]
          }
        ]
      },
      {
        "id": "q5",
        "text": "Hány napon jutott időd olyan pihenésre, amely után érezhetően frissebb lettél?",
        "dimension": 1,
        "options": [
          {
            "id": "a",
            "text": "Az elmúlt héten egy napon sem.",
            "weights": [
              0,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Az elmúlt héten egy-két napon.",
            "weights": [
              0,
              1,
              0
            ]
          },
          {
            "id": "c",
            "text": "Az elmúlt héten három-négy napon.",
            "weights": [
              0,
              3,
              0
            ]
          },
          {
            "id": "d",
            "text": "Az elmúlt héten öt-hét napon.",
            "weights": [
              0,
              4,
              0
            ]
          }
        ]
      },
      {
        "id": "q6",
        "text": "Hány napon ébredtél úgy, hogy az alvásod után kipihentebbnek érezted magad?",
        "dimension": 1,
        "options": [
          {
            "id": "a",
            "text": "Az elmúlt héten egy napon sem.",
            "weights": [
              0,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Az elmúlt héten egy-két napon.",
            "weights": [
              0,
              1,
              0
            ]
          },
          {
            "id": "c",
            "text": "Az elmúlt héten három-négy napon.",
            "weights": [
              0,
              3,
              0
            ]
          },
          {
            "id": "d",
            "text": "Az elmúlt héten öt-hét napon.",
            "weights": [
              0,
              4,
              0
            ]
          }
        ]
      },
      {
        "id": "q7",
        "text": "Hány napon iktattál be mozgást, csendet vagy más, téged feltöltő tevékenységet?",
        "dimension": 1,
        "options": [
          {
            "id": "a",
            "text": "Az elmúlt héten egy napon sem.",
            "weights": [
              0,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Az elmúlt héten egy-két napon.",
            "weights": [
              0,
              1,
              0
            ]
          },
          {
            "id": "c",
            "text": "Az elmúlt héten három-négy napon.",
            "weights": [
              0,
              3,
              0
            ]
          },
          {
            "id": "d",
            "text": "Az elmúlt héten öt-hét napon.",
            "weights": [
              0,
              4,
              0
            ]
          }
        ]
      },
      {
        "id": "q8",
        "text": "Hány napon tudtad jelezni, ha egy újabb kérés már nem fért bele az idődbe?",
        "dimension": 2,
        "options": [
          {
            "id": "a",
            "text": "Az elmúlt héten egy napon sem.",
            "weights": [
              0,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Az elmúlt héten egy-két napon.",
            "weights": [
              0,
              0,
              1
            ]
          },
          {
            "id": "c",
            "text": "Az elmúlt héten három-négy napon.",
            "weights": [
              0,
              0,
              3
            ]
          },
          {
            "id": "d",
            "text": "Az elmúlt héten öt-hét napon.",
            "weights": [
              0,
              0,
              4
            ]
          }
        ]
      },
      {
        "id": "q9",
        "text": "Hány napon sikerült egy kevésbé fontos teendőt halasztani, egyszerűsíteni vagy megosztani?",
        "dimension": 2,
        "options": [
          {
            "id": "a",
            "text": "Az elmúlt héten egy napon sem.",
            "weights": [
              0,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Az elmúlt héten egy-két napon.",
            "weights": [
              0,
              0,
              1
            ]
          },
          {
            "id": "c",
            "text": "Az elmúlt héten három-négy napon.",
            "weights": [
              0,
              0,
              3
            ]
          },
          {
            "id": "d",
            "text": "Az elmúlt héten öt-hét napon.",
            "weights": [
              0,
              0,
              4
            ]
          }
        ]
      },
      {
        "id": "q10",
        "text": "Hány napon tudtál te magad is alakítani a napirendeden, ahelyett hogy csak másokhoz igazodtál volna?",
        "dimension": 2,
        "options": [
          {
            "id": "a",
            "text": "Az elmúlt héten egy napon sem.",
            "weights": [
              0,
              0,
              0
            ]
          },
          {
            "id": "b",
            "text": "Az elmúlt héten egy-két napon.",
            "weights": [
              0,
              0,
              1
            ]
          },
          {
            "id": "c",
            "text": "Az elmúlt héten három-négy napon.",
            "weights": [
              0,
              0,
              3
            ]
          },
          {
            "id": "d",
            "text": "Az elmúlt héten öt-hét napon.",
            "weights": [
              0,
              0,
              4
            ]
          }
        ]
      }
    ],
    "family": "grounded",
    "instructions": "Kizárólag az elmúlt hét napra gondolj. Ha két szomszédos gyakoriság között vagy, mindkettőt megjelölheted.",
    "methodNote": "Saját, hét napra visszatekintő önmegfigyelő kérdéssor. Nem standardizált stresszskála, nem diagnózis és nem állapít meg klinikai stresszszintet.",
    "references": []
  },
  {
    "id": "decision",
    "name": "A belső iránytűd üzenete",
    "category": "Misztikus önismereti játék",
    "description": "Jelképes utazás három belső szereplővel: a Megfigyelővel, az Intuitívval és a Kapcsolódóval.",
    "dimensions": [
      "A Megfigyelő",
      "Az Intuitív",
      "A Kapcsolódó"
    ],
    "minutes": "3–4",
    "icon": "◇",
    "questions": [
      {
        "id": "q1",
        "text": "Képzeletben egy ismeretlen ösvény indul előtted. Mihez fordulsz először?",
        "options": [
          {
            "id": "a",
            "text": "Megnézem a térképet, és megkeresem az ösvény részleteit.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "Megfigyelem, melyik irányra mozdul bennem valami.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Odafordulok az útitársamhoz: ő mit vesz észre?",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "Megállok a küszöbön, és mindhárom benyomásnak helyet adok.",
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
        "text": "Álombeli könyvtárban egyetlen könyvet nyithatsz ki. Melyiket választod?",
        "options": [
          {
            "id": "a",
            "text": "Amelyikben rendezett jelek és összefüggések sorakoznak.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "Amelyiknek a borítója megmagyarázhatatlanul vonz.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Amelyik két ember találkozásáról mesél.",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "Amelyikben többféle út és nézőpont kap helyet.",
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
        "text": "Egy csendes tó tükrében felvillan egy kép. Mit kezdesz vele?",
        "options": [
          {
            "id": "a",
            "text": "Aprólékosan megfigyelem, mielőtt jelentést társítok hozzá.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "Hagyom, hogy érzések és szabad asszociációk kapcsolódjanak hozzá.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Elmesélem valakinek, és kíváncsi vagyok az ő történetére is.",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "Leírom, mit láttam, mit éreztem és mit kérdeznék róla.",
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
        "text": "Egy jelképes kapu mellett négy tárgy vár. Melyik kerül a kezedbe?",
        "options": [
          {
            "id": "a",
            "text": "Egy iránytű, amely segít tájékozódni.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "Egy áttetsző kristály, amelyben változó fények járnak.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Egy fonal, amely összeköt az útitársammal.",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "Egy üres füzet, amelyben minden benyomás elfér.",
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
        "text": "A képzeletbeli lámpásod fénye meggyengül. Mi adna új irányt?",
        "options": [
          {
            "id": "a",
            "text": "Megvizsgálom, miből kap fényt, és mi változott meg.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "Befelé figyelek, és felidézek egy reményt adó képet.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Közelebb lépek valaki más lámpásához, hogy együtt menjünk tovább.",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "Pihenőt tartok, majd újra ránézek a körülményekre.",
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
        "text": "Egy levél érkezik a későbbi önmagadtól. Melyik üzenet érintene meg?",
        "options": [
          {
            "id": "a",
            "text": "Figyelj arra, amit valóban meg tudsz ismerni.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "Adj teret annak is, amit még nem tudsz szavakba önteni.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Őrizd azokat a kapcsolatokat, amelyekben önmagad lehetsz.",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "Nem kell minden válaszodnak ugyanabból a forrásból érkeznie.",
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
        "text": "Képzeld el, hogy sötétben lépsz egy kertbe. Mi vezet benne?",
        "options": [
          {
            "id": "a",
            "text": "Az ösvény tapintható széle és a megfigyelhető részletek.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "Egy belső kép arról, merre szeretnék haladni.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Az a hang, amely egy ismerős ember jelenlétét jelzi.",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "Lassan haladok, váltogatva a figyelmem támpontjait.",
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
        "text": "Egy visszatérő belső képedet szeretnéd jobban megérteni. Hogyan közelítesz hozzá?",
        "options": [
          {
            "id": "a",
            "text": "Megnézem, milyen helyzetekben és milyen részletekkel jelenik meg.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "Lerajzolom vagy szabadon írok róla, elemzés nélkül.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Megosztom egy bizalmi emberrel, aki figyelmesen kérdez.",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "Egymás mellé teszem a megfigyelést, az érzést és a beszélgetést.",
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
        "text": "Egy képzeletbeli választás előtt csend lesz. Mit szeretnél meghallani?",
        "options": [
          {
            "id": "a",
            "text": "A legfontosabb tényekből összeálló tiszta mondatot.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "Azt a halk belső igen vagy nem érzést.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Egy másik ember kérdését, amely új nézőpontot nyit.",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "Azt, hogy most van-e itt az ideje bármelyik lépésnek.",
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
        "text": "Melyik kép zárná le szívesen ezt a belső utazást?",
        "options": [
          {
            "id": "a",
            "text": "Egy fényes könyvtár, ahol helyükre kerülnek a részletek.",
            "weights": [
              4,
              1,
              1
            ]
          },
          {
            "id": "b",
            "text": "Egy csillagos ösvény, amely új lehetőségeket sejtet.",
            "weights": [
              1,
              4,
              0
            ]
          },
          {
            "id": "c",
            "text": "Egy közös tűz köré gyűlt, figyelmes társaság.",
            "weights": [
              1,
              1,
              4
            ]
          },
          {
            "id": "d",
            "text": "Egy tisztás, ahonnan több jó irányba is el lehet indulni.",
            "weights": [
              2,
              2,
              2
            ]
          }
        ]
      }
    ],
    "family": "mystical",
    "instructions": "Képzeld magad a jelenetekbe. Válassz egy vagy két képet, amely belül megszólít. Nincs helyes válasz.",
    "methodNote": "Saját szimbolikus történetjáték. A szereplők metaforák, nem pszichológiai típusok, természetfeletti jelek vagy jövőre vonatkozó állítások.",
    "references": []
  },
  {
    "id": "aura",
    "name": "A lángaurád színvilága",
    "category": "Misztikus önismereti játék",
    "description": "Belső tájak, jelképes fények és hat egymásba fonódó szín. Képzeld el a saját lángaurádat.",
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
        "text": "Belső tájadra gondolva hol állsz most legszívesebben?",
        "options": [
          {
            "id": "a",
            "text": "Napfényes hegytetőn, ahonnan új útra indulhatok.",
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
            "text": "Zöld erdőben, ahol lelassul a világ.",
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
            "text": "Csillagokkal teli térben, ahol szabadon alkothatok.",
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
            "text": "Meleg tűz közelében, egy számomra fontos ember mellett.",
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
        "text": "Milyen jelképes ajándékot vinnél egy nehezebb napra?",
        "options": [
          {
            "id": "a",
            "text": "Egy arany szikrát, amely a saját erőmre emlékeztet.",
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
            "text": "Egy levelet, amely a türelmet és az egyensúlyt jelképezi.",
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
            "text": "Egy különös rajzot, amely új nézőpontot nyit.",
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
            "text": "Egy puha fényt, amely a kapcsolódást idézi fel.",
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
        "text": "Melyik fény hív közelebb a képzeletedben?",
        "options": [
          {
            "id": "a",
            "text": "A hajnal aranyló, mozgásba lendítő sugara.",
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
            "text": "Az erdő lombján átszűrődő nyugodt derengés.",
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
            "text": "A csillagos ég lilába hajló ragyogása.",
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
            "text": "Egy otthon ablakából áradó meleg fény.",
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
        "text": "Ha most fényt adhatnál valakinek, mit közvetítene?",
        "options": [
          {
            "id": "a",
            "text": "Lendületet, játékosságot és bátorságot.",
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
            "text": "Gondoskodást, türelmet és biztos jelenlétet.",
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
            "text": "Tiszta figyelmet és őszinte szavakat.",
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
            "text": "Képzeletet, inspirációt és egy új lehetőséget.",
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
        "text": "Melyik képzeletbeli forrás töltene fel?",
        "options": [
          {
            "id": "a",
            "text": "Egy izzó napkorong, amely mozgásra hív.",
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
            "text": "Egy csendes kert friss, hűvös zöldje.",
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
            "text": "Egy lebegő műhely, ahol bármi megszülethet.",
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
            "text": "Egy meghitt tér, ahol szabadon kapcsolódhatok.",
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
        "text": "Milyen minőséget szőnél bele a körülötted lobogó fénybe?",
        "options": [
          {
            "id": "a",
            "text": "Önbizalmat és az első lépés lendületét.",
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
            "text": "Egyensúlyt és nyugodt kitartást.",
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
            "text": "Kíváncsiságot és szabad képzeletet.",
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
            "text": "Elfogadást és érzelmi nyitottságot.",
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
        "text": "Melyik jelképes mondat kerülne a belső kapud fölé?",
        "options": [
          {
            "id": "a",
            "text": "Van bennem szikra az újrakezdéshez.",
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
            "text": "A lassabb ritmusban is lehet erő.",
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
            "text": "A megszokott mögött új világok nyílhatnak.",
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
            "text": "A melegség figyelmes gesztusokból születik.",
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
        "text": "Milyen apró rítussal nyitnád a következő napot?",
        "options": [
          {
            "id": "a",
            "text": "Egy régóta halogatott, izgalmas lépéssel.",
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
            "text": "Egy csendes sétával vagy védett pihenővel.",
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
            "text": "Néhány szabad perccel, amikor rajzolhatok vagy alkothatok.",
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
            "text": "Egy személyes, figyelmes üzenettel.",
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
        "text": "Új belső tájra érkezve melyik fényedet hívnád elő?",
        "options": [
          {
            "id": "a",
            "text": "A kezdeményezés fényes, meleg szikráját.",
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
            "text": "A türelem és a biztos alapok zöld derengését.",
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
            "text": "A megfigyelés és a belső képek mély ragyogását.",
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
            "text": "A másik ember felé forduló figyelem melegét.",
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
        "text": "Milyen színélményt vinnél tovább ebből a játékból?",
        "options": [
          {
            "id": "a",
            "text": "Derűs, eleven, mozgásba lendítő ragyogást.",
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
            "text": "Békés, kiegyensúlyozott, természetközeli fényt.",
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
            "text": "Sejtelmes, alkotásra hívó, változó csillogást.",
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
            "text": "Meleg, befogadó, kapcsolódást idéző derengést.",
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
    ],
    "family": "mystical",
    "instructions": "Engedd közel a képeket, majd jelölj egy vagy két választ, amely most megszólít.",
    "methodNote": "A színek a választott képekhez rendelt szimbolikus arányok. Ez fantáziajáték, nem energiamező mérése vagy spirituális ténymegállapítás.",
    "references": []
  }
];
export const getTest=id=>TESTS.find(t=>t.id===id);
export function validateAnswers(testId, answers) {
 const t=getTest(testId); if(!t||!answers||typeof answers!=='object'||Array.isArray(answers)||Object.keys(answers).length!==t.questions.length)throw new Error('Válaszolj mind a tíz kérdésre.');
 const out={};for(const q of t.questions){const a=answers[q.id];if(!Array.isArray(a)||a.length<1||a.length>2||new Set(a).size!==a.length||a.some(id=>!q.options.some(o=>o.id===id)))throw new Error('Kérdésenként egy vagy két különböző választ jelölhetsz.');out[q.id]=[...a].sort();}return out;
}
