/* ==========================================================================
   Portfolio Media Configuration (Static / Vercel and GitHub Pages)
   --------------------------------------------------------------------------
   Drop your images inside `assets/profile/` and `assets/projects/<id>/`,
   then list their relative paths here so every visitor sees them.
   Projects left as `[]` display their built-in fallback graphic.
   ========================================================================== */

window.PORTFOLIO_MEDIA = {
  profile: {
    // 2x2 portrait displayed in the hero profile card
    avatar: 'assets/profile/portrait-2x2.jpg',
    gallery: []
  },
  projects: {
    aquagas: [
      {
        src: 'assets/projects/aquagas/933909190_4539293216399965_7622465657885233127_n.jpg',
        caption: 'AquaGas capstone defense with the project team and panelists'
      },
      {
        src: 'assets/projects/aquagas/958275933_960940330319293_1712934025398220727_n.jpg',
        caption: 'AquaGas project team with the bound capstone manuscripts'
      },
      {
        src: 'assets/projects/aquagas/a112.jpg',
        caption: 'AquaGas Home Monitor Flutter app showing gas purity, tank pressure, and valve controls'
      },
      {
        src: 'assets/projects/aquagas/924730723_4577243045927252_2103218063732497884_n.jpg',
        caption: 'ESP32 controller and power regulator inside the digester enclosure'
      },
      {
        src: 'assets/projects/aquagas/916695192_2647788845635468_2445314436404126541_n.jpg',
        caption: 'Solenoid gas valve and steel-wool gas scrubber column'
      },
      {
        src: 'assets/projects/aquagas/915720831_1148591698033966_5677653074388307602_n.jpg',
        caption: 'Tank pressure sensor and biogas line assembly'
      },
      {
        src: 'assets/projects/aquagas/916039033_2191600414776471_8870276928486216959_n.jpg',
        caption: 'MQ-series methane gas sensor on the biogas vent line'
      }
    ],
    safedegrees: [
      {
        src: 'assets/projects/safedegrees/957886980_2739968016462845_37777986094590141_n.jpg',
        caption: 'SafeDegrees project team during the prototype presentation'
      },
      {
        src: 'assets/projects/safedegrees/Screenshot%202026-12-13%20183736.png',
        caption: 'SafeDegrees web dashboard and team overview'
      },
      {
        src: 'assets/projects/safedegrees/Screenshot%202026-12-13%20184351.png',
        caption: 'SafeDegrees Flutter mobile app showing the live temperature dial'
      },
      {
        src: 'assets/projects/safedegrees/asdasd.jpg',
        caption: 'Hot and cold dispenser prototype with a waterproof DS18B20 probe'
      },
      {
        src: 'assets/projects/safedegrees/948742120_1142843641948973_1865308053328200845_n.jpg',
        caption: 'Internal ESP32 breadboard and sensor wiring'
      }
    ],
    restocksense: [
      {
        src: 'assets/projects/restocksense/Screenshot%202026-12-13%20184434.png',
        caption: 'RestockSense Node.js web dashboard updating live every 300 milliseconds'
      },
      {
        src: 'assets/projects/restocksense/5e72e5d0-08e3-40fe-9829-7dd9e210f328.jpg',
        caption: 'ESP32 DevKit breadboard setup'
      },
      {
        src: 'assets/projects/restocksense/487ac536-81b2-4a7a-b483-98b1cc475e01.jpg',
        caption: 'HX711 24-bit load cell amplifier wiring'
      },
      {
        src: 'assets/projects/restocksense/92995dd3-1dc1-41fd-916e-6c96b3638e7c.jpg',
        caption: '5kg load cell weight sensor bar'
      }
    ],
    'musika-ai': [
      {
        src: 'assets/projects/musika-ai/693370195_962234049754498_7163052684024024700_n.png',
        caption: 'Musika.AI playlist generated from a mood prompt'
      },
      {
        src: 'assets/projects/musika-ai/685139088_1848540965826377_2469243604902147208_n.png',
        caption: 'Musika.AI music library and audio player'
      },
      {
        src: 'assets/projects/musika-ai/692094488_2117425605655068_3539850938706644496_n.png',
        caption: 'Musika.AI login screen deployed on Vercel'
      }
    ],
    cramrumble: [
      {
        src: 'assets/projects/cramrumble/Screenshot%202026-12-23%20234245.png',
        caption: 'CramRumble overview dashboard with note upload, recent matches, and weak-topic shortcut'
      },
      {
        src: 'assets/projects/cramrumble/Screenshot%202026-12-23%20234333.png',
        caption: 'CramRumble live Cram Mode quiz session with question view and standings sidebar'
      },
      {
        src: 'assets/projects/cramrumble/Screenshot%202026-12-23%20234528.png',
        caption: 'CramRumble notes library, match history accuracy chart, and topic accuracy breakdown'
      }
    ]
  }
};
