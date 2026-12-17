(() => {
  const translations = {
    nl: {
      skip: "Naar de inhoud", navigation: "Hoofdnavigatie", language: "Taal",
      ceremony: "Ceremonie", receptionDinner: "Receptie & diner", party: "Feest", practical: "Praktisch", gift: "Cadeau", contact: "Contact",
      rsvpTitle: "RSVP",
      pavilion: "Lijnillustratie van het Vondelparkpaviljoen in Amsterdam",
      collegeHotel: "Lijnillustratie van het College Hotel in Amsterdam",
      partyArt: "Lijnillustratie van een discobal en een cocktailglas",
      paintingDay: "Schilderij van het Vondelparkpaviljoen op een zonnige dag, met oranje parasols en een vijver vol bloemen op de voorgrond",
      paintingEvening: "Schilderij van het Vondelparkpaviljoen in de avond, met verlichte ramen, lichtsnoeren onder de parasols en een vijver op de voorgrond",
      paintingCollegeHotel: "Schilderij van het College Hotel in Amsterdam, met een rode loper naar de entree en een boom voor de gevel",
      invited: "Lieve familie en vrienden,", inviteLine: "gaan trouwen!",
      invitation: "Op zaterdag 22 mei 2027 geven wij elkaar het jawoord, en dat vieren we heel graag met jou.",
      weddingDate: "Zaterdag 22 mei 2027", venues: "College Hotel & Vondelparkpaviljoen · Amsterdam",
      nextChapter: "Kom je ook?", yourReply: "Jouw antwoord", deadline: "Graag vóór 1 april 2027",
      rsvpIntro: "Laat het ons hieronder even weten, dan kunnen wij alles goed voorbereiden.",
      prototypeNote: "Prototype: je antwoord wordt alleen op dit apparaat bewaard en niet naar ons verstuurd.",
      name: "Je naam", attending: "Ben je erbij?", yes: "Ja, ik ben erbij!", no: "Helaas, ik kan er niet bij zijn",
      diet: "Dieetwensen of allergieën (optioneel)", dietPlaceholder: "Bijv. vegetarisch, glutenvrij of een notenallergie",
      partySize: "Met hoeveel personen kom je?", partySizeHint: "Zijn jullie samen uitgenodigd? Kies dan ‘2 personen’.",
      onePerson: "1 persoon", twoPeople: "2 personen", partnerName: "Naam van je partner",
      invalidPartner: "Vul de naam van je partner in.", menu: "Menu",
      note: "Wil je ons nog iets laten weten? (optioneel)", save: "RSVP-concept bewaren", viewDetails: "Bekijk alle details",
      saved: "Je RSVP-concept is op dit apparaat bewaard, maar niet verstuurd. Via ‘Bekijk alle details’ lees je alles over onze dag.",
      restored: "Je bewaarde concept is geladen. Het is nog niet naar ons verstuurd.",
      storageError: "Je concept kon niet worden bewaard. Controleer of je browser lokale opslag toestaat. Er is niets verstuurd.",
      restoreError: "Je bewaarde concept kon niet worden geladen. Vul het formulier opnieuw in. Er is niets verstuurd.",
      invalidName: "Vul je naam in.",
      chapter1: "01 — Het jawoord", chapter2: "02 — Proosten & aan tafel", chapter3: "03 — Feest tot in de late uurtjes",
      chapter4: "04 — Goed om te weten", chapter5: "05 — Iets liefs", chapter6: "06 — Vragen?",
      ceremonyCopy: "Op zaterdag 22 mei 2027 zeggen we ‘ja’ tegen elkaar in het College Hotel in Amsterdam. Na de ceremonie gaan we naar het Vondelparkpaviljoen voor de receptie.",
      dinnerCopy: "Rond 16:00 komen we aan in het Vondelparkpaviljoen. Daar proosten we tijdens de receptie op de liefde, en om 18:00 schuiven we aan voor een feestelijk diner.",
      partyCopy: "Helaas bieden de locaties niet genoeg plek om iedereen bij de ceremonie en het diner te hebben. Daarom pakken we het feest extra groots aan! Om 21:00 ontvangen we je heel graag in het Vondelparkpaviljoen met een walking dessert en cocktails, en daarna gaan we samen de dansvloer op.",
      practicalCopy: "Nog een paar dingen die handig zijn om te weten voor onze dag.",
      routeNote: "Route, openbaar vervoer en parkeren vind je per locatie bij Ceremonie, Receptie & diner en Feest.",
      dressCodeTitle: "Garden Attire",
      dressCodeIntro: "Garden Attire: we vieren de dag buiten, in het park, en dat mag je kleding gerust weerspiegelen. Het hoeft niet te strak of formeel — denk aan lichte kleuren en luchtige stoffen, in iets waarin je de hele dag prettig kunt lopen, zitten en dansen.",
      gateWelcome: "Welkom", gateIntro: "Vul het wachtwoord in dat je bij onze uitnodiging hebt gekregen.",
      gatePassword: "Wachtwoord", gateSubmit: "Bekijk de website", gateError: "Dat wachtwoord klopt helaas niet. Probeer het nog eens.",
      showPassword: "Wachtwoord tonen", hidePassword: "Wachtwoord verbergen",
      dress1: "Kies wat bij jou past: een jurk of rok, een (broek)pak, of een mooie combinatie",
      dress2: "Lichte kleuren, zoals pastel, lichtgrijs, beige of zand — precies de sfeer van een dag in het park",
      dress3: "Luchtige stoffen zoals linnen, katoen of crêpe; een subtiele print mag",
      dressShoes: "Tip: neem een paar comfortabele schoenen, zoals gympen, extra mee voor op de dansvloer",
      dress6: "Liever geen wit of crème (die kleur is voor de bruid) en geen zwart of andere donkere tinten",
      dressCodeTravel: "Houd er rekening mee dat je na de ceremonie nog naar het Vondelparkpaviljoen gaat, bijvoorbeeld lopend of op de fiets.",
      gettingThere: "Zo kom je er", byTransit: "Openbaar vervoer",
      collegeAccess: "Het Vondelparkpaviljoen ligt op zo’n anderhalve kilometer van het College Hotel. Is lopen, fietsen of traplopen lastig voor je? Laat het ons weten via je RSVP, dan zoeken we samen een oplossing.",
      partyBike: "De makkelijkste manier om bij het Vondelparkpaviljoen te komen: je fietst zo het park in.",
      collegeTransit: "De tramhalte Roelof Hartplein ligt vlak bij het hotel.",
      collegeParking: "Kom je de hele dag? Parkeer dan in Q-Park Museumplein: die garage ligt mooi tussen het College Hotel en het Vondelparkpaviljoen in, dus je auto kan er de hele dag blijven staan. Het hotel heeft ook een eigen betaalde parkeergarage. Parkeren op straat in Oud-Zuid is beperkt en duur.",
      pavilionTransit: "Stap uit bij tramhalte Van Baerlestraat of Leidseplein. Vanaf daar is het 5 tot 10 minuten lopen door het park.",
      pavilionParking: "Het Vondelpark is autovrij. De dichtstbijzijnde parkeergarages zijn Q-Park Museumplein en Q-Park Byzantium (betaald, op een paar minuten lopen).",
      planner: "Tip: check de 9292- of GVB-app voor de actuele tramlijnen.",
      transferTitle: "Van het College Hotel naar het Vondelparkpaviljoen",
      transferIntro: "Na de ceremonie gaan we naar het Vondelparkpaviljoen. Het is maar zo’n anderhalve kilometer, dus je bent er zo. Kies gewoon wat jou het beste uitkomt.",
      byFoot: "Te voet", walkCopy: "Een mooie wandeling van ongeveer 20 minuten langs het Museumplein het Vondelpark in.",
      byBike: "Op de fiets", bikeCopy: "In ongeveer 10 minuten fiets je via de Van Baerlestraat het park in.",
      byTram: "Met de tram", tramCopy: "Neem de tram vanaf Roelof Hartplein richting Van Baerlestraat en wandel daarna nog even door het park.",
      programme: "Programma", endTime: "Einde", endTimeValue: "Uiterlijk 02:30, de precieze tijd volgt",
      tl1400: "Ontvangst in het College Hotel", tl1430: "Start van de ceremonie",
      tl1530: "Einde van de ceremonie, op naar het Vondelparkpaviljoen",
      lunchNote: "Goed om te weten: er is geen lunch. Zorg dus dat je vooraf hebt geluncht!",
      tl1600: "Receptie in het Vondelparkpaviljoen", tl1800: "Diner",
      tl2100: "Walking dessert en cocktails, en de feestgasten komen erbij",
      byCar: "Met de auto", carCopy: "Raden we niet aan. Het Vondelpark is autovrij en parkeren in de buurt is beperkt en duur. Liever niet fietsen of lopen? Neem dan een taxi.",
      goodToKnow: "Verder goed om te weten",
      stayCopy: "Blijf je na het feest in Amsterdam slapen? Boek dan op tijd. Het College Hotel heeft zelf ook kamers. Meer tips volgen hier binnenkort.",
      kids: "Kinderen", kidsCopy: "Hoe lief we jullie kleintjes ook vinden: we vieren deze dag graag met alleen volwassenen. Dank je wel voor je begrip!",
      access: "Toegankelijkheid", accessCopy: "Het Vondelparkpaviljoen heeft een lift en naast het gebouw zijn speciale parkeerplaatsen. Is lopen, fietsen of traplopen lastig voor je? Laat het ons weten via je RSVP, dan zorgen we samen dat je overal makkelijk komt.",
      giftCopy: "Dat je erbij bent, is voor ons het mooiste cadeau. Wil je ons toch iets geven? Dan vertellen we je hier binnenkort meer over onze wensen.",
      contactCopy: "Heb je een vraag, een leuk idee of wil je iets regelen voor de dag zelf? Neem gerust contact met ons op. Binnenkort vind je hier ook de gegevens van onze ceremoniemeester.",
      date: "Datum", location: "Locatie", startTime: "Aanvang", comingSoon: "Volgt binnenkort",
      directionsCollege: "Route naar het College Hotel", directionsPavilion: "Route naar het Vondelparkpaviljoen",
      parking: "Parkeren", stay: "Overnachten", dressCode: "Dresscode", wishes: "Onze wensen",
      us: "Rainier & Josefien", mc: "Ceremoniemeester", contactDetails: "Contactgegevens volgen binnenkort",
      footerNote: "Wij hebben er nu al zin in!"
    },
    en: {
      skip: "Skip to content", navigation: "Main navigation", language: "Language",
      ceremony: "Ceremony", receptionDinner: "Reception & dinner", party: "Party", practical: "Practical information", gift: "Gifts", contact: "Contact",
      rsvpTitle: "RSVP",
      pavilion: "Line illustration of Vondelparkpaviljoen in Amsterdam",
      collegeHotel: "Line illustration of the College Hotel in Amsterdam",
      partyArt: "Line illustration of a disco ball and a cocktail glass",
      paintingDay: "Painting of Vondelparkpaviljoen on a sunny day, with orange parasols and a flower-lined pond in the foreground",
      paintingEvening: "Painting of Vondelparkpaviljoen in the evening, with glowing windows, string lights under the parasols and a pond in the foreground",
      paintingCollegeHotel: "Painting of the College Hotel in Amsterdam, with a red carpet to the entrance and a tree in front of the facade",
      invited: "Dear family and friends,", inviteLine: "are getting married!",
      invitation: "On Saturday 22 May 2027 we'll say ‘I do’, and we'd love to celebrate it with you.",
      weddingDate: "Saturday 22 May 2027", venues: "College Hotel & Vondelparkpaviljoen · Amsterdam",
      nextChapter: "Will you join us?", yourReply: "Your reply", deadline: "Kindly reply before 1 April 2027",
      rsvpIntro: "Just let us know below, so we can make sure everything is ready for you.",
      prototypeNote: "Prototype: your response is saved only on this device and is not sent to us.",
      name: "Your name", attending: "Will you be there?", yes: "Yes, I'll be there!", no: "Sadly, I can't make it",
      diet: "Dietary requirements or allergies (optional)", dietPlaceholder: "E.g. vegetarian, gluten-free, or a nut allergy",
      partySize: "How many of you are coming?", partySizeHint: "Invited together? Then choose ‘2 people’.",
      onePerson: "1 person", twoPeople: "2 people", partnerName: "Your partner's name",
      invalidPartner: "Please enter your partner's name.", menu: "Menu",
      note: "Anything else you'd like to tell us? (optional)", save: "Save RSVP draft", viewDetails: "See all the details",
      saved: "Your RSVP draft is saved on this device, but has not been sent. Follow ‘See all the details’ to read all about our day.",
      restored: "Your saved draft has been loaded. It has not been sent to us.",
      storageError: "Your draft could not be saved. Check whether your browser allows local storage. Nothing has been sent.",
      restoreError: "Your saved draft could not be loaded. Please fill in the form again. Nothing has been sent.",
      invalidName: "Please enter your name.",
      chapter1: "01 — The I do", chapter2: "02 — Cheers & dinner", chapter3: "03 — Time to party",
      chapter4: "04 — Good to know", chapter5: "05 — Something lovely", chapter6: "06 — Questions?",
      ceremonyCopy: "On Saturday 22 May 2027 we'll say ‘yes’ to each other at the College Hotel in Amsterdam. After the ceremony, we'll head to the Vondelparkpaviljoen for the reception.",
      dinnerCopy: "We'll arrive at the Vondelparkpaviljoen around 16:00. There, we'll raise a glass to love at the reception, and at 18:00 we'll sit down for a festive dinner.",
      partyCopy: "Sadly, the venues don't have room for everyone at the ceremony and dinner. That's why we're going all out for the party! At 21:00, we'd love to welcome you at the Vondelparkpaviljoen with a walking dessert and cocktails, and then we'll hit the dance floor together.",
      practicalCopy: "A few more things that are good to know for our day.",
      routeNote: "You'll find directions, public transport, and parking for each venue under Ceremony, Reception & dinner, and Party.",
      dressCodeTitle: "Garden Attire",
      dressCodeIntro: "Garden Attire: we're celebrating outdoors, in the park, and your outfit can reflect that. Nothing too strict or formal — think light colours and airy fabrics, in something you can comfortably walk, sit, and dance in.",
      gateWelcome: "Welcome", gateIntro: "Please enter the password from your invitation.",
      gatePassword: "Password", gateSubmit: "View the website", gateError: "Sorry, that password isn't right. Please try again.",
      showPassword: "Show password", hidePassword: "Hide password",
      dress1: "Choose what suits you: a dress or skirt, a (trouser) suit, or a lovely combination",
      dress2: "Light colours, such as pastels, light grey, beige, or sand — just the feel of a day in the park",
      dress3: "Airy fabrics such as linen, cotton, or crêpe; a subtle print is welcome",
      dressShoes: "Tip: bring a pair of comfortable shoes, like trainers, to change into for the dance floor",
      dress6: "Please avoid white or cream (that colour is for the bride), and black or other dark shades",
      dressCodeTravel: "Keep in mind that you'll be heading to the Vondelparkpaviljoen after the ceremony, for example on foot or by bike.",
      gettingThere: "Getting there", byTransit: "Public transport",
      collegeAccess: "The Vondelparkpaviljoen is about one and a half kilometres from the College Hotel. Is walking, cycling, or taking the stairs difficult for you? Let us know in your RSVP and we'll find a solution together.",
      partyBike: "The easiest way to reach the Vondelparkpaviljoen: just cycle straight into the park.",
      collegeTransit: "The Roelof Hartplein tram stop is just by the hotel.",
      collegeParking: "Joining us for the whole day? Park at Q-Park Museumplein: it's conveniently located between the College Hotel and the Vondelparkpaviljoen, so your car can stay there all day. The hotel also has its own paid parking garage. Street parking in Oud-Zuid is limited and expensive.",
      pavilionTransit: "Get off at the Van Baerlestraat or Leidseplein tram stop. From there, it's a 5 to 10-minute walk through the park.",
      pavilionParking: "Vondelpark is car-free. The nearest parking garages are Q-Park Museumplein and Q-Park Byzantium (paid, a few minutes' walk away).",
      planner: "Tip: check the 9292 or GVB app for current tram lines.",
      transferTitle: "From the College Hotel to the Vondelparkpaviljoen",
      transferIntro: "After the ceremony, we'll head to the Vondelparkpaviljoen. It's only about one and a half kilometres, so you'll be there in no time. Just choose whatever suits you best.",
      byFoot: "On foot", walkCopy: "A lovely walk of about 20 minutes past Museumplein and into Vondelpark.",
      byBike: "By bike", bikeCopy: "It's about a 10-minute ride via Van Baerlestraat into the park.",
      byTram: "By tram", tramCopy: "Take the tram from Roelof Hartplein towards Van Baerlestraat, then enjoy a short walk through the park.",
      programme: "Schedule", endTime: "Ends", endTimeValue: "02:30 at the latest, exact time to follow",
      tl1400: "Welcome at the College Hotel", tl1430: "The ceremony begins",
      tl1530: "The ceremony ends; on to the Vondelparkpaviljoen",
      lunchNote: "Good to know: lunch is not included, so please make sure you've had lunch beforehand!",
      tl1600: "Reception at the Vondelparkpaviljoen", tl1800: "Dinner",
      tl2100: "Walking dessert and cocktails, and our party guests join us",
      byCar: "By car", carCopy: "We don't recommend it. Vondelpark is car-free and parking nearby is limited and expensive. Rather not cycle or walk? Then take a taxi.",
      goodToKnow: "Good to know",
      stayCopy: "Staying the night in Amsterdam after the party? Book early. The College Hotel has rooms too. More tips will follow here soon.",
      kids: "Children", kidsCopy: "As much as we adore your little ones, we'd love to make this an adults-only celebration. Thank you for understanding!",
      access: "Accessibility", accessCopy: "The Vondelparkpaviljoen has a lift and there are accessible parking spaces next to the building. Is walking, cycling, or taking the stairs difficult for you? Let us know in your RSVP and we'll make sure you can get everywhere easily.",
      giftCopy: "Having you there is the best gift we could wish for. Would you still like to give us something? We'll share more about our wishes here soon.",
      contactCopy: "Got a question, a fun idea, or something you'd like to arrange for the day itself? Feel free to get in touch. Our master of ceremonies' details will also appear here soon.",
      date: "Date", location: "Location", startTime: "Starts at", comingSoon: "Coming soon",
      directionsCollege: "Directions to the College Hotel", directionsPavilion: "Directions to the Vondelparkpaviljoen",
      parking: "Parking", stay: "Places to stay", dressCode: "Dress code", wishes: "Our wishes",
      us: "Rainier & Josefien", mc: "Master of ceremonies", contactDetails: "Contact details coming soon",
      footerNote: "We can't wait!"
    }
  };
  const params = new URLSearchParams(location.search);
  let language = params.get("lang") === "en" ? "en" : "nl";
  let statusKey = "";
  let statusError = false;
  const form = document.querySelector("#rsvp-form");
  const status = document.querySelector("#form-status");
  const nameInput = document.querySelector("#guest-name");
  const storageKey = "rainier-josefien-rsvp-draft-v1";
  const currentPage = location.pathname.split("/").pop() || "index.html";

  // Light access gate: keeps casual visitors out, but is not real security for a static site.
  const accessKey = "rj-access";
  const accessValue = "granted-v1";
  const passwordHash = "bc2d808d2f54434208ea3864aa8db00e64b5c4ab2bfd17279d3daeb135739eac";
  function sha256(text) {
    const k = [];
    let n = 2;
    while (k.length < 64) {
      let prime = true;
      for (let d = 2; d * d <= n; d++) if (n % d === 0) { prime = false; break; }
      if (prime) k.push((Math.cbrt(n) % 1) * 2 ** 32 | 0);
      n++;
    }
    const h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const bytes = new TextEncoder().encode(text);
    const length = Math.ceil((bytes.length + 9) / 64) * 64;
    const data = new Uint8Array(length);
    data.set(bytes);
    data[bytes.length] = 0x80;
    new DataView(data.buffer).setUint32(length - 4, bytes.length * 8);
    const view = new DataView(data.buffer);
    const rotr = (x, r) => (x >>> r) | (x << (32 - r));
    for (let i = 0; i < length; i += 64) {
      const w = new Array(64);
      for (let t = 0; t < 16; t++) w[t] = view.getUint32(i + t * 4);
      for (let t = 16; t < 64; t++) {
        const s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
        const s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
      }
      let [a, b, c, d, e, f, g, hh] = h;
      for (let t = 0; t < 64; t++) {
        const t1 = (hh + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + k[t] + w[t]) | 0;
        const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      [a, b, c, d, e, f, g, hh].forEach((v, idx) => { h[idx] = (h[idx] + v) | 0; });
    }
    return h.map(v => (v >>> 0).toString(16).padStart(8, "0")).join("");
  }

  let gate = null;
  if (document.documentElement.classList.contains("locked")) {
    gate = document.createElement("main");
    gate.className = "gate";
    gate.id = "gate";
    gate.innerHTML = `
      <div class="gate-card">
        <div class="languages gate-languages" role="group" data-i18n-aria="language" aria-label="Taal">
          <button type="button" data-language="nl" lang="nl" aria-pressed="true" aria-label="Nederlands">NL</button>
          <span aria-hidden="true">/</span>
          <button type="button" data-language="en" lang="en" aria-pressed="false" aria-label="English">EN</button>
        </div>
        <svg class="pavilion-art" viewBox="0 0 800 440" role="img" data-i18n-aria="pavilion" aria-label="Lijnillustratie van het Vondelparkpaviljoen in Amsterdam"><use href="pavilion.svg#pavilion"/></svg>
        <p class="eyebrow" data-i18n="gateWelcome">Welkom</p>
        <h1 class="invitation-names" id="gate-title"><span>Rainier</span><em>&amp;</em><span>Josefien</span></h1>
        <p class="body-copy" data-i18n="gateIntro">Vul het wachtwoord in dat je bij onze uitnodiging hebt gekregen.</p>
        <form class="gate-form" novalidate>
          <div class="field">
            <label for="gate-password" data-i18n="gatePassword">Wachtwoord</label>
            <div class="password-wrap">
              <input id="gate-password" name="password" type="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" required aria-describedby="gate-error">
              <button type="button" class="password-toggle" aria-pressed="false" data-i18n-aria="showPassword" aria-label="Wachtwoord tonen">
                <svg class="eye-open" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>
                <svg class="eye-closed" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path d="M4 20 20 4"/></svg>
              </button>
            </div>
          </div>
          <button class="primary-button" type="submit" data-i18n="gateSubmit">Bekijk de website</button>
          <p class="gate-error" id="gate-error" role="alert"></p>
        </form>
      </div>`;
    document.body.prepend(gate);
    const gateForm = gate.querySelector("form");
    const gateInput = gate.querySelector("#gate-password");
    const gateError = gate.querySelector("#gate-error");
    const gateToggle = gate.querySelector(".password-toggle");
    gateToggle.addEventListener("click", () => {
      const show = gateInput.type === "password";
      gateInput.type = show ? "text" : "password";
      gateToggle.setAttribute("aria-pressed", String(show));
      gateToggle.dataset.i18nAria = show ? "hidePassword" : "showPassword";
      gateToggle.setAttribute("aria-label", translations[language][gateToggle.dataset.i18nAria]);
      gateInput.focus();
    });
    gateForm.addEventListener("submit", event => {
      event.preventDefault();
      if (sha256(gateInput.value.trim()) === passwordHash) {
        try { localStorage.setItem(accessKey, accessValue); } catch (error) { console.error("Could not remember access", error); }
        document.documentElement.classList.remove("locked");
        gate.remove();
        gate = null;
        const main = document.querySelector("#main");
        if (main) { main.setAttribute("tabindex", "-1"); main.focus({ preventScroll: true }); }
        window.scrollTo(0, 0);
      } else {
        gateError.textContent = translations[language].gateError;
        gateInput.setAttribute("aria-invalid", "true");
        gateInput.select();
      }
    });
    gateInput.addEventListener("input", () => {
      gateError.textContent = "";
      gateInput.removeAttribute("aria-invalid");
    });
    setTimeout(() => gateInput.focus(), 0);
  }

  document.querySelectorAll(".nav a, .rsvp-button").forEach(link => {
    if (link.getAttribute("href").split(/[?#]/)[0] === currentPage) link.setAttribute("aria-current", "page");
  });

  function showStatus(key, error = false) {
    statusKey = key;
    statusError = error;
    if (status) {
      status.textContent = translations[language][key];
      status.dataset.error = String(error);
    }
  }

  function setLanguage(next, updateUrl = true) {
    language = next;
    const text = translations[language];
    document.documentElement.lang = language;
    document.title = "Rainier & Josefien — " + text[document.body.dataset.title];
    document.querySelector('meta[name="description"]').content = document.title + " · " + text.weddingDate + " · Amsterdam";
    document.querySelectorAll("[data-i18n]").forEach(element => {
      element.textContent = text[element.dataset.i18n];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(element => {
      element.setAttribute("aria-label", text[element.dataset.i18nAria]);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
      element.placeholder = text[element.dataset.i18nPlaceholder];
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(element => {
      element.alt = text[element.dataset.i18nAlt];
    });
    document.querySelectorAll("[data-language]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });
    document.querySelectorAll("[data-page-link]").forEach(link => {
      const url = new URL(link.getAttribute("href"), location.href);
      url.searchParams.set("lang", language);
      url.searchParams.delete("clawpilotTheme");
      link.href = url.href;
    });
    if (nameInput) nameInput.setCustomValidity("");
    if (statusKey) showStatus(statusKey, statusError);
    if (updateUrl) {
      const url = new URL(location.href);
      url.searchParams.set("lang", language);
      history.replaceState(null, "", url);
    }
  }

  document.querySelectorAll("[data-language]").forEach(button => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });
  setLanguage(language, false);


  const menuToggle = document.querySelector(".menu-toggle");
  if (menuToggle) {
    const setMenu = open => {
      menuToggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("menu-open", open);
    };
    menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuToggle.focus();
      }
    });
  }

  if (form) {
    const dietField = document.querySelector("#diet-field");
    const partySizeField = document.querySelector("#party-size-field");
    const partnerField = document.querySelector("#partner-field");
    const dietInput = form.elements.diet;
    const partnerInput = form.elements.partnerName;
    const updateConditionalFields = () => {
      const attending = form.elements.attendance.value === "yes";
      const together = attending && form.elements.partySize.value === "2";
      dietField.hidden = !attending;
      partySizeField.hidden = !attending;
      partnerField.hidden = !together;
      partnerInput.required = together;
      partnerInput.setCustomValidity("");
    };
    form.querySelectorAll('input[name="attendance"], input[name="partySize"]').forEach(radio => radio.addEventListener("change", updateConditionalFields));
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const draft = JSON.parse(saved);
        const optionalText = (value, max) => value === undefined || (typeof value === "string" && value.length <= max);
        if (!draft || typeof draft.name !== "string" || !draft.name.trim() || draft.name.length > 120 ||
            !["yes", "no"].includes(draft.attendance) || typeof draft.note !== "string" || draft.note.length > 1500 ||
            !optionalText(draft.diet, 300) || !optionalText(draft.partnerName, 120) ||
            (draft.partySize !== undefined && ![1, 2].includes(draft.partySize))) {
          throw new Error("Invalid RSVP draft");
        }
        nameInput.value = draft.name;
        form.querySelector(`input[name="attendance"][value="${draft.attendance}"]`).checked = true;
        form.querySelector(`input[name="partySize"][value="${draft.partySize || 1}"]`).checked = true;
        partnerInput.value = draft.partnerName || "";
        dietInput.value = draft.diet || "";
        form.elements.note.value = draft.note;
        showStatus("restored");
      }
    } catch (error) {
      console.error("Could not load RSVP draft", error);
      showStatus("restoreError", true);
    }
    updateConditionalFields();
    nameInput.addEventListener("input", () => nameInput.setCustomValidity(""));
    partnerInput.addEventListener("input", () => partnerInput.setCustomValidity(""));
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!nameInput.value.trim()) {
        nameInput.setCustomValidity(translations[language].invalidName);
        nameInput.reportValidity();
        return;
      }
      const attendance = form.elements.attendance.value;
      const partySize = attendance === "yes" ? Number(form.elements.partySize.value) : 1;
      if (partySize === 2 && !partnerInput.value.trim()) {
        partnerInput.setCustomValidity(translations[language].invalidPartner);
        partnerInput.reportValidity();
        return;
      }
      const draft = {
        name: nameInput.value.trim(),
        attendance,
        partySize,
        partnerName: partySize === 2 ? partnerInput.value.trim() : "",
        diet: attendance === "yes" ? dietInput.value.trim() : "",
        note: form.elements.note.value.trim()
      };
      try {
        localStorage.setItem(storageKey, JSON.stringify(draft));
        showStatus("saved");
      } catch (error) {
        console.error("Could not save RSVP draft", error);
        showStatus("storageError", true);
      }
    });
  }
})();