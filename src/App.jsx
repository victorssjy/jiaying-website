    import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Music, User, MapPin, Facebook, Download, ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut, RotateCw } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.mjs?url';
import { Analytics } from '@vercel/analytics/react';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

// --- STATIC ASSETS ---
const PROFILE_PHOTO = "/images/profile.jpg";
const CV_FILE = "/files/CV_Jiaying_He.pdf";
const BACKGROUND_IMAGE = "/background.png";

const CONCERT_PHOTOS = [
  { id: 1, url: "/images/concert-1.jpg", caption: "WDR Sinfonieorchester - Musik der Zeit, Köln 2026" },
  { id: 2, url: "/images/concert-2.jpg", caption: "Bergische Symphoniker - Premiere with Conductor Prof. Oliver Leo Schmidt" },
  { id: 3, url: "/images/concert-3.jpg", caption: "Bergische Symphoniker - Und doch bewegt sich, Oberhausen 2025" },
  { id: 5, url: "/images/P2.jpg", caption: "" },
  { id: 6, url: "/images/P3.jpg", caption: "" },
  { id: 7, url: "/images/P4.jpg", caption: "now！festival 2025" },
  { id: 8, url: "/images/P5.jpg", caption: "photo： Ronan Whittern" },
  { id: 9, url: "/images/P6.jpg", caption: "photo： Ronan Whittern" },
  { id: 10, url: "/images/P7.jpg", caption: "photo： Ronan Whittern" },
  { id: 11, url: "/images/P8.jpg", caption: "abschluss Konzert Folkwang university of arts" },
  { id: 12, url: "/images/P9.jpg", caption: "BenMo Trio" },
  { id: 13, url: "/images/P10.jpg", caption: "" },
];

// --- BIOGRAPHY DATA ---
const BIO_CONTENT = {
  en: [
    "Jiaying He (*1997) is a Chinese composer based between France and Germany. Her work encompasses orchestral, chamber and electronic music, as well as interdisciplinary projects involving dance and performance. Her artistic practice explores memory, repetition, noise and the perception of time. She is particularly interested in how the same sonic material can acquire different meanings in different contexts through processes of interruption, accumulation and transformation.",
    "She graduated in composition from the Folkwang University of the Arts in Essen, where she studied with Günter Steinke and is currently pursuing a master’s degree in musicology. She studies composition at the Conservatoire national supérieur de musique et de danse de Paris with Frédéric Durieux and Stefano Gervasoni, and new technologies applied to composition with Yan Maresz and Roque Rivas. She is also pursuing a Konzertexamen in composition with Oliver Schneller at the Robert Schumann Hochschule Düsseldorf.",
    "Her works have been performed by the Orchestre Philharmonique de Radio France, WDR Sinfonieorchester, SWR Symphonieorchester, Bergische Symphoniker and IEMA Ensemble 2024/25, among others. They have been presented at the Wittener Tage für neue Kammermusik, the NOW! festival in 2025 and 2026, and the Musik der Zeit concert series, and broadcast on France Musique and WDR 3.",
    "She has received the Fondation de France’s Prix Monique Gabus, the Folkwang Composition Prize and the 51st IRINO PRIZE for Wunderland, for ensemble and tape. She was also a finalist in Radio France’s Unanimes! orchestral composition competition in 2026.",
    "Her upcoming projects include a premiere with Ensemble NEXT and musicians from Ensemble intercontemporain, a commission from the Orchestre national d’Île-de-France, and new works for Trio S!GNALE and Trio vis-à-vis. She has been selected for the Deutsche Radio Philharmonie’s Kompositionswerkstatt and will undertake a residency at Schloss Wiepersdorf in 2027."
  ],
  de: [
    "Jiaying He (*1997) ist eine chinesische Komponistin, die in Frankreich und Deutschland lebt. Ihr Schaffen umfasst Orchester-, Kammer- und elektronische Musik sowie interdisziplinäre Projekte mit Tanz und Performance. Im Mittelpunkt ihrer künstlerischen Arbeit stehen Erinnerung, Wiederholung, Geräusch und Zeitwahrnehmung. Sie interessiert sich insbesondere dafür, wie dasselbe Klangmaterial durch Unterbrechung, Akkumulation und Transformation in unterschiedlichen Kontexten neue Bedeutungen annehmen kann.",
    "Sie absolvierte ihr Kompositionsstudium bei Günter Steinke an der Folkwang Universität der Künste in Essen, wo sie derzeit auch einen Master in Musikwissenschaft verfolgt. Am Conservatoire national supérieur de musique et de danse de Paris studiert sie Komposition bei Frédéric Durieux und Stefano Gervasoni sowie neue Technologien in der Komposition bei Yan Maresz und Roque Rivas. Darüber hinaus absolviert sie ein Konzertexamen in Komposition bei Oliver Schneller an der Robert Schumann Hochschule Düsseldorf.",
    "Ihre Werke wurden unter anderem vom Orchestre Philharmonique de Radio France, dem WDR Sinfonieorchester, dem SWR Symphonieorchester, den Bergischen Symphonikern und dem IEMA Ensemble 2024/25 aufgeführt. Sie waren bei den Wittener Tagen für neue Kammermusik, beim Festival NOW! 2025 und 2026 sowie in der Konzertreihe Musik der Zeit zu hören und wurden auf France Musique und WDR 3 ausgestrahlt.",
    "Zu ihren Auszeichnungen zählen der Prix Monique Gabus der Fondation de France, der Folkwang Preis für Komposition und der 51. IRINO PRIZE für Wunderland für Ensemble und Zuspielung. 2026 war sie zudem Finalistin des Orchesterkompositionswettbewerbs Unanimes! von Radio France.",   
    "Zu ihren kommenden Projekten gehören eine Uraufführung mit dem Ensemble NEXT und Musikerinnen und Musikern des Ensemble intercontemporain, ein Kompositionsauftrag des Orchestre national d’Île-de-France sowie neue Werke für das Trio S!GNALE und das Trio vis-à-vis. Sie wurde für die Kompositionswerkstatt der Deutschen Radio Philharmonie ausgewählt und erhält 2027 ein Residenzstipendium am Künstlerhaus Schloss Wiepersdorf."
],
  fr: [
    "Jiaying He (*1997) est une compositrice chinoise installée entre la France et l’Allemagne.  Son travail englobe la musique orchestrale, la musique de chambre et la musique électronique, ainsi que des projets interdisciplinaires associant danse et performance. Sa recherche artistique explore la mémoire, la répétition, le bruit et la perception du temps. Elle s’intéresse notamment à la manière dont un même matériau sonore peut acquérir de nouvelles significations selon son contexte, à travers des processus d’interruption, d’accumulation et de transformation.",
    "Diplômée en composition de la Folkwang Universität der Künste d’Essen, où elle a étudié auprès de Günter Steinke, elle y poursuit également un master en musicologie. Elle étudie la composition au Conservatoire national supérieur de musique et de danse de Paris auprès de Frédéric Durieux et de Stefano Gervasoni, ainsi que les nouvelles technologies appliquées à la composition auprès de Yan Maresz et de Roque Rivas. Elle prépare également un Konzertexamen en composition auprès d’Oliver Schneller à la Robert Schumann Hochschule de Düsseldorf.",
    "Ses œuvres ont été interprétées notamment par l’Orchestre Philharmonique de Radio France, le WDR Sinfonieorchester, le SWR Symphonieorchester, les Bergische Symphoniker et l’IEMA Ensemble 2024/25. Elles ont été présentées aux Wittener Tage für neue Kammermusik, au festival NOW! en 2025 et 2026 ainsi que dans le cadre de la série de concerts Musik der Zeit, et diffusées sur France Musique et WDR 3.",
    "Elle est lauréate du Prix Monique Gabus de la Fondation de France, du Folkwang Preis de composition et du 51ᵉ IRINO PRIZE pour Wunderland, pour ensemble et bande. En 2026, elle a également été finaliste du concours de composition orchestrale Unanimes! de Radio France.",
    "Ses projets à venir comprennent une création avec l’Ensemble NEXT et des musiciens de l’Ensemble intercontemporain, une commande de l’Orchestre national d’Île-de-France ainsi que de nouvelles œuvres pour le Trio S!GNALE et le Trio vis-à-vis. Elle a été sélectionnée pour la Kompositionswerkstatt de la Deutsche Radio Philharmonie et bénéficiera en 2027 d’une résidence à la Künstlerhaus Schloss Wiepersdorf."
  ]
};

const CV_DATA = {
  awardsAndScholarships: {
    en: [
      // Scholarships first
        "Folkwang Preis (Komposition) 2026",
      "Foundation Prix Monique Gabus Scholarship 2025/2026 – France",
         "Rotary Composition Award 2025",
      "DAAD \"PROMOS\" Scholarship 2023 – Impuls 13th International Ensemble and Composer Academy for Contemporary Music",
      "Artist Scholarship \"Auf geht's\" 2022 – Ministry of Culture and Science of the State of North Rhine-Westphalia",
        "4th International Composer Competition New Music Generation 2022 – Horror Diploma Prize, Chamber Composition 2nd Division (21-27 years old)",
      "Artist Scholarship \"Auf geht's\" 2021 – Ministry of Culture and Science of the State of North Rhine-Westphalia",
      // Awards below
      "European Composer Competition Vienna/Austria – 3rd Category Chamber Music, 2nd Prize (2021)"
    ],
    de: [
      // Stipendien zuerst
        "Folkwang Preis (Komposition) 2026",
      "Fondation Prix Monique Gabus Stipendium 2025/2026 – Frankreich",
        "Rotary Composition Award 2025",
      "DAAD \"PROMOS\" Stipendium 2023 – Impuls 13. Internationale Ensemble- und Komponistenakademie für zeitgenössische Musik",
      "Künstlerstipendium \"Auf geht's\" 2022 – Ministerium für Kultur und Wissenschaft des Landes Nordrhein-Westfalen",
         "4. Internationaler Kompositionswettbewerb New Music Generation 2022 – Horror Diploma Preis, Kammermusik 2. Kategorie (21-27 Jahre)",
      "Künstlerstipendium \"Auf geht's\" 2021 – Ministerium für Kultur und Wissenschaft des Landes Nordrhein-Westfalen",
      // Auszeichnungen danach
      "European Composer Competition Wien/Österreich – 3. Kategorie Kammermusik, 2. Preis (2021)"
    ],
    fr: [
      // Bourses d'abord
        "Folkwang Preis (Komposition) 2026",
      "Bourse de la Fondation Prix Monique Gabus 2025/2026 – France",
        "Rotary Composition Award 2025",
      "Bourse DAAD \"PROMOS\" 2023 – Impuls 13e Académie internationale d'ensemble et de composition pour la musique contemporaine",
      "Bourse d'artiste \"Auf geht's\" 2022 – Ministère de la Culture et des Sciences du Land de Rhénanie-du-Nord-Westphalie",
        "4e Concours international de composition New Music Generation 2022 – Prix Horror Diploma, Composition de chambre 2e division (21-27 ans)",
      "Bourse d'artiste \"Auf geht's\" 2021 – Ministère de la Culture et des Sciences du Land de Rhénanie-du-Nord-Westphalie",
      // Prix ensuite
      "European Composer Competition Vienne/Autriche – 3e catégorie Musique de chambre, 2e Prix (2021)"
    ]
  },
  festivals: {
    en: [
      "Kompositionswerkstatt des SWR (2026)",
      "Musik der Zeit, Kompositionswerkstatt des WDR und des Landesmusikrats NRW (2026)",
      "Now! Festival Essen (Oct./Nov. 2025)",
      "blurred edges Festival für aktuelle Musik Hamburg (2025)",
      "Wittener Tage für neue Kammermusik (2025)",
      "Impuls 14th International Ensemble and Composer Academy for Contemporary Music, Graz (Feb. 2025)",
      "Composition and Sound Experimentation Workshop Mixtur (Oct. 2024)",
      "MotoContrario Festival and International Composition Masterclass with Malin Bang (Aug. 2024)",
      "Impuls 13th International Ensemble and Composer Academy for Contemporary Music (Aug. 2023)",
      "Next Generation Donaueschinger Musiktage (Oct. 2022)",
      "Next_generation 9.0 in Zentrum für Kunst und Medien (ZKM) (June 2022)"
    ],
    de: [
      "Kompositionswerkstatt des SWR (2026)",
      "Musik der Zeit, Kompositionswerkstatt des WDR und des Landesmusikrats NRW (2026)",
      "Now! Festival Essen (Okt./Nov. 2025)",
      "blurred edges Festival für aktuelle Musik Hamburg (2025)",
      "Wittener Tage für neue Kammermusik (2025)",
      "Impuls 14. Internationale Ensemble- und Komponistenakademie für zeitgenössische Musik, Graz (Feb. 2025)",
      "Composition and Sound Experimentation Workshop Mixtur (Okt. 2024)",
      "MotoContrario Festival und Internationale Kompositions-Meisterklasse mit Malin Bang (Aug. 2024)",
      "Impuls 13. Internationale Ensemble- und Komponistenakademie für zeitgenössische Musik (Aug. 2023)",
      "Next Generation Donaueschinger Musiktage (Okt. 2022)",
      "Next_generation 9.0 im Zentrum für Kunst und Medien (ZKM) (Juni 2022)"
    ],
    fr: [
      "Kompositionswerkstatt des SWR (2026)",
      "Musik der Zeit, Kompositionswerkstatt des WDR und des Landesmusikrats NRW (2026)",
      "Now! Festival Essen (oct./nov. 2025)",
      "blurred edges Festival für aktuelle Musik Hamburg (2025)",
      "Wittener Tage für neue Kammermusik (2025)",
      "Impuls 14e Académie internationale d'ensemble et de composition pour la musique contemporaine, Graz (fév. 2025)",
      "Composition and Sound Experimentation Workshop Mixtur (oct. 2024)",
      "MotoContrario Festival et Masterclass internationale de composition avec Malin Bang (août 2024)",
      "Impuls 13e Académie internationale d'ensemble et de composition pour la musique contemporaine (août 2023)",
      "Next Generation Donaueschinger Musiktage (oct. 2022)",
      "Next_generation 9.0 au Zentrum für Kunst und Medien (ZKM) (juin 2022)"
    ]
  }
};

// --- CALENDAR DATA ---
const EVENTS_DATA = {
  upcoming: [
      {
      id: 34, 
      date: "2027-01-25", 
      time: "18:00",
      city: "Essen-Werden, Essen", 
      venue: "Pina Bausch Theater", 
      address: "",
      title: "Amid Deep Red", 
      ensemble: "Solo contrabass", 
      description: "",
      url: ""
    },
    {
      id: 32, 
      date: "2027-01-29", 
      time: "19:00",
      city: "Paris, France", 
      venue: "CNSMDP", 
      address: "209 avenue Jean Jaurès,75019 Paris",
      title: "d’un corps à l’autre II", 
      ensemble: "Ensemble Intercontemporain & Ensemble NEXT/DIR. SÉBASTIEN BOIN", 
      description: "",
      url: ""
    },
    {
      id: 35, 
      date: "2027-02-15", 
      time: "16:00",
      city: "Graz, Austria", 
      venue: "TiP . Theater im Palais", 
      address: "Leonhardstraße 19, 8010 Graz",
      title: "*New Work", 
      ensemble: "Trio Abstrakt", 
      description: "",
      url: ""
    },
    {
      id: 34, 
      date: "2027-03-10", 
      time: "19:00",
      city: "Paris, France", 
      venue: "CNSMDP", 
      address: "209 avenue Jean Jaurès,75019 Paris",
      title: "*New Work (Acousmatiques)", 
      ensemble: "", 
      description: "",
      url: ""
    },
      {
      id: 28, 
      date: "2027-05-04", 
      time: "20:00",
      city: "Berlin, Germany", 
      venue: "Unerhörte Musik, BKA Theater", 
      address: "Mehringdamm 34, 10961 Berlin-Bezirk Friedrichshain-Kreuzberg",
      title: "*New Work (commission)", 
      ensemble: "TRIO vis-à-vis", 
      description: "",
      url: ""
    },
    {
      id: 36, 
      date: "2027-05-22", 
      time: "16:00",
      city: "Düsseldorf", 
      venue: "TBD", 
      address: "",
      title: "Ni tout à fait la même, ni tout à fait une autre", 
      ensemble: "Acousmatiques", 
      description: "",
      url: ""
    },
    {
      id: 37, 
      date: "2027-06-11", 
      time: "20:00",
      city: "Saarbrücken", 
      venue: "Großer Sendesaal des SR (Funkhaus Halberg)", 
      address: "Franz-Mai-Straße 1, 66121 Saarbrücken-Halberg",
      title: "d’un corps à l’autre", 
      ensemble: "Deutsche Radio Philharmonie", 
      description: "",
      url: ""
    },
     {
      id: 33, 
      date: "2027-11-12", 
      time: "TBD",
      city: "Köln, Germany", 
      venue: "o-ton Saal", 
      address: "kyllstraße 7a, 50678 Köln",
      title: "*New Work (commission)", 
      ensemble: "Trio S!GNALE", 
      description: "",
      url: ""
    },
  ],
  archive: [ 
       {
      id: 31, 
      date: "2026-11-11", 
      time: "19:00",
      city: "Essen, Germany", 
      venue: "", 
      address: "",
      title: "das zimmer atmet mich aus", 
      ensemble: "Peripherie Quartett", 
      description: "",
      url: ""
    },
       {
      id: 24, 
      date: "2026-11-07", 
      time: "14:00",
      city: "Köln, Germany", 
      venue: "Kunststation St. Peter in Köln", 
      address: "Jabachstraße 1, 50676 Köln",
      title: "sususu clank", 
      ensemble: "Violin & Piano", 
      description: "",
      url: ""
    },
       {
      id: 26, 
      date: "2026-11-06", 
      time: "19:00",
      city: "Essen, Germany", 
      venue: "Essen Phiharmonie", 
      address: "Huyssenallee 53, 45128 Essen",
      title: "vacuum travel: 55 days", 
      ensemble: "WDR Sinfonieorchester", 
      description: "Program: NOW！Festival 2026. Orchestration: 2222/4231/2perc.1pauken/Klavier/108643",
      url: "https://www1.wdr.de/orchester-und-chor/sinfonieorchester/konzerte/termine/mdz-leicht-bewoelkt-100.html"
    },
       {
      id: 25, 
      date: "2026-10-01", 
      time: "19:30",
      city: "Paris, France", 
      venue: "", 
      address: "Maison de la Radio et de la Musique - Studio 104",
      title: "toujours, toujours, même maintenant", 
      ensemble: "Orchestre Philharmonique de Radio France", 
      description: "Orchestration：3333/4331/3 perc 1 timp/Harp/1210844",
      url: "https://france-orchestres.com/concours-de-composition-deuxieme-edition/"
    },
      {
      id: 30, 
      date: "2026-07-12", 
      time: "17:00",
      city: "Essen-Werden, Germany", 
      venue: "Folkwang Preis Gala 2026", 
      address: "Klemensborn 39, 45239 Essen",
      title: "und die Brunnen verschlafen rauschen in der prächtigen Sommernacht", 
      ensemble: "Yilin Han", 
      description: "",
      url: ""
    },
    {
      id: 27, 
      date: "2026-06-14", 
      time: "11:30",
      city: "Köln, Germany", 
      venue: "o-ton Saal 50678 Köln", 
      address: "Kyllstraße 7a, 50678 Köln",
      title: "Cette porte ne s'ouvre pas", 
      ensemble: "catinblack ensemble", 
      description: "",
      url: ""
    },
      {
      id: 29, 
      date: "2026-06-06", 
      time: "13:00",
      city: "Bulgaria", 
      venue: "Sofia Music Weeks Festival", 
      address: "",
      title: "Cette porte ne s'ouvre pas", 
      ensemble: "catinblack ensemble", 
      description: "",
      url: ""
    },
    { 
      id: 1, 
      date: "2026-03-27", 
      time: "19:30",
      city: "Stuttgart, Germany", 
      venue: "Konzertsaal, HMDK Stuttgart", 
      address: "Urbanstraße 25, 70182 Stuttgart",
      title: "Troublemaker", 
      ensemble: "SWR Sinfonieorchester", 
      description: "Conductor: Jonathan Stockhammer. Orchestration: 2222/4131/2perc.1pauken/Harfe/1210864",
      url: "https://www.hmdk-stuttgart.de/veranstaltung/kompositionswerkstatt"
    },
    { 
      id: 2, 
      date: "2026-Jan-14", 
      city: "Köln, Germany", 
      venue: "Musik der Zeit # ATELIER", 
      title: "vacuum travel: 55 days", 
      ensemble: "WDR Sinfonieorchester", 
      description: "Conductor: Baldur Brönnimann. Orchestration: 2222/4231/2perc.1pauken/Klavier/108643",
      url: "https://www1.wdr.de/orchester-und-chor/sinfonieorchester/konzerte/termine/mdz-atelier-100.html"
    },
    { 
      id: 3, 
      date: "2025-Dec-18", 
      city: "Oberhausen, Germany", 
      venue: "Oberhausen Orchestra Concert", 
      title: "Und doch bewegt es sich", 
      ensemble: "Bergische Symphoniker", 
      description: "Accordion: Yilin Han, Conductor: Prof. Oliver Leo Schmidt",
      url: "https://www.bergischesymphoniker.de/konzert/gastspiel-oberhausen-25-jahre-musik-der-zunkunft-631564806/"
    },
    { 
      id: 4, 
      date: "2025-Dec-05", 
      city: "Essen, Germany", 
      venue: "Szene 10 Theater", 
      title: "Cette porte ne s'ouvre pas", 
      ensemble: "Ensemble Catinblack", 
      description: "Commissioned by Ensemble Catinblack",
      url: "https://www.catinblackensemble.com/agenda"
    },
    { 
      id: 5, 
      date: "2025-Nov-08", 
      city: "Essen, Germany", 
      venue: "Now! Festival 2025", 
      title: "Elements Chaos I/II", 
      ensemble: "Interdisciplinary Composition", 
      description: "Video: Doyeon Kim, Director: Roman Pfeifer. Funded by Essen Philharmonic, Folkwang University of Arts",
      url: "https://www.folkwang-uni.de/home/hochschule/veranstaltungen/veranstaltungen-des-laufenden-monats/termin/calendarevent-12787"
    },
    { 
      id: 6, 
      date: "2025-Nov-01", 
      city: "Essen, Germany", 
      venue: "Now! Festival 2025 / Philharmonie Essen", 
      title: "ligne de fuite", 
      subtitle: "für acht Schlagzeuger*innen (Uraufführung)",
      ensemble: "SPLASH - PERKUSSION NRW", 
      description: "Musikalische Leitung: Stephan Froleyks, Ralf Holtschneider, Peter Nagy. Commissioned by Landesmusikrat NRW",
      url: "https://www.theater-essen.de/programm/a-z/percussion-pur-149545/"
    },
    { id: 8, date: "2025-Jul-04", time: "18:00", city: "Essen, Germany", venue: "Folkwang uni", title: "I am acc...", ensemble: "Muzi Lyu, Ying Yu", description: "Neue aula Essen" },
    { id: 25, date: "2025-Jul-04", time: "18:00", city: "Essen, Germany", venue: "Folkwang uni", title: "Peekaboo", ensemble: "BenMo Trio", description: "Neue aula Essen" },
    { id: 26, date: "2025-Jul-04", time: "18:00", city: "Essen, Germany", venue: "Folkwang uni", title: "Hallo World!", ensemble: "", description: "Neue aula Essen" },
    { id: 24, date: "2025-Jun", city: "Hamburg, Germany", venue: "blurred edges Festival für aktuelle Musik Hamburg 2025", title: "I am addicted", ensemble: "Violin: Anja Gaettens, Piano: Jannifer Hymer", description: "Second performance" },
    { id: 9, date: "2025-Apr", city: "Essen, Germany", venue: "Mini Resident GNMR", title: "Endless labyrinths (Kafka - das Schloss)", ensemble: "Dance, Electronics, Viola", description: "Funded by Gesellschaft für Neue Musik Ruhr e.V. (GNMR)" },
    { 
      id: 10, 
      date: "2025-Mar-02", 
      time: "22:00",
      city: "Witten, Germany", 
      venue: "Wittener Tage für neue Kammermusik 2025", 
      title: "Wunderland", 
      ensemble: "IEMA Ensemble 2024/25", 
      description: "Conductor: Yannick Mayaud",
      url: "https://wittenertage.de/veranstaltungen/atelier25"
    },
    { id: 11, date: "2025-Feb", city: "Graz, Austria", venue: "Impuls Akademie/Festival 2025", title: "Doppelwendeltreppe/Hofgasse 15", ensemble: "Performance: Jiaying He, Eva Aguilar, Julia Marczuk-Macidlowska", description: "Coached by Carola Bauckholt" },
    { id: 12, date: "2024-Oct", city: "Barcelona, Spain", venue: "Mixtur Festival", title: "vacuum travel II", ensemble: "Ensemble Sillages", description: "Fl, Cl, Tenor Sax & Video" },
    { id: 13, date: "2024-Oct-05", city: "Münster, Germany", venue: "KLANGZEIT Festival für Neue Musik", title: "I am addicted", ensemble: "Violin: Anja Gaettens, Piano: Jannifer Hymer", description: "Premiered and commissioned by GNM Münster, funded by Zonta Club Münster" },
    { id: 14, date: "2024-Sep", city: "Düsseldorf, Germany", venue: "Düsseldorf Festival! 2024", title: "11000 Saiten (G.F. Haas)", ensemble: "Ensemble Klangforum Wien", description: "As pianist" },
    { id: 15, date: "2024-Aug-26", city: "Trento, Italy", venue: "MotoContrario Festival", title: "I can't live without", ensemble: "Ensemble MotoContrario", description: "" },
    { id: 16, date: "2024", city: "Essen, Germany", venue: "Folkwang Modern", title: "When I am with you", ensemble: "Large Ensemble", description: "" },
    { id: 17, date: "2023-Nov-14", city: "Essen, Germany", venue: "Barbara Mauer 60. Geburtstag", title: "if only", ensemble: "Large Ensemble", description: "" },
    { id: 18, date: "2023-Nov", city: "Essen, Germany", venue: "2nd West meet East Festival", title: "Silver lining", ensemble: "Piano, Violin, Viola", description: "Violin: Muzi Lyu, Viola: Margot de Moin, Piano: Lina Zhang" },
    { id: 19, date: "2023", city: "Essen, Germany", venue: "Folkwang University", title: "Purpur", ensemble: "Mezzosoprano and Ensemble", description: "" },
    { id: 20, date: "2023-Jan", city: "Essen, Germany", venue: "Dancing Piano", title: "ONISM", ensemble: "Dance & Choreography: Clara Gremont", description: "Funded by DH.NRW Curriculum 4.0.nrw" },
    { id: 21, date: "2022-Nov", city: "Essen, Germany", venue: "1st West meet East Festival", title: "whisper drops", ensemble: "String Quartet", description: "" },
    { id: 23, date: "2021", city: "Essen, Germany", venue: "Folkwang University", title: "Lava", ensemble: "Flute, Clarinet, Cello, Piano", description: "" },
  ]
};

// --- WORKS DATA ---
const WORKS_DATA = [
  { id: 1, title: "Troublemaker", year: 2025, instrumentation: "Orchestra", category: "Orchestra", duration: "ca. 8'", pdfUrl: "/files/partitur troublemaker 14.pdf", audioUrl: null },
  { id: 2, title: "ligne de fuite", year: 2025, instrumentation: "Ensemble", category: "Ensemble", duration: "ca. 6'30\"", pdfUrl: "/files/ligne de fuite.pdf", audioUrl: null },
  { id: 3, title: "Und doch bewegt es sich", year: 2025, instrumentation: "Orchestra", category: "Orchestra", duration: "ca. 9'", pdfUrl: "/files/Und doch bewegt es sich 17.pdf", audioUrl: null },
  { id: 4, title: "vacuum travel: 55 days", year: 2025, instrumentation: "Orchestra", category: "Orchestra", duration: "ca. 8'55\"", pdfUrl: "/files/vacuum travel 14.pdf", audioUrl: null },
  { id: 5, title: "Wunderland", year: 2025, instrumentation: "Ensemble & Tape", category: "Ensemble", duration: "ca. 7'55\"", pdfUrl: "/files/Wunderland 15.pdf", audioUrl: "https://soundcloud.com/8ghtlom8bgsd/wunderland-2025" },
  { id: 6, title: "When I am with you", year: 2024, instrumentation: "große Ensemble", category: "Ensemble", duration: "ca. 12'30\"", pdfUrl: "/files/when i am with you 25.pdf", audioUrl: "https://soundcloud.com/8ghtlom8bgsd/whan-i-am-with-you" },
  { id: 7, title: "Purpur", year: 2023, instrumentation: "Mezzo-Soprano & Ensemble", category: "Ensemble", duration: "ca. 9'", pdfUrl: "/files/prupur jiayinghe .pdf", audioUrl: "https://soundcloud.com/8ghtlom8bgsd/purpur-2023-ua-drei-lieder-fur-mezzosopran-und-ensemble" },
  { id: 8, title: "Cette porte ne s'ouvre pas", year: 2025, instrumentation: "Trio", category: "Trio", duration: "ca. 8'", pdfUrl: "/files/CatinBlack Ensemble 3.pdf", audioUrl: "https://youtu.be/bucd-gtNWkI?si=1FhZEXaCu7dSTRpI" },
  { id: 9, title: "I am acc...", year: 2025, instrumentation: "Duo", category: "Duo", duration: "ca. 7'30\"", pdfUrl: "/files/I am acc... 2.pdf", audioUrl: "https://soundcloud.com/8ghtlom8bgsd/i-am-acc-2025" },
  { id: 10, title: "Hallo World!", year: 2025, instrumentation: "Ensemble & Tape", category: "Ensemble", duration: "ca. 11'30\"", pdfUrl: "files/hallo world！2025 9.pdf", audioUrl: "https://soundcloud.com/8ghtlom8bgsd/hallo-world" },
  { id: 11, title: "Peekaboo", year: 2025, instrumentation: "Trio", category: "Trio", duration: "ca. 4'", pdfUrl: "/files/peekaboo 2025 3.pdf", audioUrl: "https://soundcloud.com/8ghtlom8bgsd/peekaboo-2025" },
  { id: 12, title: "sieh hinüber …", year: 2022, instrumentation: "Ensemble", category: "Ensemble", duration: "ca. 8'25\"", pdfUrl: "files/sieh hinüber... (2022) 15.pdf", audioUrl: null },
  { id: 13, title: "Silver lining", year: 2023, instrumentation: "Trio", category: "Trio", duration: "ca. 8'", pdfUrl: "/files/silver lining 11.pdf", audioUrl: "https://soundcloud.com/8ghtlom8bgsd/silver-lining" },
  { id: 14, title: "whisper drops", year: 2022, instrumentation: "Streichquartett", category: "Streichquartett", duration: "ca. 9'47\"", pdfUrl: "/files/whisper drops.pdf", audioUrl: "https://soundcloud.com/8ghtlom8bgsd/whisper-drops-2022" },
  // Works without scores
  { id: 15, title: "Elements Chaos I/II", year: 2025, instrumentation: "Interdisciplinary", category: "Interdisciplinary", duration: null, pdfUrl: null, audioUrl: null },
  { id: 17, title: "Endless labyrinths (Kafka - das Schloss)", year: 2025, instrumentation: "Dance, Electronics, Viola", category: "Interdisciplinary", duration: null, pdfUrl: null, audioUrl: null },
  { id: 18, title: "Doppelwendeltreppe/Hofgasse 15", year: 2025, instrumentation: "Performance", category: "Performance", duration: null, pdfUrl: null, audioUrl: null },
  { id: 19, title: "vacuum travel II", year: 2024, instrumentation: "Ensemble & Video", category: "Ensemble", duration: null, pdfUrl: null, audioUrl: null },
  { id: 20, title: "I am addicted", year: 2024, instrumentation: "Duo", category: "Duo", duration: null, pdfUrl: null, audioUrl: "https://soundcloud.com/8ghtlom8bgsd/i-am-addicted" },
  { id: 21, title: "I can't live without", year: 2024, instrumentation: "Ensemble", category: "Ensemble", duration: null, pdfUrl: null, audioUrl: null },
  { id: 22, title: "if only", year: 2023, instrumentation: "große Ensemble", category: "Ensemble", duration: null, pdfUrl: null, audioUrl: null },
  { id: 23, title: "ONISM", year: 2023, instrumentation: "Dance & Piano", category: "Interdisciplinary", duration: null, pdfUrl: null, audioUrl: null },
  { id: 24, title: "Dunkele Hause", year: 2022, instrumentation: "Tape & Video", category: "Electronics", duration: null, pdfUrl: null, audioUrl: null },
  { id: 25, title: "Lava", year: 2021, instrumentation: "Quartet", category: "Quartet", duration: null, pdfUrl: null, audioUrl: "https://soundcloud.com/8ghtlom8bgsd/jiaying-he-lava" },
  { id: 26, title: "Allein", year: 2020, instrumentation: "Tenor & Piano", category: "Duo", duration: null, pdfUrl: null, audioUrl: null },
  { id: 27, title: "Virus", year: 2020, instrumentation: "Tenor & Ensemble", category: "Ensemble", duration: null, pdfUrl: null, audioUrl: null },
];

const TEXTS_DATA = [
    {
    id: 2,
    title: "Kein Entkommen aus der Gegenwart",
    journal: "MusikTexteOnline",
    date: "2026-05",
    abstract: "Jiaying He berichtet von Höhepunkten eines Festivals, das unaufgeregt, aber tiefgreifend politische Musik präsentierte und sich als Radiofestival wiederentdeckt hat.",
    url: "https://www.musiktexte.online/ausgaben/mai-2026/rubrik:Bericht"
  },
  {
    id: 1,
    title: "Nähe und Distanz - Hans Thomallas „Nachtmusik“ beim ECLAT Festival 2026",
    journal: "MusikTexteOnline",
    date: "2026-02",
    abstract: "ob zeitgenössische Musik, wenn sie ihre frühere Reibung verliert, auf eine solche Form ästhetischer Glätte zurückfallen muss",
    url: "https://www.musiktexte.online/ausgaben/februar-2026/nahe-und-distanz"
  },
];

// --- HELPER FUNCTION ---
const findMatchingWork = (eventTitle) => {
  const normalizedEventTitle = eventTitle.toLowerCase().trim();
  return WORKS_DATA.find(work => {
    const normalizedWorkTitle = work.title.toLowerCase().trim();
    return work.pdfUrl && (
      normalizedEventTitle === normalizedWorkTitle ||
      normalizedEventTitle.includes(normalizedWorkTitle) ||
      normalizedWorkTitle.includes(normalizedEventTitle)
    );
  });
};

// Get unique values for filters
const getUniqueYears = () => [...new Set(WORKS_DATA.map(w => w.year))].sort((a, b) => b - a);
const getUniqueCategories = () => [...new Set(WORKS_DATA.map(w => w.category))].sort();

// --- COMPONENTS ---

const ModalWrapper = ({ title, children, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 backdrop-blur-md bg-black/10 transition-opacity">
    <div className="relative w-full max-w-5xl h-[85vh] bg-white shadow-2xl flex flex-col overflow-hidden rounded-sm">
      <div className="flex justify-between items-center p-6 md:p-8 border-b border-gray-100">
        <h2 className="text-2xl md:text-3xl font-light tracking-[0.15em] uppercase text-gray-900">{title}</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-black transition-colors text-xl font-light p-2">
          ✕
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
        {children}
      </div>
    </div>
  </div>
);

// Score Viewer Component with PDF.js Canvas Rendering - Scrollable View
const ScoreViewer = ({ work, onClose }) => {
  const containerRef = useRef(null);
  const [pdf, setPdf] = useState(null);
  const [pages, setPages] = useState([]);
  const [scale, setScale] = useState(1.2);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const WATERMARK_TEXT = "© JIAYING HE";
  const MIN_SCALE = 0.5;
  const MAX_SCALE = 3.0;
  const SCALE_STEP = 0.2;

  // Block keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && ['p', 's', 'P', 'S'].includes(e.key)) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    document.addEventListener('keydown', handleKeyDown, true);
    return () => document.removeEventListener('keydown', handleKeyDown, true);
  }, [onClose]);

  // Load PDF
  useEffect(() => {
    if (!work?.pdfUrl) return;
    
    setLoading(true);
    setError(null);
    
    const loadPdf = async () => {
      try {
        const loadingTask = pdfjsLib.getDocument(work.pdfUrl);
        const pdfDoc = await loadingTask.promise;
        setPdf(pdfDoc);
        
        // Create array of page numbers
        const pageNumbers = Array.from({ length: pdfDoc.numPages }, (_, i) => i + 1);
        setPages(pageNumbers);
        setLoading(false);
      } catch (err) {
        console.error('Error loading PDF:', err);
        setError('Failed to load score. Please try again.');
        setLoading(false);
      }
    };
    
    loadPdf();
    
    return () => {
      setPdf(null);
      setPages([]);
    };
  }, [work?.pdfUrl]);

  // Prevent context menu
  const handleContextMenu = (e) => {
    e.preventDefault();
    return false;
  };

  const zoomIn = () => setScale(s => Math.min(MAX_SCALE, s + SCALE_STEP));
  const zoomOut = () => setScale(s => Math.max(MIN_SCALE, s - SCALE_STEP));
  const resetZoom = () => setScale(1.2);

  if (!work || !work.pdfUrl) return null;

  return (
    <div 
      className="fixed inset-0 z-[60] flex flex-col bg-black/95"
      onContextMenu={handleContextMenu}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-black/80 border-b border-white/10">
        <div className="text-white font-light tracking-wider">
          <span className="text-white/60 text-sm">Score:</span>{' '}
          <span>{work.title}</span>
          {pages.length > 0 && (
            <span className="text-white/40 text-sm ml-2">({pages.length} pages)</span>
          )}
        </div>
        <button 
          onClick={onClose}
          className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          title="Close (Esc)"
        >
          <X size={24} />
        </button>
      </div>

      {/* Scrollable Canvas Container */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-auto flex flex-col items-center py-4 gap-4"
        onContextMenu={handleContextMenu}
        style={{ userSelect: 'none', WebkitUserSelect: 'none' }}
      >
        {loading && (
          <div className="flex items-center justify-center h-full">
            <div className="text-white/60 text-lg">Loading score...</div>
          </div>
        )}
        
        {error && (
          <div className="flex items-center justify-center h-full">
            <div className="text-red-400 text-lg">{error}</div>
          </div>
        )}
        
        {!loading && !error && pdf && pages.map((pageNum) => (
          <PageCanvas 
            key={pageNum}
            pdf={pdf}
            pageNum={pageNum}
            scale={scale}
            watermarkText={WATERMARK_TEXT}
            onContextMenu={handleContextMenu}
          />
        ))}
      </div>

      {/* Footer Controls */}
      <div className="flex items-center justify-between px-4 py-3 bg-black/80 border-t border-white/10">
        {/* Page Count */}
        <div className="text-white/60 text-sm">
          {pages.length} page{pages.length !== 1 ? 's' : ''}
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-2">
          <button 
            onClick={zoomOut}
            disabled={scale <= MIN_SCALE}
            className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            title="Zoom Out"
          >
            <ZoomOut size={18} />
          </button>
          
          <div className="text-white/60 text-xs min-w-[50px] text-center">
            {Math.round(scale * 100)}%
          </div>
          
          <button 
            onClick={zoomIn}
            disabled={scale >= MAX_SCALE}
            className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            title="Zoom In"
          >
            <ZoomIn size={18} />
          </button>
          
          <button 
            onClick={resetZoom}
            className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded transition-colors ml-1"
            title="Reset Zoom"
          >
            <RotateCw size={16} />
          </button>
        </div>

        {/* Copyright Notice */}
        <div className="text-white/40 text-xs tracking-wider">
          View Only • © Jiaying He
        </div>
      </div>
    </div>
  );
};

// Individual Page Canvas Component
const PageCanvas = ({ pdf, pageNum, scale, watermarkText, onContextMenu }) => {
  const canvasRef = useRef(null);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    let cancelled = false;
    
    const renderPage = async () => {
      if (!pdf || !canvasRef.current) return;
      
      try {
        const page = await pdf.getPage(pageNum);
        if (cancelled) return;
        
        const viewport = page.getViewport({ scale });
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        
        await page.render({
          canvasContext: context,
          viewport: viewport
        }).promise;
        
        if (cancelled) return;
        
        // Draw watermarks
        context.save();
        context.globalAlpha = 0.06;
        context.fillStyle = '#000000';
        
        const fontSize = Math.max(24, Math.min(canvas.width, canvas.height) / 15);
        context.font = `bold ${fontSize}px Arial, sans-serif`;
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        
        const rows = 4;
        const cols = 3;
        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < cols; col++) {
            const x = (canvas.width / (cols + 1)) * (col + 1);
            const y = (canvas.height / (rows + 1)) * (row + 1);
            
            context.save();
            context.translate(x, y);
            context.rotate(-30 * Math.PI / 180);
            context.fillText(watermarkText, 0, 0);
            context.restore();
          }
        }
        
        context.globalAlpha = 0.04;
        const centerFontSize = fontSize * 1.5;
        context.font = `bold ${centerFontSize}px Arial, sans-serif`;
        context.save();
        context.translate(canvas.width / 2, canvas.height / 2);
        context.rotate(-30 * Math.PI / 180);
        context.fillText(watermarkText, 0, 0);
        context.restore();
        
        context.restore();
        setRendered(true);
        
      } catch (err) {
        console.error(`Error rendering page ${pageNum}:`, err);
      }
    };
    
    renderPage();
    
    return () => {
      cancelled = true;
    };
  }, [pdf, pageNum, scale, watermarkText]);

  return (
    <div className="relative">
      {!rendered && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-200 min-h-[200px] min-w-[150px]">
          <span className="text-gray-400 text-sm">Loading page {pageNum}...</span>
        </div>
      )}
      <canvas 
        ref={canvasRef}
        className="shadow-2xl bg-white"
        onContextMenu={onContextMenu}
        onDragStart={(e) => e.preventDefault()}
        style={{ 
          userSelect: 'none',
          WebkitUserSelect: 'none',
          maxWidth: '100%',
          height: 'auto'
        }}
      />
      {/* Page number indicator */}
      <div className="absolute bottom-2 right-2 bg-black/50 text-white/70 text-xs px-2 py-1 rounded">
        {pageNum}
      </div>
    </div>
  );
};

const BioContent = () => {
  const [lang, setLang] = useState('en');
  const [activeTab, setActiveTab] = useState('bio');

  const tabs = [
    { id: 'bio', label: { en: 'Biography', de: 'Biografie', fr: 'Biographie' } },
    { id: 'festivals', label: { en: 'Festivals', de: 'Festivals', fr: 'Festivals' } },
    { id: 'awardsAndScholarships', label: { en: 'Awards & Scholarships', de: 'Auszeichnungen & Stipendien', fr: 'Prix & Bourses' } }
  ];

  return (
    <div className="max-w-3xl mx-auto pb-10">
      {/* Profile Photo */}
      <div className="flex justify-center mb-10">
        <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-2 border-gray-100 shadow-lg">
          <img src={PROFILE_PHOTO} alt="Jiaying He" className="w-full h-full object-cover object-top" />
        </div>
      </div>

      {/* Language Switcher */}
      <div className="flex justify-center gap-6 mb-8">
        {['en', 'de', 'fr'].map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            className={`text-xs uppercase tracking-widest transition-all ${lang === l ? 'text-black font-bold border-b border-black pb-1' : 'text-gray-400 hover:text-black'}`}
          >
            {l === 'en' ? 'English' : l === 'de' ? 'Deutsch' : 'Français'}
          </button>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-wrap justify-center gap-2 mb-10 border-b border-gray-100 pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-[10px] md:text-xs uppercase tracking-[0.2em] transition-all ${activeTab === tab.id ? 'bg-black text-white' : 'text-gray-400 hover:text-black border border-gray-100'}`}
          >
            {tab.label[lang]}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === 'bio' && (
        <div className="space-y-6 text-base md:text-lg font-light leading-relaxed text-gray-700">
          {BIO_CONTENT[lang].map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      )}

      {activeTab === 'festivals' && (
        <ul className="space-y-4">
          {CV_DATA.festivals[lang].map((item, idx) => (
            <li key={idx} className="text-gray-700 font-light leading-relaxed pl-4 border-l-2 border-gray-100 hover:border-black transition-colors">
              {item}
            </li>
          ))}
        </ul>
      )}

      {activeTab === 'awardsAndScholarships' && (
        <ul className="space-y-6">
          {CV_DATA.awardsAndScholarships[lang].map((item, idx) => (
            <li key={idx} className="text-gray-700 font-light leading-relaxed pl-4 border-l-2 border-gray-100 hover:border-black transition-colors">
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const CalendarContent = () => {
  const [viewingWork, setViewingWork] = useState(null);

  const handleViewScore = (work) => {
    setViewingWork(work);
  };

  const handleCloseScore = () => {
    setViewingWork(null);
  };

  // Group archive events by year
  const archiveByYear = EVENTS_DATA.archive.reduce((acc, evt) => {
    const year = evt.date.substring(0, 4);
    if (!acc[year]) {
      acc[year] = [];
    }
    acc[year].push(evt);
    return acc;
  }, {});

  // Sort years descending
  const sortedYears = Object.keys(archiveByYear).sort((a, b) => b - a);

  return (
    <div className="space-y-12">
      <div>
        <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-gray-400 mb-6">Upcoming</h3>
        <div className="grid gap-4">
          {EVENTS_DATA.upcoming.map(evt => {
            const matchedWork = findMatchingWork(evt.title);
            return (
              <div key={evt.id} className="group flex flex-col md:flex-row md:items-start bg-gray-50 p-6 transition-all hover:bg-black hover:text-white">
                <div className="md:w-40 mb-2 md:mb-0 flex-shrink-0">
                  <div className="text-xl font-light tracking-tighter group-hover:text-white/80">{evt.date}</div>
                  {evt.time && <div className="text-sm opacity-60">{evt.time} Uhr</div>}
                </div>
                <div className="flex-1">
                  {matchedWork ? (
                    <h4 
                      onClick={() => handleViewScore(matchedWork)}
                      className="text-xl font-normal mb-1 uppercase tracking-wider cursor-pointer underline decoration-1 underline-offset-4 hover:decoration-2"
                    >
                      {evt.title} →
                    </h4>
                  ) : (
                    <h4 className="text-xl font-normal mb-1 uppercase tracking-wider">{evt.title}</h4>
                  )}
                  {evt.subtitle && <p className="text-sm italic opacity-70 mb-1">{evt.subtitle}</p>}
                  <p className="font-light opacity-80">{evt.ensemble}</p>
                  <p className="text-sm mt-1 opacity-60">@ {evt.venue}</p>
                  {evt.address && <p className="text-xs mt-1 opacity-50">{evt.address}</p>}
                  {evt.description && <p className="text-xs mt-3 italic opacity-50">{evt.description}</p>}
                  {evt.url && (
                    <a 
                      href={evt.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block mt-3 text-xs uppercase tracking-wider underline opacity-60 hover:opacity-100"
                    >
                      More Info →
                    </a>
                  )}
                </div>
                <div className="md:w-48 text-right flex items-center justify-end gap-2 mt-4 md:mt-0 opacity-50 text-xs uppercase tracking-widest">
                  <MapPin size={12} /> {evt.city}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-gray-400 mb-6">Archive</h3>
        
        {sortedYears.map(year => (
          <div key={year} className="mb-8">
            {/* Year Header */}
            <div className="flex items-center gap-4 mb-4">
              <h4 className="text-2xl font-extralight text-gray-300">{year}</h4>
              <div className="flex-1 h-px bg-gray-100"></div>
            </div>
            
            {/* Events for this year */}
            <div className="grid gap-2">
              {archiveByYear[year].map(evt => {
                const matchedWork = findMatchingWork(evt.title);
                return (
                  <div key={evt.id} className="flex flex-col md:flex-row md:items-center p-4 border-b border-gray-100 text-gray-500 hover:bg-gray-50 transition-colors">
                    <div className="md:w-28 font-mono text-xs flex-shrink-0">
                      {evt.date.substring(5)}
                      {evt.time && <span className="ml-1 text-gray-400">{evt.time}</span>}
                    </div>
                    <div className="flex-1 text-sm font-light">
                      {matchedWork ? (
                        <span 
                          onClick={() => handleViewScore(matchedWork)}
                          className="font-medium text-gray-800 cursor-pointer underline decoration-1 underline-offset-2 hover:decoration-2 hover:text-black"
                        >
                          {evt.title} →
                        </span>
                      ) : (
                        <span className="font-medium text-gray-800">{evt.title}</span>
                      )}
                      {evt.subtitle && <span className="text-gray-400 text-xs ml-1">({evt.subtitle})</span>}
                      <span className="text-gray-400"> / {evt.ensemble}</span>
                      {evt.description && <span className="text-gray-300 text-xs block mt-1">{evt.description}</span>}
                      {evt.url && (
                        <a 
                          href={evt.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-xs text-gray-400 hover:text-black underline ml-2"
                        >
                          Info
                        </a>
                      )}
                    </div>
                    <div className="md:w-40 text-right text-[10px] uppercase tracking-widest mt-2 md:mt-0">{evt.city}</div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Score Viewer within Calendar */}
      {viewingWork && (
        <ScoreViewer work={viewingWork} onClose={handleCloseScore} />
      )}
    </div>
  );
};

const WorksContent = () => {
  const [selectedWork, setSelectedWork] = useState(null);
  const [filterYear, setFilterYear] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');

  const years = getUniqueYears();
  const categories = getUniqueCategories();

  const filteredWorks = WORKS_DATA.filter(work => {
    const yearMatch = filterYear === 'all' || work.year === parseInt(filterYear);
    const categoryMatch = filterCategory === 'all' || work.category === filterCategory;
    return yearMatch && categoryMatch;
  });

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <p className="text-sm text-gray-500 italic">Scores are available for viewing only. Downloads are disabled to protect copyright.</p>
        <p className="text-sm text-gray-500 italic">For full score PDFs, please contact directly.</p>
      </div>

      {/* Filters */}
      <div className="space-y-6 mb-8">
        {/* Year Filter */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-3 font-medium">Year</h4>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilterYear('all')}
              className={`px-3 py-1.5 text-xs uppercase tracking-wider transition-all ${filterYear === 'all' ? 'bg-black text-white' : 'border border-gray-200 text-gray-500 hover:border-black'}`}
            >
              All
            </button>
            {years.map(year => (
              <button
                key={year}
                onClick={() => setFilterYear(year.toString())}
                className={`px-3 py-1.5 text-xs uppercase tracking-wider transition-all ${filterYear === year.toString() ? 'bg-black text-white' : 'border border-gray-200 text-gray-500 hover:border-black'}`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        {/* Instrumentation Filter (by category) */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-3 font-medium">Instrumentation</h4>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilterCategory('all')}
              className={`px-3 py-1.5 text-xs uppercase tracking-wider transition-all ${filterCategory === 'all' ? 'bg-black text-white' : 'border border-gray-200 text-gray-500 hover:border-black'}`}
            >
              All
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-3 py-1.5 text-xs uppercase tracking-wider transition-all ${filterCategory === cat ? 'bg-black text-white' : 'border border-gray-200 text-gray-500 hover:border-black'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Works Count */}
      <div className="text-xs text-gray-400 uppercase tracking-wider mb-4">
        {filteredWorks.length} work{filteredWorks.length !== 1 ? 's' : ''} found
      </div>

      {/* Works List */}
      <div className="grid gap-3">
        {filteredWorks.map(work => (
          <div key={work.id} data-work-id={work.id} className="group flex flex-col md:flex-row md:items-center p-4 border border-gray-100 hover:border-black transition-colors">
            <div className="flex-1">
              <h4 className="font-medium text-gray-900">{work.title}</h4>
              <p className="text-sm text-gray-500">{work.instrumentation}</p>
            </div>
            <div className="flex items-center gap-3 mt-3 md:mt-0 flex-wrap">
              {work.duration && <span className="text-xs text-gray-400">{work.duration}</span>}
              <span className="text-xs text-gray-300">{work.year}</span>
              {work.audioUrl && (
                <a 
                  href={work.audioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 text-xs uppercase tracking-wider border border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white transition-colors"
                >
                  Listen
                </a>
              )}
              {work.pdfUrl ? (
                <button 
                  onClick={() => setSelectedWork(work)}
                  className="px-3 py-1.5 text-xs uppercase tracking-wider bg-black text-white hover:bg-gray-800 transition-colors"
                >
                  View Score
                </button>
              ) : (
                <span className="px-3 py-1.5 text-xs uppercase tracking-wider text-gray-300 border border-gray-200">
                  No Score
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* No results */}
      {filteredWorks.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          No works found matching the selected filters.
        </div>
      )}

      {/* Score Viewer Modal */}
      {selectedWork && (
        <ScoreViewer work={selectedWork} onClose={() => setSelectedWork(null)} />
      )}
    </div>
  );
};

const TextsContent = () => (
  <div className="space-y-8">
    <div className="grid gap-6">
      {TEXTS_DATA.map(item => (
        <div key={item.id} className="p-6 border border-gray-100 hover:border-black transition-colors">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
            <h4 className="font-medium text-gray-900 text-base leading-snug">{item.title}</h4>
            <span className="text-xs text-gray-400 font-mono flex-shrink-0">{item.date}</span>
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-3">{item.journal}</p>
          {item.abstract && (
            <p className="text-sm text-gray-500 font-light leading-relaxed mb-4">{item.abstract}</p>
          )}
          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs uppercase tracking-wider underline text-gray-400 hover:text-black transition-colors"
            >
              Read →
            </a>
          )}
        </div>
      ))}
    </div>
  </div>
);

const PhotosContent = () => {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);

  const navigatePhoto = (direction) => {
    if (selectedPhotoIndex === null) return;
    const newIndex = selectedPhotoIndex + direction;
    if (newIndex >= 0 && newIndex < CONCERT_PHOTOS.length) {
      setSelectedPhotoIndex(newIndex);
    }
  };

  return (
    <div className="space-y-8">
      {/* Photo Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CONCERT_PHOTOS.map((photo, index) => (
          <div 
            key={photo.id} 
            className="group relative aspect-[4/3] overflow-hidden cursor-pointer bg-gray-100"
            onClick={() => setSelectedPhotoIndex(index)}
          >
            <img 
              src={photo.url} 
              alt={photo.caption} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end">
              <p className="text-white text-xs p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                {photo.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedPhotoIndex !== null && CONCERT_PHOTOS[selectedPhotoIndex] && (
        <div className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center">
          <button 
            onClick={() => setSelectedPhotoIndex(null)}
            className="absolute top-4 right-4 z-10 p-2 text-white hover:text-gray-300 transition-colors"
          >
            <X size={28} />
          </button>
          
          {selectedPhotoIndex > 0 && (
            <button 
              onClick={() => navigatePhoto(-1)}
              className="absolute left-4 p-2 text-white hover:text-gray-300 transition-colors"
            >
              <ChevronLeft size={36} />
            </button>
          )}
          
          {selectedPhotoIndex < CONCERT_PHOTOS.length - 1 && (
            <button 
              onClick={() => navigatePhoto(1)}
              className="absolute right-4 p-2 text-white hover:text-gray-300 transition-colors"
            >
              <ChevronRight size={36} />
            </button>
          )}

          <div className="max-w-5xl max-h-[85vh] mx-4">
            <img 
              src={CONCERT_PHOTOS[selectedPhotoIndex].url} 
              alt={CONCERT_PHOTOS[selectedPhotoIndex].caption}
              className="max-w-full max-h-[80vh] object-contain"
            />
            <p className="text-white/80 text-center mt-4 text-sm">
              {CONCERT_PHOTOS[selectedPhotoIndex].caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

const ContactContent = () => (
  <div className="flex flex-col items-center justify-center h-full text-center space-y-16 py-12">
    <div className="space-y-4">
      <h3 className="text-[10px] font-bold uppercase tracking-[0.5em] text-gray-400">Direct Inquiries</h3>
      <a href="mailto:jiayinghe.music@gmail.com" className="text-xl md:text-3xl font-light hover:text-blue-600 transition-colors border-b border-transparent hover:border-blue-600 pb-1">
        jiayinghe.music@gmail.com
      </a>
    </div>

    <div className="flex flex-wrap justify-center gap-6 md:gap-12">
      {[
        { label: 'SoundCloud', icon: <Music size={20} />, url: 'https://soundcloud.com/8ghtlom8bgsd' },
        { label: 'Instagram', icon: <User size={20} />, url: 'https://www.instagram.com/jiaying_he_' },
        { label: 'Facebook', icon: <Facebook size={20} />, url: 'https://www.facebook.com/share/1GERdRK27j' }
      ].map((social) => (
        <a 
          key={social.label}
          href={social.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="group flex flex-col items-center gap-3 text-gray-400 hover:text-black transition-all"
        >
          <div className="p-5 border border-gray-100 rounded-full group-hover:border-black group-hover:bg-black group-hover:text-white transition-all">
            {social.icon}
          </div>
          <span className="text-[10px] uppercase tracking-[0.3em] font-medium">{social.label}</span>
        </a>
      ))}
    </div>

    {/* Location */}
    <div className="pt-8 border-t border-gray-100">
      <p className="text-xs uppercase tracking-[0.3em] text-gray-400">
        Based in Essen / Mannheim / Paris
      </p>
    </div>
  </div>
);

// --- MAIN APP ---
export default function App() {
  const [activeSection, setActiveSection] = useState(null);
  
  return (
    <div className="relative w-full min-h-screen font-sans text-gray-900 overflow-hidden bg-black select-none">
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src={BACKGROUND_IMAGE}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale"
          style={{
            minWidth: '100vw',
            minHeight: '100vh',
            objectFit: 'cover'
          }}
        />
      </div>
      
      {/* Overlay */}
      <div className="absolute inset-0 z-0 bg-black/40 mix-blend-multiply" />

      {/* CV Download Button */}
      <a 
        href={CV_FILE}
        download="CV_Jiaying_He.pdf"
        className="fixed top-6 right-6 z-20 px-4 py-2 bg-white/10 backdrop-blur-sm text-white/80 hover:bg-white hover:text-black transition-all text-xs uppercase tracking-widest flex items-center gap-2 border border-white/20"
      >
        <Download size={14} /> CV
      </a>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6 text-white">
        
        {/* Name */}
        <div className={`transition-all duration-1000 ${activeSection ? 'opacity-0 -translate-y-20 scale-95 pointer-events-none' : 'opacity-100 translate-y-0 scale-100'}`}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extralight tracking-[0.2em] text-center uppercase leading-tight mb-4 whitespace-nowrap">
            Jiaying He
          </h1>
          <div className="flex items-center justify-center gap-4 text-white/40">
            <div className="h-px w-8 bg-white/20"></div>
            <p className="tracking-[0.5em] text-sm md:text-base lg:text-lg uppercase font-light">
              Composer
            </p>
            <div className="h-px w-8 bg-white/20"></div>
          </div>
        </div>

        {/* Navigation */}
        <div className={`mt-20 md:mt-32 flex flex-wrap justify-center gap-6 md:gap-10 transition-all duration-1000 delay-200
          ${activeSection ? 'opacity-0 translate-y-20 pointer-events-none' : 'opacity-100 translate-y-0'}`}>
          {[
            { id: 'bio', label: 'Biography' },
            { id: 'calendar', label: 'Calendar' },
            { id: 'works', label: 'Works' },
            { id: 'texts', label: 'Texts' },
            { id: 'photos', label: 'Photos' },
            { id: 'contact', label: 'Contact' }
          ].map(nav => (
            <button 
              key={nav.id}
              onClick={() => setActiveSection(nav.id)}
              className="group relative px-4 py-2 text-sm tracking-[0.4em] uppercase font-light text-white/70 hover:text-white transition-colors"
            >
              {nav.label}
              <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-500 group-hover:w-full"></span>
            </button>
          ))}
        </div>

      </div>

      {/* Footer */}
      <div className={`fixed bottom-8 w-full text-center z-10 text-white/20 text-[9px] tracking-[0.4em] uppercase transition-opacity duration-1000 ${activeSection ? 'opacity-0' : 'opacity-100'}`}>
        <div>© 2026 Jiaying He • Composer</div>
        <div className="mt-1">Website by Ziheng Sun</div>
      </div>

      {/* Modals */}
      {activeSection === 'bio' && (
        <ModalWrapper title="Biography" onClose={() => setActiveSection(null)}>
          <BioContent />
        </ModalWrapper>
      )}
      {activeSection === 'calendar' && (
        <ModalWrapper title="Calendar" onClose={() => setActiveSection(null)}>
          <CalendarContent />
        </ModalWrapper>
      )}
      {activeSection === 'works' && (
        <ModalWrapper title="Works" onClose={() => setActiveSection(null)}>
          <WorksContent />
        </ModalWrapper>
      )}
    {activeSection === 'texts' && (
      <ModalWrapper title="Texts" onClose={() => setActiveSection(null)}>
        <TextsContent />
      </ModalWrapper>
    )}
      {activeSection === 'photos' && (
        <ModalWrapper title="Concert Photos" onClose={() => setActiveSection(null)}>
          <PhotosContent />
        </ModalWrapper>
      )}
      {activeSection === 'contact' && (
        <ModalWrapper title="Contact" onClose={() => setActiveSection(null)}>
          <ContactContent />
        </ModalWrapper>
      )}

      {/* Styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f9f9f9;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e0e0e0;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #000;
        }
      `}} />

      {/* Vercel Web Analytics */}
      <Analytics />

    </div>
  );
}
