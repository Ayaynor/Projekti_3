# Bucket list (jatkokehitetty versio)

**Tekijät:** Elina ja Ronja

## Projektisuunnitelma

### Projektin idea

Luoda verkkosivusto, jonka ideana on toimia henkilökohtaisena muistilistana asioista, saavutuksista ja kokemuksista, joita henkilö haluaa kokea oman elämän aikana


**Nyt kuitenkin projekti1 verrattuna paranneltuna versiona**

### Suunnitellut toiminnot

- Asian, saavutuksen tai kokemuksen lisääminen listaan ja validointi (virheilmoitus tulee, jos vaatimukset eivät täyty)
- Toteutuneen asian, saavutuksen tai kokemuksen merkintä suoritetuksi (konfettien ja pienen ilmoituksen kera) tai poistaminen varmistuksen kautta, sekä tehtyjen asioiden automaattinen siirtyminen listan pohjalle
- Toteutuneiden haaveiden/unelmien lukumäärä sekä kategoriakohtaisissa laskureissa että kokonaislaskurissa

### Rautalankamalli / luonnos

**Ei koettu tarvetta piirtää uusia versioita, sillä pohja vastaa alkuperäistä. Lisäksi ainoa rautalankamalliin lisättävä ns. suurempi muutos olisi ollut kaikki unelmat yhteen laskeva laskuri**

Työpöytämalli:
![Työpöytämalli verkkosivusta](images/WireframeDesktop.png)
Mobiilimalli:
![Mobiilimalli verkkosivusta](images/WireframeMobile.png)

## Verkkolinkit

- **Julkaistu sovellus:** [Projekti3_BucketList](https://projekti3bucketlist.netlify.app/)
- **GitHub-repositorio:** [Projekti3_Repository](https://github.com/Ayaynor/Projekti_3)
- **Aiempi versio:** [Bucket List - Elina & Ronja](https://elinasofia.github.io/Projekti_1_DOM_Skriptaus/)

## Tietoja sovelluksesta

**[Bucket list]** on verkkosovellus, jonka tarkoitus on antaa käyttäjälle mahdollisuus listata haaveita ja unelmia.

Käyttäjä voi kirjata haaveen tai unelman tekstikenttään, valita sille sopivaksi koetun kategorian alasvetovalikosta ja lisätä unelman kategorian mukaiseen korttiin.

Valmiiksi määriteltyihin kategorioihin sisältyy:
Travel & Experiences, Culture & Creativity, Lifestyle & Well-being

Kun haave/unelma on kirjattu korttiin, voi käyttäjä klikata sen suoritetuksi tai poistaa sen kokonaan. Samalla sekä kategoriakohtaiset laskurit että yläreunan kokonaislaskuri päivittyvät, ja suoritetut haaveet siirtyvät automaattisesti listan alapuolelle.

### Mitä muuttui aiempaan versioon verrattuna?

- **Kokonaislaskuri ja automaattinen järjestys:** Mukaan lisättiin kokonaislaskuri kaikille unelmille yhteensä, ja ruksitut haaveet siirtyvät nyt automaattisesti listan pohjalle.
- **jQuery ja ulkoiset kirjastot:** Perus-DOM-koodia siistittiin ja siirryttiin jQueryyn. Lisäksi mukaan tuotiin Canvas Confetti (konfetit suoritetusta haaveesta), SweetAlert2 (ilmoitukset ja varmistus poistoon) sekä Google Fonts (Playfair Display ja Quicksand).
- **Ulkoasun hiominen:** Muutettiin visuaalista ilmettä alkuperäisestä

## Teknologiat

Kuvaile, mitä teknologioita käytit ja mikä niiden rooli oli projektissasi.

- HTML – sivun rakenne ja ulkoisten kirjastojen/fonttien tuominen
- CSS – ulkoasu ja asettelu
- JavaScript ja jQuery – toiminnallisuus, DOM-scriptaus, lomakkeen validointi, listan järjestäminen, animaatiot sekä konfetti- ja popup-kirjastojen käyttö
- localStorage – tietojen tallentaminen selaimeen

## Sovelluksen käyttö

Instructions:
1. Open the webpage -> [(https://projekti3bucketlist.netlify.app/)]
2. Fill in what you want to achieve and select a relevant category.
3. Click the "Add item"-button. (The dream will be placed according to the category you selected)
4. When you have completed a dream, click the checkbox on the right. (Confetti & toast will appear, completed items move to the bottom, and counters update accordingly)
5. If you want to delete a dream, click the "x" (delete-button) and confirm that you want to delete it by clicking the delete button on the pop-up.
6. All dreams will be saved to your Local Storage, so even if you leave the site, it will remember what was there.

## Sovelluksen käynnistäminen paikallisesti

1. Kloonaa tai lataa tämä repositorio omalle koneellesi.
2. Avaa projektikansio.
3. Avaa `index.html` selaimessa.

## Kuvakaappaukset

Toimiva verkkosivu:
![Toimiva verkkosivu](images/working_webpage.png)

Teksti alle 3 merkkiä - error:
![Teksti alle 3 merkkiä - error](images/text_length_error.png)

Kategoria ei valittuna - error:
![Kategoria ei valittuna - error](images/category_error.png)

## Tunnetut virheet / puutteet

**Ei tunnettuja virheitä.**

## Työn jakautuminen

Projekti toteutettiin yhteistyönä Discordin välityksellä ja työ jakautui tasapuolisesti. 

- Tekijä 1: Elina Miasnikova
- Tekijä 2: Ronja Huotari

## Oma arvio ja oppimisen reflektointi

### Kehitys ja vertailu vanhaan versioon

- **Toiminnallisuus ja fiilis:** Ensimmäisessä versiossa oli hyvät perustoiminnot, ja nyt saatiin mukaan juuri niitä asioita, joita aiemmin toivottiin (kuten kokonaislaskuri ja ruksittujen siirtyminen listan pohjalle) sekä kivat lisäefektit ja varmistukset.
- **Koodi ja ylläpito:** jQueryn ja yhteisen kategorialistan myötä koodi tuntuu selkeämmältä, ja ulkoiset kirjastot toivat valmiita juttuja ilman että kaikkea tarvitsi rakentaa tyhjästä.

### Reflektointi

- Missä onnistuin? Meidän mielestä toteutunut verkkosivu on kaikinpuolin onnistunut omien ja tehtävänannon mukaisten tavoitteiden mukaisesti (-video).

- Mikä oli haastavaa? Tuntui, että tässä projektissa mieleen ei jäänyt mitään erityisen haastavaa.

- Mitä parantaisin, jos aikaa olisi enemmän? Alkuperäisessäkin projektissa mainittiin jo kirjatun unelman muokkaamisesta jälkikäteen. Tätä ei kuitenkaan nyt toteutettu, eli se voisi olla sellainen seikka.

- Mitä opin HTML:stä, CSS:stä, JavaScriptistä ja DOM-skriptauksesta? Ainakin valmiiden kirjastojen (Canvas Confetti ja SweetAlert2) hyödyntäminen.

- Mikä jäi epäselväksi tai mistä haluaisin oppia lisää? Ei tule mainittavaa mieleen.

- Oma arvio projektista: **8/10 pistettä**

## Lähteet ja kiitokset

- Kurssimateriaali
- [W3Schools](https://www.w3schools.com/)
- [W3Schools – jQuery Get Started](https://www.w3schools.com/jquery/jquery_get_started.asp)
- [MDN Web Docs](https://developer.mozilla.org/en-US/)
- [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- [SweetAlert2](https://sweetalert2.github.io/)
- [Google Fonts](https://fonts.google.com/)

- Kuvat:
  - Taustakuva - Vapaasti käytettävä kuva Pixabayn kuvapankista
  - Wireframet - Itse piirretty Krita sovelluksella ja piirtopöydällä
  - Kuvakaappaukset omasta tekeleestä.

- Käytetty tekoälytyökalu: Copilot
  - Miten työkalua käytettiin: VS Coden sisällä käytetty kirjaamisen nopeuttamiseksi, kun ehdotus vastannut sitä mitä aiottu kirjata.

- Käytetty tekoälytyökalu: Gemini
  - Ideoiminen

- Käytetty tekoälytyökalu: Claude
  - Koodin eheyden varmistaminen.

## Lisenssi

Tämä projekti on lisensoitu MIT-lisenssillä.

Lisätietoa lisenssin lisäämisestä GitHub-projektiin:
https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-license-to-a-repository