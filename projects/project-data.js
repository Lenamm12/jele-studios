window.PROJECT_TEXTS = {
  de: {
    projectNotFoundTitle: "Projekt nicht gefunden",
    projectNotFoundBody:
      "Das angeforderte Projekt ist nicht vorhanden. Bitte zurück zur Übersicht wechseln.",
    goToOverview: "Zur Übersicht",
    backToHome: "Zur Hauptseite",
    imprint: "Impressum",
    privacy: "Datenschutzerklärung",
    categoryLabel: "Kategorie",
    statusLabel: "Status",
    techLabel: "Technologien",
    detailsTitle: "Details",
    embedTitle: "Direkte Einbindung",
    openProject: "Projekt direkt öffnen",
    qrTitle: "QR-Code",
    qrMissing: "Kein QR-Code verfügbar, da noch kein Ziel-Link hinterlegt ist.",
    screenshotsTitle: "Bilder",
    linksTitle: "Verlinkungen",
    noLinksYet: "Noch keine externen Links verfügbar.",
    linkTypes: {
      website: "Webseite",
      external: "Externer Link",
      embed: "Einbindung",
      steam: "Steam",
      itchio: "itch.io",
      appstore: "App Store",
      playstore: "Play Store",
      download: "Direkt-Download",
    },
    backToProject: "Zur Projektseite",
    privacyHeading: "Datenschutzerklärung",
    privacyOverviewTitle: "Überblick",
    privacyDataTitle: "Verarbeitete Daten",
    privacyServicesTitle: "Externe Dienste",
    privacyRetentionTitle: "Speicherdauer",
    privacyContactTitle: "Kontakt",
    privacyForLabel: "Für",
    privacyLanguageLabel: "Sprache",
    privacyGermanLabel: "Deutsch",
    privacyEnglishLabel: "English",
    privacyPersonTitle: "Verantwortliche Stelle",
    privacyDefaultOverview:
      "Diese Projektseite enthält nur projektbezogene Informationen und Verlinkungen.",
    privacyDefaultData:
      "Beim Besuch können technisch notwendige Verbindungsdaten verarbeitet werden.",
    privacyDefaultServices:
      "Falls externe Inhalte eingebunden sind, gelten zusätzlich die Datenschutzregeln der jeweiligen Anbieter.",
    privacyDefaultRetention:
      "Es werden auf dieser Projektseite keine zusätzlichen Benutzerkonten geführt.",
    category: {
      website: "Webseite",
      webgame: "Web-Spiel",
      app: "App",
      game: "Spiel",
    },
  },
  en: {
    projectNotFoundTitle: "Project not found",
    projectNotFoundBody:
      "The requested project is not available. Please return to the overview.",
    goToOverview: "Go to overview",
    backToHome: "Back to home",
    imprint: "Imprint",
    privacy: "Privacy policy",
    categoryLabel: "Category",
    statusLabel: "Status",
    techLabel: "Technologies",
    detailsTitle: "Details",
    embedTitle: "Direct embed",
    openProject: "Open project directly",
    qrTitle: "QR code",
    qrMissing: "No QR code available because no target link is defined yet.",
    screenshotsTitle: "Images",
    linksTitle: "Links",
    noLinksYet: "No external links available yet.",
    linkTypes: {
      website: "Website",
      external: "External link",
      embed: "Embed",
      steam: "Steam",
      itchio: "itch.io",
      appstore: "App Store",
      playstore: "Play Store",
      download: "Direct download",
    },
    backToProject: "Back to project page",
    privacyHeading: "Privacy policy",
    privacyOverviewTitle: "Overview",
    privacyDataTitle: "Processed data",
    privacyServicesTitle: "External services",
    privacyRetentionTitle: "Retention",
    privacyContactTitle: "Contact",
    privacyForLabel: "For",
    privacyLanguageLabel: "Language",
    privacyGermanLabel: "Deutsch",
    privacyEnglishLabel: "English",
    privacyPersonTitle: "Controller",
    privacyDefaultOverview:
      "This project page contains only project-related information and links.",
    privacyDefaultData:
      "When visiting, technically required connection data may be processed.",
    privacyDefaultServices:
      "If external content is embedded, the privacy rules of those providers also apply.",
    privacyDefaultRetention:
      "No additional user accounts are maintained on this project page.",
    privacyDefaultContact:
      "For privacy requests, use the contact details in the imprint.",
    category: {
      website: "Website",
      webgame: "Web game",
      app: "App",
      game: "Game",
    },
  },
};

window.PROJECTS = {
  itchio: {
    "type": "game",
    "name": {
      "de": "Mehr Spiele auf itch.io",
      "en": "More Games on itch.io"
    },
    "status": {
      "de": "Live",
      "en": "Live"
    },
    "tech": {
      "de": "Web-basiert",
      "en": "Web-based"
    },
    "description": {
      "de": "Mehrere kleine Spiele zum Testen und für Game Jams",
      "en": "Several small games to try out and projects created for game jams"
    },
    "overview": {
      "category": "game",
      "order": 10,
      "techLabel": "engine",
      "showDetails": false,
      "externalUrl": "https://jelestudios.itch.io/",
      "externalLabel": "website"
    },
    "details": [],
    "images": [],
    "links": [
      {
        "url": "https://jelestudios.itch.io/",
        "type": "itchio",
        "label": {
          "de": "Spiele auf itch.io",
          "en": "Games on itch.io"
        }
      }
    ]
  },
  "energie-bewusstsein": {
    overview: {
      "category": "website",
      "order": 0,
      "techLabel": "tech",
      "showDetails": true,
      "externalUrl": "https://energie-bewusstsein.de",
      "externalLabel": "website"
    },
    type: "website",
    name: { de: "energie-bewusstsein.de", en: "energie-bewusstsein.de" },
    status: { de: "Live", en: "Live" },
    tech: "HTML, CSS, JS, three.js, Blender",
    description: {
      "de": "Interaktives 3D-Modell und Wissensartikel zu Energie, Mobilität und mehr",
      "en": "Interactive 3D model and articles about energy, mobility and more"
    },
    details: [
      {
        title: {
          de: "Idee und Entwicklung",
          en: "Idea and development",
        },
        paragraphs: {
          de: [
            "Eine auf altem PHP basierte Webseite zum Thema Energiebewusstsein ist in ein neues Infoportal verwandelt worden. Das Kernelement war ein interaktives 3D-Modell eines Hauses mit Blender, das mit three.js und Raycasting Tipps und Infos zu angesprochenen Elementen im Modell gab, um Nutzerinnen und Nutzern beim Sparen von Energie, Strom, Wasser und Kosten zu helfen.",
            "Das Design wurde in Figma erstellt und zeigt drei Versionen. Die finale Version wurde jeweils im Dark Mode und in mobiler Ansicht ausgearbeitet. Links unten befindet sich außerdem ein Style Guide zur Website.",
          ],
          en: [
            "An old PHP-based website about energy awareness was transformed into a new information portal. The core element was an interactive 3D house model built with Blender, three.js, and raycasting to provide tips and information for selected model elements and help users save energy, electricity, water, and costs.",
            "The design was created in Figma and includes three versions. The final version was also prepared in dark mode and mobile view, including a style guide for the website.",
          ],
        },
        embeds: [
          {
            title: {
              de: "Figma-Design energie-bewusstsein.de",
              en: "Figma design energie-bewusstsein.de",
            },
            url: "https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Ffile%2FLR6TZ01XHfAm4ttpKgtgdT%2FEnergie-bewusstsein%3Fnode-id%3D0%253A1%26t%3Dx5LE9SOw8yQgk5oz-1",
          },
        ],
      },
      {
        title: { de: "Version 2", en: "Version 2" },
        paragraphs: {
          de: [
            "Nach Abschluss der Bachelorarbeit und des Studiums verlief sich das Projekt. Ich war aber lange nicht zufrieden damit. Daher habe ich Version 2 entwickelt, bei der sich das Modell und die Informationen nicht eine Seite teilen, sondern das Modell separat aufrufbar ist.",
            "Nach eingehender Überlegung wurde das Modell entfernt, da es zu viele Ressourcen im Browser verbraucht. Sollte in Zukunft eine leichtere, schnellere Methode möglich sein, kann das Modell wieder eingebunden werden.",
          ],
          en: [
            "After finishing my bachelor's thesis and studies, the project lost momentum, but I was not satisfied with the result for a long time. I therefore developed version 2, where the model and information no longer share one page and the model can be opened separately.",
            "After further review, the model was removed because it consumed too many browser resources. If a lighter and faster method becomes practical in the future, the model can be integrated again.",
          ],
        },
      },
    ],
    embedUrl: "https://energie-bewusstsein.de",
    images: [
      "../images/haus-open.png",
      "../images/haus-modell.png",
      "../images/energie-version1-wireframe.png",
    ],
    links: [
      {
        label: { de: "Live-Seite", en: "Live site" },
        url: "https://energie-bewusstsein.de",
        type: "website",
      },
    ],
  },
  "wanderclub-edelweiss": {
    overview: {
      "category": "website",
      "order": 1,
      "techLabel": "tech",
      "showDetails": true,
      "externalUrl": "https://wanderclub-edelweiss.de",
      "externalLabel": "website"
    },
    type: "website",
    name: { de: "wanderclub-edelweiss.de", en: "wanderclub-edelweiss.de" },
    status: { de: "Live", en: "Live" },
    tech: "WordPress",
    description: {
      "de": "Neue UX+UI implementiert mit angepasstem Wordpress-Template",
      "en": "New UX and UI implemented with a customised WordPress template"
    },
    details: [
      {
        title: {
          de: "Was ist der Wanderclub Edelweiß",
          en: "What is Wanderclub Edelweiss",
        },
        paragraphs: {
          de: [
            "Der Wanderclub Edelweiß ist ein Verein in Sankt Ingbert-Rohrbach, der jeden Monat Wanderungen und jährlich Feste anbietet. Jede Woche finden sich zahlreiche Mitglieder und Nicht-Mitglieder in der Wanderhütte ein.",
          ],
          en: [
            "Wanderclub Edelweiss is a club in Sankt Ingbert-Rohrbach that offers monthly hikes and annual events. Every week, many members and non-members meet at the hiking hut.",
          ],
        },
      },
      {
        title: { de: "Idee", en: "Idea" },
        paragraphs: {
          de: [
            "Als Tochter des Schriftführers und des Verantwortlichen für die Website habe ich eine neue Version der Website erstellt, die auch für jüngere und neue Mitglieder interessant gestaltet ist.",
          ],
          en: [
            "As the daughter of the secretary and the person responsible for the website, I created a new website version designed to feel interesting for younger and new members as well.",
          ],
        },
      },
      {
        title: { de: "Ergebnis", en: "Result" },
        paragraphs: {
          de: [
            "Das Ergebnis ist eine klarere Vereinsseite mit angepasster Struktur und einem überarbeiteten WordPress-Template.",
          ],
          en: [
            "The result is a clearer club website with a tailored structure and a refreshed WordPress template.",
          ],
        },
      },
    ],
    embedUrl: "https://wanderclub-edelweiss.de",
    images: [],
    links: [
      {
        label: { de: "Live-Seite", en: "Live site" },
        url: "https://wanderclub-edelweiss.de",
        type: "website",
      },
    ],
  },
  "i-need-beach": {
    overview: {
      "category": "website",
      "order": 2,
      "techLabel": "tech",
      "image": "../images/ineedbeach.png",
      "showDetails": true,
      "externalUrl": "https://lenamm12.github.io/iNeedBeach/",
      "externalLabel": "website"
    },
    type: "website",
    name: { de: "I need beach", en: "I need beach" },
    status: { de: "Live", en: "Live" },
    tech: "HTML, CSS, JS, leaflet.js",
    description: {
      "de": "Web-App mit Leaflet zur Suche nach Stränden in der Umgebung",
      "en": "Web app built with Leaflet for finding nearby beaches"
    },
    details: [
      {
        title: { de: "Idee", en: "Idea" },
        paragraphs: {
          de: [
            "An einem heißen Sommertag will man nichts anderes, als an einen Strand zu fahren, das Meer zu sehen und die Sonne zu genießen. Diese Webseite bietet die Möglichkeit, Strände in einem Radius zu suchen und verweist dann auf Google Maps zur Navigation.",
          ],
          en: [
            "On a hot summer day, you may want nothing more than to go to a beach, see the sea, and enjoy the sun. This website lets users search for beaches within a radius and then opens Google Maps for navigation.",
          ],
        },
      },
      {
        title: { de: "Ergebnis", en: "Result" },
        images: [
          {
            src: "../images/ineedbeach.png",
            alt: {
              de: "Screenshot von I need beach",
              en: "Screenshot of I need beach",
            },
          },
        ],
      },
      {
        title: { de: "Technische Details", en: "Technical details" },
        paragraphs: {
          de: [
            "Das Grundgerüst wurde mit HTML, CSS und JavaScript erstellt und die Karte mit Leaflet.js implementiert. Bootstrap wurde für das UI verwendet. Das Suchquery der POI läuft über die Overpass API und die Geodaten werden über OpenStreetMap und Nominatim abgefragt.",
          ],
          en: [
            "The foundation was built with HTML, CSS, and JavaScript, with the map implemented through Leaflet.js. Bootstrap was used for the UI. POI search queries use the Overpass API, while geodata comes from OpenStreetMap and Nominatim.",
          ],
        },
      },
    ],
    embedUrl: "https://lenamm12.github.io/iNeedBeach/",
    images: ["../images/ineedbeach.png"],
    links: [
      {
        label: { de: "Live-Seite", en: "Live site" },
        url: "https://lenamm12.github.io/iNeedBeach/",
        type: "website",
      },
    ],
  },
  "country-search": {
    overview: {
      "category": "website",
      "order": 3,
      "techLabel": "tech",
      "image": "../images/countrysearch.png",
      "showDetails": true,
      "externalUrl": "https://lenamm12.github.io/country-search/",
      "externalLabel": "website"
    },
    type: "website",
    name: {
      "de": "Country Search / Länder Suche",
      "en": "Country Search"
    },
    status: { de: "Live", en: "Live" },
    tech: "React, TypeScript",
    description: {
      "de": "Suche und Filtern von Ländern für Urlaub oder Umzug",
      "en": "Search and filter countries for holidays or relocation"
    },
    details: [
      {
        title: { de: "Idee", en: "Idea" },
        paragraphs: {
          de: [
            "Der nächste Urlaub steht an, aber welches Land möchte man besuchen? Die App bietet die Möglichkeit, Länder zu filtern und zu finden. Auch wenn man umziehen möchte, kann die Website helfen, das passende Land zu finden.",
            "Informationen werden aus der eigenen Datenbank https://github.com/Lenamm12/country_database genommen, die weiter erweitert wird.",
          ],
          en: [
            "The next trip is coming up, but which country should it be? The app offers filtering and search options for countries. It can also help when considering relocation and looking for a suitable country.",
            "The information comes from the custom database at https://github.com/Lenamm12/country_database, which continues to be expanded.",
          ],
        },
      },
      {
        title: { de: "Ergebnis", en: "Result" },
        images: [
          {
            src: "../images/countrysearch.png",
            alt: {
              de: "Screenshot von Country Search",
              en: "Screenshot of Country Search",
            },
          },
        ],
      },
      {
        title: { de: "Technische Details", en: "Technical details" },
        paragraphs: {
          de: [
            "Das Grundgerüst wurde mit React und TypeScript erstellt. Das UI wird mit Material UI implementiert.",
          ],
          en: [
            "The foundation was built with React and TypeScript. The UI is implemented with Material UI.",
          ],
        },
      },
    ],
    embedUrl: "https://lenamm12.github.io/country-search/",
    images: ["../images/countrysearch.png"],
    links: [
      {
        label: { de: "Live-Seite", en: "Live site" },
        url: "https://lenamm12.github.io/country-search/",
        type: "website",
      },
    ],
  },
  "mood-matrix": {
    overview: {
      "category": "app",
      "order": 1,
      "techLabel": "framework",
      "image": "../images/mood-matrix-cover.png",
      "showStatus": true,
      "showDetails": true,
      "externalUrl": "https://play.google.com/store/apps/details?id=de.jelestudios.moodmatrix",
      "externalLabel": "app"
    },
    type: "app",
    name: { de: "Mood Matrix", en: "Mood Matrix" },
    status: { de: "Live", en: "Live" },
    tech: "Flutter, Firebase",
    description: {
      "de": "Stimmungstracker mit Mood-Matrix, Verlauf und Diagrammen",
      "en": "Mood tracker with a mood matrix, history and charts"
    },
    details: [
      {
        title: { de: "Was ist Mood Matrix", en: "What is Mood Matrix" },
        paragraphs: {
          de: [
            "Mood Matrix ist ein Stimmungstracker mit einer mehrdimensionalen Matrix, Verlauf und Auswertungen.",
          ],
          en: [
            "Mood Matrix is a mood tracker with a multidimensional matrix, history, and analytics.",
          ],
        },
      },
      {
        title: { de: "Technische Details", en: "Technical details" },
        paragraphs: {
          de: [
            "Die App wurde mit Flutter entwickelt und nutzt Firebase für optionale Synchronisation.",
          ],
          en: [
            "The app was built with Flutter and uses Firebase for optional synchronization.",
          ],
        },
      },
    ],
    icon: "../images/mood-matrix-icon.png",
    images: [],
    links: [
      {
        label: { de: "Play Store", en: "Play Store" },
        url: "https://play.google.com/store/apps/details?id=de.jelestudios.moodmatrix",
        type: "playstore",
      },
    ],
    privacyPolicy: {
      privacyOverview: {
        de: "Mood Matrix verarbeitet Stimmungseinträge, Verlauf und Auswertungen. In der aktuellen Version enthält die App keine Werbung und verwendet kein Google Analytics for Firebase. Ohne aktivierte Synchronisierung bleiben die Daten lokal auf dem Gerät.",
        en: "Mood Matrix processes mood entries, history, and evaluations. The current version does not include advertising and does not use Google Analytics for Firebase. Without enabled synchronization, the data remains local on the device.",
      },
      privacyData: {
        de: "Verarbeitet werden die vom User eingegebenen Stimmungsdaten sowie technische Daten, die für den Betrieb der App und der optionalen Synchronisierung erforderlich sind. Wenn die Synchronisierung aktiviert wird, können Accountdaten und synchronisierte App-Daten an Firebase übertragen werden.",
        en: "The app processes mood data entered by the user and technical data required to operate the app and the optional synchronization. If synchronization is enabled, account data and synchronized app data may be transferred to Firebase.",
      },
      privacyServices: {
        de: "Firebase wird nur für optionale Anmeldung und Synchronisierung genutzt. Zur Nutzung der Synchronisierung ist ein Google-Konto erforderlich. Die Synchronisierung kann jederzeit deaktiviert werden. Es gelten zusätzlich die Datenschutzbedingungen von Google Firebase.",
        en: "Firebase is used only for optional sign-in and synchronization. A Google account is required to use synchronization. Synchronization can be disabled at any time. The Google Firebase privacy terms also apply.",
      },
      privacyRetention: {
        de: "Lokale Daten bleiben gespeichert, bis sie in der App gelöscht werden oder die App deinstalliert wird. Synchronisierte Daten bleiben in Firebase gespeichert, bis sie durch den User gelöscht werden, das Konto gelöscht wird oder eine Löschung angefragt wird.",
        en: "Local data remains stored until it is deleted in the app or the app is uninstalled. Synchronized data remains stored in Firebase until it is deleted by the user, the account is deleted, or deletion is requested.",
      },
    },
  },
  carelog: {
    overview: {
      "category": "app",
      "order": 2,
      "techLabel": "framework",
      "image": "../images/carelog-cover.png",
      "showStatus": true,
      "showDetails": true,
      "externalUrl": "https://play.google.com/store/apps/details?id=de.jelestudios.carelog",
      "externalLabel": "app"
    },
    type: "app",
    name: { de: "CareLog", en: "CareLog" },
    status: { de: "Live", en: "Live" },
    tech: "Flutter, Firebase, SQLite",
    description: {
      "de": "Self-Care-App mit Produktverwaltung, Routinen und Kalender",
      "en": "Self-care app with product management, routines and a calendar"
    },
    details: [
      {
        title: { de: "Was ist CareLog", en: "What is CareLog" },
        paragraphs: {
          de: [
            "CareLog hilft bei der Verwaltung von Produkten, Hautpflege-Routinen und regelmäßigen Pflegeabläufen.",
          ],
          en: [
            "CareLog helps manage products, skin-care routines, and recurring care tasks.",
          ],
        },
      },
      {
        title: { de: "Technische Details", en: "Technical details" },
        paragraphs: {
          de: [
            "Die App wurde mit Flutter entwickelt und kombiniert lokale Datenhaltung mit optionaler Firebase-Synchronisierung.",
          ],
          en: [
            "The app was built with Flutter and combines local data storage with optional Firebase synchronization.",
          ],
        },
      },
    ],
    icon: "../images/carelog-icon.png",
    images: [],
    links: [
      {
        label: { de: "Play Store", en: "Play Store" },
        url: "https://play.google.com/store/apps/details?id=de.jelestudios.carelog",
        type: "playstore",
      },
    ],
    privacyPolicy: {
      privacyOverview: {
        de: "CareLog verarbeitet Daten, die der User zur Verwaltung von Produkten, Routinen und Pflegeabläufen eingibt. In der aktuellen Version enthält die App keine Werbung und verwendet kein Google Analytics for Firebase. Ohne aktivierte Synchronisierung bleiben die Daten lokal auf dem Gerät.",
        en: "CareLog processes data entered by the user to manage products, routines, and care schedules. The current version does not include advertising and does not use Google Analytics for Firebase. Without enabled synchronization, the data remains local on the device.",
      },
      privacyData: {
        de: "Verarbeitet werden die vom User eingegebenen Produkt-, Routine- und Planungsdaten sowie technische Daten, die für den Betrieb der App und der optionalen Synchronisierung erforderlich sind. Wenn die Synchronisierung aktiviert wird, können Accountdaten und synchronisierte App-Daten an Firebase übertragen werden.",
        en: "The app processes product, routine, and planning data entered by the user and technical data required to operate the app and the optional synchronization. If synchronization is enabled, account data and synchronized app data may be transferred to Firebase.",
      },
      privacyServices: {
        de: "Firebase wird nur für optionale Anmeldung und Synchronisierung genutzt. Zur Nutzung der Synchronisierung ist ein Google-Konto erforderlich. Die Synchronisierung kann jederzeit deaktiviert werden. Es gelten zusätzlich die Datenschutzbedingungen von Google Firebase.",
        en: "Firebase is used only for optional sign-in and synchronization. A Google account is required to use synchronization. Synchronization can be disabled at any time. The Google Firebase privacy terms also apply.",
      },
      privacyRetention: {
        de: "Lokale Daten bleiben gespeichert, bis sie in der App gelöscht werden oder die App deinstalliert wird. Synchronisierte Daten bleiben in Firebase gespeichert, bis sie durch den User gelöscht werden, das Konto gelöscht wird oder eine Löschung angefragt wird.",
        en: "Local data remains stored until it is deleted in the app or the app is uninstalled. Synchronized data remains stored in Firebase until it is deleted by the user, the account is deleted, or deletion is requested.",
      },
    },
  },
  "csv-to-healthconnect": {
    overview: {
      "category": "app",
      "order": 0,
      "techLabel": "framework",
      "image": "../images/csv-cover.png",
      "showStatus": true,
      "showDetails": true,
      "externalUrl": "https://play.google.com/store/apps/details?id=de.jelestudios.csv_to_healthconnect",
      "externalLabel": "app"
    },
    type: "app",
    name: {
      de: "CSV to Health Connect",
      en: "CSV to Health Connect",
    },
    status: { de: "Live", en: "Live" },
    tech: "Flutter, Health Connect",
    description: {
      "de": "CSV-Import mit Spaltenzuordnung und Duplikatprüfung vor dem Upload",
      "en": "CSV import with column mapping and duplicate checks before uploading"
    },
    details: [
      {
        title: {
          de: "Was ist CSV to Health Connect",
          en: "What is CSV to Health Connect",
        },
        paragraphs: {
          de: [
            "Diese App importiert CSV-Daten in Google Health Connect. Vor dem Upload können Spalten zugeordnet, Daten geprüft und doppelte Einträge gefiltert werden.",
          ],
          en: [
            "This app imports CSV data into Google Health Connect. Before upload, columns can be mapped, data can be checked, and duplicate entries can be filtered.",
          ],
        },
      },
      {
        title: { de: "Technische Details", en: "Technical details" },
        paragraphs: {
          de: [
            "Die App wurde mit Flutter entwickelt und nutzt die Health Connect Schnittstelle auf Android.",
          ],
          en: [
            "The app was built with Flutter and uses the Health Connect API on Android.",
          ],
        },
      },
    ],
    icon: "../images/csv-to-healthconnect-icon.png",
    images: [],
    links: [
      {
        label: { de: "Play Store", en: "Play Store" },
        url: "https://play.google.com/store/apps/details?id=de.jelestudios.csv_to_healthconnect",
        type: "playstore",
      },
    ],
    privacyPolicy: {
      privacyOverview: {
        de: "CSV to Health Connect verarbeitet importierte CSV-Dateien lokal auf dem Gerät. In der aktuellen Version enthält die App keine Werbung, verwendet kein Google Analytics for Firebase und überträgt die CSV-Daten nicht an externe Server.",
        en: "CSV to Health Connect processes imported CSV files locally on the device. The current version does not include advertising, does not use Google Analytics for Firebase, and does not transfer CSV data to external servers.",
      },
      privacyData: {
        de: "Die App liest nur die vom User ausgewählten CSV-Daten wie Schritte, Körperfett, Gewicht, Glukose-Wert und Herzrate. Diese Gesundheits- und Fitnessdaten werden nur nach ausdrücklicher Freigabe des Users in Google Health Connect geschrieben.",
        en: "The app reads only CSV data selected by the user, such as steps, body fat, weight, glucose value, and heart rate. These health and fitness data are written to Google Health Connect only after explicit permission from the user.",
      },
      privacyServices: {
        de: "Die App nutzt die Health Connect Schnittstelle von Google, um freigegebene Daten auf dem Gerät in Health Connect zu importieren. Es gelten zusätzlich die Datenschutzbedingungen von Google Health Connect.",
        en: "The app uses Google's Health Connect interface to import approved data into Health Connect on the device. The Google Health Connect privacy terms also apply.",
      },
      privacyRetention: {
        de: "CSV-Dateien und importierte Daten werden nicht auf externen Servern gespeichert. Daten bleiben lokal auf dem Gerät und in Google Health Connect, bis sie dort durch den User gelöscht oder über die Geräteeinstellungen entfernt werden.",
        en: "CSV files and imported data are not stored on external servers. Data remains local on the device and in Google Health Connect until it is deleted there by the user or removed through the device settings.",
      },
    },
  },
  throwback: {
    overview: {
      "category": "app",
      "order": 3,
      "techLabel": "framework",
      "showStatus": true,
      "showDetails": true,
      "externalUrl": "https://play.google.com/store/apps/details?id=de.jelestudios.throwback",
      "externalLabel": "app"
    },
    type: "app",
    name: { de: "Throwback", en: "Throwback" },
    status: {
      "de": "In Arbeit",
      "en": "In progress"
    },
    tech: "Flutter, Firebase",
    description: {
      "de": "Private Social-Media-App mit Gruppen, Seiten und Medien",
      "en": "Private social media app with groups, pages and media"
    },
    details: [
      {
        title: { de: "Was ist Throwback", en: "What is Throwback" },
        paragraphs: {
          de: [
            "Throwback ist eine private Social-Media-App, in der Inhalte über Gruppen und Sichtbarkeiten gesteuert werden.",
          ],
          en: [
            "Throwback is a private social media app where content is controlled through groups and visibility settings.",
          ],
        },
      },
      {
        title: { de: "Technische Details", en: "Technical details" },
        paragraphs: {
          de: [
            "Die App wurde mit Flutter und Firebase entwickelt und kombiniert lokale Speicherung mit optionalem Cloud-Sync.",
          ],
          en: [
            "The app was built with Flutter and Firebase and combines local storage with optional cloud sync.",
          ],
        },
      },
    ],
    icon: "",
    images: [],
    links: [
      {
        label: { de: "Play Store", en: "Play Store" },
        url: "https://play.google.com/store/apps/details?id=de.jelestudios.throwback",
        type: "playstore",
      },
    ],
    privacyPolicy: {
      privacyOverview: {
        de: "Throwback verarbeitet personenbezogene Inhalte, die der User in der App erstellt oder freigibt. In der aktuellen Version enthält die App keine Werbung und verwendet kein Google Analytics for Firebase. Inhalte können lokal gespeichert und für Synchronisierung und Freigaben über Firebase verarbeitet werden.",
        en: "Throwback processes personal content created or shared by the user in the app. The current version does not include advertising and does not use Google Analytics for Firebase. Content may be stored locally and processed through Firebase for synchronization and sharing.",
      },
      privacyData: {
        de: "Verarbeitet werden die vom User eingegebenen Inhalte, Gruppen, Sichtbarkeitseinstellungen, Medien und Accountdaten sowie technische Daten, die für Anmeldung, Synchronisierung und Freigaben erforderlich sind. Inhalte können für ausgewählte Personen oder Gruppen freigegeben werden.",
        en: "The app processes content, groups, visibility settings, media, and account data entered by the user, as well as technical data required for sign-in, synchronization, and sharing. Content may be shared with selected people or groups.",
      },
      privacyServices: {
        de: "Firebase wird für Anmeldung, Synchronisierung und Freigaben genutzt. Zur Nutzung der Synchronisierung ist ein Google-Konto erforderlich. Es gelten zusätzlich die Datenschutzbedingungen von Google Firebase.",
        en: "Firebase is used for sign-in, synchronization, and sharing. A Google account is required to use synchronization. The Google Firebase privacy terms also apply.",
      },
      privacyRetention: {
        de: "Lokale Daten bleiben gespeichert, bis sie in der App gelöscht werden oder die App deinstalliert wird. Synchronisierte Daten bleiben in Firebase gespeichert, bis sie durch den User gelöscht werden, das Konto gelöscht wird oder eine Löschung angefragt wird.",
        en: "Local data remains stored until it is deleted in the app or the app is uninstalled. Synchronized data remains stored in Firebase until it is deleted by the user, the account is deleted, or deletion is requested.",
      },
    },
  },
  "cube-dice-game": {
    overview: {
      "category": "game",
      "order": 4,
      "techLabel": "engine",
      "image": "../images/moving_tetris.png",
      "showStatus": true,
      "showDetails": true
    },
    type: "game",
    name: {
      "de": "Unbenanntes Puzzle Spiel",
      "en": "Untitled Moving Puzzle Game"
    },
    status: {
      "de": "Prototyp",
      "en": "Prototype"
    },
    tech: "Godot",
    description: {
      "de": "Platziere Möbel sicher in einem 3D-Transporter",
      "en": "Safely pack furniture into a 3D moving van"
    },
    details: [
      {
        title: { de: "Was ist das Spiel", en: "What is the game" },
        paragraphs: {
          de: [
            "Platziere Möbel sicher in einem 3D-Transporter.",
          ],
          en: [
            "Safely pack furniture into a 3D moving van.",
          ],
        },
      },
      {
        title: { de: "Inspiration", en: "Inspiration" },
        paragraphs: {
          de: ["Die Inspirations- und Ergebnisdetails werden weiter ergänzt."],
          en: ["Inspiration and result details will be expanded further."],
        },
      },
      {
        title: { de: "Technische Details", en: "Technical details" },
        paragraphs: {
          de: ["Das Spiel wird mit Godot entwickelt."],
          en: ["The game is being developed with Godot."],
        },
      },
    ],
    images: [],
    links: [],
  },
  "fantasy-farm-sim": {
    type: "game",
    name: {
      de: "Fantasy Farming Simulation",
      en: "Fantasy Farming Simulation",
    },
    status: { de: "Prototype", en: "Prototype" },
    tech: "Godot",
    description: {
      de: "Simulation mit historischem vertikalem Farming.",
      en: "Simulation with historical vertical farming.",
    },
    details: [
      {
        title: { de: "Details", en: "Details" },
        paragraphs: {
          de: [
            "Das Projekt befindet sich in Planung. Weitere Inhalte werden ergänzt, sobald Konzept und Prototyp konkretisiert sind.",
          ],
          en: [
            "The project is currently planned. More content will be added once the concept and prototype are more concrete.",
          ],
        },
      },
    ],
    images: [],
    links: [],
  },
  "white-christmas": {
    overview: {
      "category": "game",
      "order": 1,
      "techLabel": "engine",
      "image": "../images/white_christmas.png",
      "showStatus": true,
      "showDetails": true
    },
    type: "game",
    name: { de: "White Christmas", en: "White Christmas" },
    status: { de: "Live", en: "Live" },
    tech: "Godot",
    description: {
      "de": "Dein gemütlicher Weihnachtsurlaub im Schnee: Baue Schneemänner, erkunde den Weihnachtsmarkt und genieße kleine Winterabenteuer. Spiele allein oder mit Freunden.",
      "en": "Your cosy Christmas holiday in the snow: build snowmen, explore the Christmas market and enjoy little winter adventures. Play on your own or with friends."
    },
    details: [
      {
        title: {
          de: "Ein Wintertag wie in deiner Kindheit",
          en: "A snow day like the ones you remember",
        },
        paragraphs: {
          de: [
            "Die Schule fällt aus, das Dorf liegt unter einer Schneedecke und der Tag gehört dir. White Christmas ist ein cozy Weihnachtsspiel, in dem du deinen eigenen Rhythmus findest: draußen durch den Schnee stapfen, kleine Dinge entdecken und zwischendurch die Katze am Kamin besuchen.",
          ],
          en: [
            "School is cancelled, the village is covered in snow and the day is yours. White Christmas is a cozy Christmas game where you find your own rhythm: wander through the snow, discover little surprises and stop by the cat beside the fireplace.",
          ],
        },
        images: [
          {
            src: "../images/white_christmas.png",
            alt: {
              de: "White Christmas: Titelbild mit Schneemann im verschneiten Wald",
              en: "White Christmas key art with a snowman in a snowy forest",
            },
          },
        ],
      },
      {
        title: {
          de: "Schnee, Schlittschuhe und heißer Kakao",
          en: "Snow, ice skates and hot cocoa",
        },
        paragraphs: {
          de: [
            "Rolle immer größere Schneekugeln, baue deinen eigenen Schneemann oder starte eine Schneeballschlacht. Fahre Schlitten, gleite auf Schlittschuhen über den See oder probiere Eisangeln aus. Danach warten Kakao, Kekse und Musik auf dem Weihnachtsmarkt.",
          ],
          en: [
            "Roll ever-growing snowballs, build your own snowman or start a snowball fight. Go sledding, skate across the lake or try ice fishing. Afterwards, head to the Christmas market for cocoa, cookies and music.",
          ],
        },
      },
      {
        title: {
          de: "Deine kleine Auszeit, allein oder zusammen",
          en: "A little getaway, solo or together",
        },
        paragraphs: {
          de: [
            "Erkunde das Dorf allein oder teile deinen Wintertag online mit bis zu 16 Personen insgesamt. Gemeinsam Schneemänner bauen und im Schnee herumalbern macht aus einer kleinen Auszeit einen gemeinsamen Weihnachtsmoment.",
            "Die Vollversion für Windows findest du auf Steam. Zum Kennenlernen gibt es eine separate Einzelspieler-Demo auf Steam und itch.io. Der Mehrspielermodus gehört zur Vollversion.",
          ],
          en: [
            "Explore the village solo or share your snow day online with up to 16 players in total. Build snowmen together and play in the snow to turn a little getaway into a shared Christmas memory.",
            "The full Windows game is available on Steam. A separate single-player demo is available on Steam and itch.io. Multiplayer is a full-game feature.",
          ],
        },
      },
    ],
    press: {
      title: { de: "Presse & Berichte", en: "Press & coverage" },
      links: [
        {
          url: "https://www.spielemagazin.de/spiele/news/white-christmas-verschneiter-multiplayer-spielplatz-erscheint-bald/47070",
          type: "external",
          label: {
            de: "Spielemagazin: Vorstellung von White Christmas",
            en: "Spielemagazin: White Christmas preview (German)",
          },
        },
        {
          url: "https://colouredstaticpress.com/white-christmas-game-review-71-100/",
          type: "external",
          label: {
            de: "Coloured Static Press: Testbericht (Englisch)",
            en: "Coloured Static Press: Review",
          },
        },
      ],
    },
    images: [],
    links: [
      {
        url: "https://store.steampowered.com/app/5127300/White_Christmas/",
        type: "steam",
        label: { de: "Vollversion auf Steam", en: "Full game on Steam" },
      },
      {
        url: "https://store.steampowered.com/app/5160320/White_Christmas_Demo/",
        type: "steam",
        label: { de: "Demo auf Steam ausprobieren", en: "Try the demo on Steam" },
      },
      {
        url: "https://jelestudios.itch.io/white-christmas",
        type: "itchio",
        label: { de: "Demo auf itch.io", en: "Demo on itch.io" },
      },
      {
        url: "https://www.youtube.com/@Jele.Studios",
        type: "external",
        label: {
          de: "Offizielle Videos von Jele Studios auf YouTube",
          en: "Official Jele Studios videos on YouTube",
        },
      },
      {
        url: "https://www.instagram.com/jele.studios/",
        type: "external",
        label: {
          de: "Einblicke von Jele Studios auf Instagram",
          en: "Updates from Jele Studios on Instagram",
        },
      },
      {
        url: "https://www.tiktok.com/@jele.studios",
        type: "external",
        label: {
          de: "Kurzvideos von Jele Studios auf TikTok",
          en: "Short videos from Jele Studios on TikTok",
        },
      },
    ],
  },
  "dodecaeder-cafe": {
    overview: {
      "category": "game",
      "order": null,
      "techLabel": "engine",
      "image": "../images/cafe.png",
      "showStatus": true,
      "showDetails": true
    },
    type: "game",
    name: {
      "de": "Moonmilk Cafe : Made for the Gods",
      "en": "Moonmilk Cafe : Made for the Gods"
    },
    status: {
      "de": "Prototyp",
      "en": "Prototype"
    },
    tech: "Godot",
    description: {
      "de": "Zubereitung von Getränken für bekannte Götter, die aus Zutaten bestehen, die auf dem Planeten gesammelt werden",
      "en": "Prepare drinks for well-known gods using ingredients collected on the planet"
    },
    details: [],
    images: [],
    links: [
      {
        url: "https://jelestudios.itch.io/dodecaeder-cafe",
        type: "itchio",
        label: { de: "Itch.io", en: "Itch.io" },
      },
    ],
  },
    "office-escape": {
    overview: {
      "category": "game",
      "order": 3,
      "techLabel": "engine",
      "image": "../images/office-escape.png",
      "showStatus": true,
      "showDetails": true
    },
    type: "game",
    name: {
      "de": "Office Escape",
      "en": "Office Escape"
    },
    status: {
      "de": "Prototyp",
      "en": "Prototype"
    },
    tech: "Godot",
    description: {
      "de": "Renn weg vor deinem Chef, der dich ins nächste unnötige Meeting schleifen will",
      "en": "Run away from your boss which will drag you into the next useless meeting"
    },
    details: [],
    images: [],
    links: [
      {
        url: "https://jelestudios.itch.io/office-escape",
        type: "itchio",
        label: { de: "Itch.io", en: "Itch.io" },
      },
    ],
  },
};
