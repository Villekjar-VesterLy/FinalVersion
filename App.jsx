import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home, Wifi, MapPin, BookOpen, Wrench, Sofa, Heart, Waves,
  Coffee, Palette, Bike, ThermometerSun, Flame, Utensils,
  CheckCircle2, Send, AlertTriangle, Star, Languages, ChevronRight
} from "lucide-react";
import "./styles.css";

const content = {
  da: {
    flag: "🇩🇰",
    label: "DK",
    nav: { home: "Forside", house: "Huset", area: "Området", life: "Livet", guestbook: "Gæstebog", help: "Hjælp" },
    hero: {
      eyebrow: "VESTERLY · LØNSTRUP",
      title: "Velkommen til VesterLy",
      text: "Jeres digitale guide til huset, havet og de bedste oplevelser omkring Lønstrup.",
      cta: "Start her",
      location: "Lønstrup, Hjørring"
    },
    home: {
      title: "Ankomst med ro i kroppen",
      intro: "Her finder I alt det praktiske, vores personlige favoritter og små idéer til at få mest muligt ud af opholdet.",
      dailyTitle: "Dagens idé",
      dailyText: "Pak kaffe eller et glas vin og gå mod havet ved solnedgang. Lyset over kysten er noget helt særligt.",
      favoritesTitle: "Vores favoritter"
    },
    house: {
      title: "Sådan fungerer huset",
      lead: "Alt det praktiske samlet ét sted.",
      items: [
        ["Wi-Fi", "Netværk: TNCAP9E2CAC · Kode: CvjcvpadKveH7Qyg"],
        ["Varmepumpe", "Brug auto-programmet. Sæt gerne temperaturen til 21 grader."],
        ["Brændeovn", "Brug kun tørt brænde. Husk at åbne spjældet, når I tænder op."],
        ["Køkken", "Ekstra bestik, børneservice og kaffefiltre findes i nederste skuffe."]
      ],
      checkoutTitle: "Inden I tager hjem",
      checkoutText: "Tøm køleskab, start opvaskemaskine, luk vinduer, sluk lys og læg nøglen tilbage efter aftale."
    },
    area: {
      title: "Oplev Lønstrup",
      lead: "Små anbefalinger, der gør opholdet mere lokalt og personligt.",
      rainTitle: "På en regnvejrsdag",
      rainText: "Find en god café, besøg lokale butikker, spil spil i huset og slut dagen med varme fra brændeovnen."
    },
    life: {
      title: "Livet i sommerhuset",
      lead: "Her handler det ikke kun om at være — men om at nyde.",
      sections: [
        ["☀️ Morgener", "Start dagen roligt med en kop kaffe på terrassen. Lyt til vinden i træerne og mærk stilheden."],
        ["🌊 Eftermiddage", "Tag en tur til stranden — eller hop på cyklen gennem Harerenden."],
        ["🍷 Aftener", "Når solen går ned, bliver lyset helt særligt. Det perfekte tidspunkt til et glas vin og gode samtaler."],
        ["🔥 Små øjeblikke", "Det er de små ting, der gør opholdet specielt. Tag jer tid. Slap af. Nyd det."]
      ]
    },
    guestbook: {
      title: "Gæstebog",
      lead: "Del små minder, anbefalinger og øjeblikke fra opholdet.",
      prompt: "Hvad var jeres bedste øjeblik i Lønstrup?",
      send: "Send hilsen",
      messages: [
        ["Familien Møller", "Vi elskede aftenturen til stranden og morgenkaffen på terrassen. Tak for en skøn uge!"],
        ["Sofie & Anders", "Rubjerg Knude i solnedgang var helt magisk. Vi kommer gerne igen."]
      ]
    },
    help: {
      title: "Meld noget ind",
      lead: "En venlig måde at give besked om mangler eller fejl.",
      brokenTitle: "Noget virker ikke",
      brokenText: "Fx varme, internet eller hårde hvidevarer.",
      missingTitle: "Noget mangler",
      missingText: "Fx bestik, glas, batterier eller sæbe.",
      hostTitle: "Send besked til værten",
      description: "Kort beskrivelse...",
      image: "Tilføj billede",
      send: "Send rapport"
    },
    favorites: [
      ["Havet ved solnedgang", "Gå mod havet sidst på dagen og oplev lyset over kysten. Tag tæppe, kaffe eller et glas vin med."],
      ["Café Slugten", "Her er altid hyggeligt. Stemningen er fri, og både fiskeplatterne og chili con carne er favoritter hos os."],
      ["Galleri A", "Efter vores mening et galleri i særklasse. Spændende udstillinger, smukke rammer og skønne værter."],
      ["Cykeltur gennem Harerenden", "Tag cyklen og oplev landskabet, roen og de små veje omkring Lønstrup."]
    ]
  },
  en: {
    flag: "🇬🇧",
    label: "EN",
    nav: { home: "Home", house: "House", area: "Area", life: "Life", guestbook: "Guestbook", help: "Help" },
    hero: {
      eyebrow: "VESTERLY · LØNSTRUP",
      title: "Welcome to VesterLy",
      text: "Your digital guide to the house, the sea and the best experiences around Lønstrup.",
      cta: "Start here",
      location: "Lønstrup, Hjørring"
    },
    home: {
      title: "Arrive and slow down",
      intro: "Here you will find practical information, our personal favourites and little ideas to make the most of your stay.",
      dailyTitle: "Today’s idea",
      dailyText: "Bring coffee or a glass of wine and walk towards the sea at sunset. The light over the coast is something special.",
      favoritesTitle: "Our favourites"
    },
    house: {
      title: "How the house works",
      lead: "All practical information in one calm place.",
      items: [
        ["Wi-Fi", "Network: TNCAP9E2CAC · Password: CvjcvpadKveH7Qyg"],
        ["Heat pump", "Use the auto programme. We recommend setting the temperature to 21°C."],
        ["Wood-burning stove", "Only use dry firewood. Remember to open the air vent when lighting the fire."],
        ["Kitchen", "Extra cutlery, children’s tableware and coffee filters are in the lower drawer."]
      ],
      checkoutTitle: "Before you leave",
      checkoutText: "Empty the fridge, start the dishwasher, close windows, turn off lights and return the key as agreed."
    },
    area: {
      title: "Explore Lønstrup",
      lead: "Small recommendations that make the stay feel local and personal.",
      rainTitle: "On a rainy day",
      rainText: "Find a good café, visit local shops, play games in the house and end the day by the warm stove."
    },
    life: {
      title: "Life in the summer house",
      lead: "This is not just a place to stay — it is a place to enjoy.",
      sections: [
        ["☀️ Mornings", "Start your day slowly with a cup of coffee on the terrace. Listen to the wind in the trees and enjoy the calm."],
        ["🌊 Afternoons", "Take a walk to the beach — or go for a bike ride through Harerenden."],
        ["🍷 Evenings", "As the sun sets, the light becomes truly special. Perfect for a glass of wine and good conversation."],
        ["🔥 Little moments", "It is the small things that make your stay special. Take your time. Relax. Enjoy."]
      ]
    },
    guestbook: {
      title: "Guestbook",
      lead: "Share small memories, recommendations and moments from your stay.",
      prompt: "What was your best moment in Lønstrup?",
      send: "Send note",
      messages: [
        ["The Møller family", "We loved the evening walk to the beach and morning coffee on the terrace. Thank you for a wonderful week!"],
        ["Sofie & Anders", "Rubjerg Knude at sunset was magical. We would love to come back."]
      ]
    },
    help: {
      title: "Report something",
      lead: "A friendly way to let us know if something is missing or not working.",
      brokenTitle: "Something is not working",
      brokenText: "For example heating, internet or appliances.",
      missingTitle: "Something is missing",
      missingText: "For example cutlery, glasses, batteries or soap.",
      hostTitle: "Send a message to the host",
      description: "Short description...",
      image: "Add photo",
      send: "Send report"
    },
    favorites: [
      ["Sunset by the sea", "Walk towards the sea late in the day and enjoy the light over the coast. Bring a blanket, coffee or a glass of wine."],
      ["Café Slugten", "It is always cosy here. The atmosphere is relaxed, and the fish platters and chili con carne are among our favourites."],
      ["Galleri A", "In our opinion, a gallery in a class of its own. Exciting exhibitions, beautiful rooms and wonderful hosts."],
      ["Bike ride through Harerenden", "Take the bike and enjoy the landscape, calm and small roads around Lønstrup."]
    ]
  },
  de: {
    flag: "🇩🇪",
    label: "DE",
    nav: { home: "Start", house: "Haus", area: "Umgebung", life: "Leben", guestbook: "Gästebuch", help: "Hilfe" },
    hero: {
      eyebrow: "VESTERLY · LØNSTRUP",
      title: "Willkommen in VesterLy",
      text: "Ihr digitaler Guide zum Haus, zum Meer und zu den schönsten Erlebnissen rund um Lønstrup.",
      cta: "Hier starten",
      location: "Lønstrup, Hjørring"
    },
    home: {
      title: "Ankommen und durchatmen",
      intro: "Hier finden Sie praktische Informationen, unsere persönlichen Favoriten und kleine Ideen, um Ihren Aufenthalt besonders zu machen.",
      dailyTitle: "Idee des Tages",
      dailyText: "Nehmen Sie Kaffee oder ein Glas Wein mit und gehen Sie zum Sonnenuntergang ans Meer. Das Licht über der Küste ist etwas ganz Besonderes.",
      favoritesTitle: "Unsere Favoriten"
    },
    house: {
      title: "So funktioniert das Haus",
      lead: "Alle praktischen Informationen an einem ruhigen Ort.",
      items: [
        ["Wi-Fi", "Netzwerk: TNCAP9E2CAC · Passwort: CvjcvpadKveH7Qyg"],
        ["Wärmepumpe", "Nutzen Sie das Auto-Programm. Wir empfehlen 21°C."],
        ["Kaminofen", "Bitte nur trockenes Brennholz verwenden. Beim Anzünden die Luftzufuhr öffnen."],
        ["Küche", "Zusätzliches Besteck, Kindergeschirr und Kaffeefilter finden Sie in der unteren Schublade."]
      ],
      checkoutTitle: "Vor der Abreise",
      checkoutText: "Kühlschrank leeren, Geschirrspüler starten, Fenster schließen, Licht ausschalten und den Schlüssel wie vereinbart zurücklegen."
    },
    area: {
      title: "Lønstrup erleben",
      lead: "Kleine Empfehlungen, die den Aufenthalt lokaler und persönlicher machen.",
      rainTitle: "An einem Regentag",
      rainText: "Ein schönes Café, lokale Geschäfte, Spiele im Haus und zum Abschluss ein warmer Kamin."
    },
    life: {
      title: "Leben im Ferienhaus",
      lead: "Hier geht es nicht nur darum, zu wohnen — sondern zu genießen.",
      sections: [
        ["☀️ Morgens", "Beginnen Sie den Tag ruhig mit einer Tasse Kaffee auf der Terrasse. Hören Sie den Wind in den Bäumen und genießen Sie die Ruhe."],
        ["🌊 Nachmittage", "Machen Sie einen Spaziergang zum Strand — oder eine Fahrradtour durch Harerenden."],
        ["🍷 Abende", "Wenn die Sonne untergeht, wird das Licht ganz besonders. Perfekt für ein Glas Wein und gute Gespräche."],
        ["🔥 Kleine Momente", "Es sind die kleinen Dinge, die den Aufenthalt besonders machen. Nehmen Sie sich Zeit. Entspannen Sie sich. Genießen Sie es."]
      ]
    },
    guestbook: {
      title: "Gästebuch",
      lead: "Teilen Sie kleine Erinnerungen, Empfehlungen und Momente Ihres Aufenthalts.",
      prompt: "Was war Ihr schönster Moment in Lønstrup?",
      send: "Gruß senden",
      messages: [
        ["Familie Møller", "Wir liebten den Abendspaziergang zum Strand und den Morgenkaffee auf der Terrasse. Danke für eine wunderbare Woche!"],
        ["Sofie & Anders", "Rubjerg Knude bei Sonnenuntergang war magisch. Wir kommen gerne wieder."]
      ]
    },
    help: {
      title: "Etwas melden",
      lead: "Eine einfache Möglichkeit, uns mitzuteilen, wenn etwas fehlt oder nicht funktioniert.",
      brokenTitle: "Etwas funktioniert nicht",
      brokenText: "Zum Beispiel Heizung, Internet oder Haushaltsgeräte.",
      missingTitle: "Etwas fehlt",
      missingText: "Zum Beispiel Besteck, Gläser, Batterien oder Seife.",
      hostTitle: "Nachricht an den Gastgeber senden",
      description: "Kurze Beschreibung...",
      image: "Foto hinzufügen",
      send: "Bericht senden"
    },
    favorites: [
      ["Sonnenuntergang am Meer", "Gehen Sie am späten Nachmittag zum Meer und genießen Sie das Licht über der Küste. Nehmen Sie eine Decke, Kaffee oder ein Glas Wein mit."],
      ["Café Slugten", "Hier ist es immer gemütlich. Die Atmosphäre ist ungezwungen, und Fischplatten sowie Chili con Carne gehören zu unseren Favoriten."],
      ["Galleri A", "Unserer Meinung nach eine Galerie der Extraklasse. Spannende Ausstellungen, schöne Räume und wunderbare Gastgeber."],
      ["Radtour durch Harerenden", "Steigen Sie aufs Fahrrad und erleben Sie die Landschaft, Ruhe und kleinen Wege rund um Lønstrup."]
    ]
  }
};

const navIcons = { home: Home, house: Wifi, area: MapPin, life: Sofa, guestbook: BookOpen, help: Wrench };
const favoriteIcons = [Waves, Coffee, Palette, Bike];
const houseIcons = [Wifi, ThermometerSun, Flame, Utensils];

function Card({ children, className = "" }) {
  return <div className={`card ${className}`}>{children}</div>;
}

function LanguageSwitcher({ lang, setLang }) {
  return (
    <div className="languageSwitch">
      <Languages size={15} />
      {Object.entries(content).map(([key, item]) => (
        <button key={key} onClick={() => setLang(key)} className={lang === key ? "lang activeLang" : "lang"}>
          <span>{item.flag}</span><span>{item.label}</span>
        </button>
      ))}
    </div>
  );
}

function Hero({ t, lang, setLang, setActive }) {
  return (
    <section className="hero">
      <img src="/vesterly-house.jpeg" className="heroImage" />
      <div className="heroGradient" />
      <LanguageSwitcher lang={lang} setLang={setLang} />
      <div className="brand">VESTERLY</div>
      <div className="heroTextBlock">
        <div className="eyebrow">{t.hero.eyebrow}</div>
        <h1>{t.hero.title}</h1>
        <p>{t.hero.text}</p>
        <button className="heroButton" onClick={() => setActive("life")}>
          <Heart size={16} /> {t.hero.cta}
        </button>
      </div>
    </section>
  );
}

function Nav({ active, setActive, t }) {
  const ids = ["home", "house", "area", "life", "guestbook", "help"];
  return (
    <nav className="bottomNav">
      {ids.map((id) => {
        const Icon = navIcons[id];
        return (
          <button key={id} onClick={() => setActive(id)} className={active === id ? "navItem navActive" : "navItem"}>
            <Icon size={17} />
            <span>{t.nav[id]}</span>
          </button>
        );
      })}
    </nav>
  );
}

function Favorites({ t }) {
  return (
    <div className="favorites">
      {t.favorites.map(([title, body], i) => {
        const Icon = favoriteIcons[i];
        return (
          <Card key={title} className="favoriteCard">
            <div className="favIcon"><Icon size={19} /></div>
            <div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
            <ChevronRight className="chev" size={18} />
          </Card>
        );
      })}
    </div>
  );
}

function HomeScreen({ t, setActive }) {
  return (
    <Screen>
      <Card className="arrivalCard">
        <div className="arrivalTop">
          <div>
            <div className="smallCaps">VesterLy</div>
            <h2>{t.home.title}</h2>
          </div>
          <Heart className="softIcon" />
        </div>
        <p>{t.home.intro}</p>
      </Card>

      <div className="quickGrid">
        <button className="quick" onClick={() => setActive("house")}><Wifi />{t.nav.house}</button>
        <button className="quick" onClick={() => setActive("area")}><MapPin />{t.nav.area}</button>
        <button className="quick" onClick={() => setActive("life")}><Sofa />{t.nav.life}</button>
        <button className="quick" onClick={() => setActive("guestbook")}><BookOpen />{t.nav.guestbook}</button>
      </div>

      <Card className="daily">
        <div className="smallCaps">{t.home.dailyTitle}</div>
        <h2>{t.home.dailyText}</h2>
      </Card>

      <div className="sectionHeader">
        <h2>{t.home.favoritesTitle}</h2>
        <span>4</span>
      </div>
      <Favorites t={t} />
    </Screen>
  );
}

function HouseScreen({ t }) {
  return (
    <Screen title={t.house.title} lead={t.house.lead}>
      {t.house.items.map(([title, body], i) => {
        const Icon = houseIcons[i];
        return (
          <Card key={title}>
            <div className="row">
              <div className="roundIcon"><Icon size={20} /></div>
              <div><h3>{title}</h3><p>{body}</p></div>
            </div>
          </Card>
        );
      })}
      <Card className="checkout">
        <div className="row">
          <CheckCircle2 className="greenIcon" />
          <div><h3>{t.house.checkoutTitle}</h3><p>{t.house.checkoutText}</p></div>
        </div>
      </Card>
    </Screen>
  );
}

function AreaScreen({ t }) {
  return (
    <Screen title={t.area.title} lead={t.area.lead}>
      <Favorites t={t} />
      <Card><h3>{t.area.rainTitle}</h3><p>{t.area.rainText}</p></Card>
    </Screen>
  );
}

function LifeScreen({ t }) {
  return (
    <Screen title={t.life.title} lead={t.life.lead}>
      <img src="/vesterly-sunset.jpeg" className="wideImage" />
      {t.life.sections.map(([title, body]) => (
        <Card key={title} className="lifeCard">
          <h3>{title}</h3>
          <p>{body}</p>
        </Card>
      ))}
    </Screen>
  );
}

function GuestbookScreen({ t }) {
  return (
    <Screen title={t.guestbook.title} lead={t.guestbook.lead}>
      <Card className="guestForm">
        <h3>{t.guestbook.prompt}</h3>
        <div className="fakeInput">{t.guestbook.prompt}</div>
        <button className="primary"><Send size={16} />{t.guestbook.send}</button>
      </Card>
      {t.guestbook.messages.map(([name, msg]) => (
        <Card key={name}>
          <div className="stars">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={15} fill="currentColor" />)}</div>
          <p>“{msg}”</p>
          <strong>{name}</strong>
        </Card>
      ))}
    </Screen>
  );
}

function HelpScreen({ t }) {
  return (
    <Screen title={t.help.title} lead={t.help.lead}>
      <div className="quickGrid">
        <Card><AlertTriangle className="softIcon" /><h3>{t.help.brokenTitle}</h3><p>{t.help.brokenText}</p></Card>
        <Card><Utensils className="softIcon" /><h3>{t.help.missingTitle}</h3><p>{t.help.missingText}</p></Card>
      </div>
      <Card>
        <h3>{t.help.hostTitle}</h3>
        <div className="fakeInput">{t.help.description}</div>
        <div className="fakeInput">{t.help.image}</div>
        <button className="primary full">{t.help.send}</button>
      </Card>
    </Screen>
  );
}

function Screen({ children, title, lead }) {
  return (
    <motion.main initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="screen">
      {title && <div className="pageTitle"><div className="smallCaps">VesterLy</div><h2>{title}</h2>{lead && <p>{lead}</p>}</div>}
      {children}
    </motion.main>
  );
}

function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("vesterly_language") || "da");
  const [active, setActive] = useState("home");

  useEffect(() => {
    localStorage.setItem("vesterly_language", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useMemo(() => content[lang] || content.da, [lang]);

  return (
    <div className="appShell">
      <div className="phone">
        <Hero t={t} lang={lang} setLang={setLang} setActive={setActive} />
        <AnimatePresence mode="wait">
          {active === "home" && <HomeScreen key="home" t={t} setActive={setActive} />}
          {active === "house" && <HouseScreen key="house" t={t} />}
          {active === "area" && <AreaScreen key="area" t={t} />}
          {active === "life" && <LifeScreen key="life" t={t} />}
          {active === "guestbook" && <GuestbookScreen key="guestbook" t={t} />}
          {active === "help" && <HelpScreen key="help" t={t} />}
        </AnimatePresence>
        <Nav active={active} setActive={setActive} t={t} />
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
