// Tehty muutos: Alkuperäisen document.addEventListener('DOMContentLoaded', ...) sijaan käytetään jQueryn valmiusfunktiota
$(function () {

    // Tehty muutos: Kategoriat on koottu yhteen taulukkoon, jotta samaa listaa ei tarvitse toistaa useassa funktiossa
    const categories = ['cat-travel', 'cat-culture', 'cat-lifestyle'];

    // Tallennetaan tarvittavat elementit muuttujiin (Tehty muutos: haetaan jQuery-valitsimilla getElementById:n sijaan)
    const form = $('#bucket-form'); // Lomake unelmia varten
    const input = $('#item-input'); // Tekstikenttä unelmia varten
    const categorySelect = $('#category-select'); // Alasvetovalikko kategorialle
    const errorMessage = $('#error-message'); // Virheilmoituksen paikka

    loadFromLocalStorage(); // Ladataan tallennetut unelmat LocalStoragesta

    // Lomakkeen lähetyksen event listener (Tehty muutos: jQueryn .on('submit', ...))
    form.on('submit', (e) => {
        e.preventDefault();
        resetValidation();

        // Haetaan syötteen arvo ja valittu kategoria (Tehty muutos: .val() ja .trim())
        const textValue = input.val().trim();
        const selectedCategory = categorySelect.val();
        let isValid = true;

        // Tarkistetaan onko tekstikenttään kirjoitettu vähintään 3 merkkiä (Tehty muutos: addClass ja .text())
        if (textValue.length < 3) {
            input.addClass('invalid');
            errorMessage.text('Dream must be at least 3 characters long.');
            isValid = false;
        }

        // Tarkistetaan onko kategoria valittu
        if (!selectedCategory) {
            categorySelect.addClass('invalid');
            if (!errorMessage.text()) {
                errorMessage.text('Choose a category.');
            }
            isValid = false;
        }

        // Mikäli kaikki yllä ok, unelma lisätään listaan
        if (!isValid) return;

        addItemToList(textValue, selectedCategory, false);
        saveToLocalStorage();

        // Tyhjennetään lomakekentät lisäyksen jälkeen (Tehty muutos: .val(''))
        input.val('');
        categorySelect.val('');
    });

    // Tehty muutos: Uusi funktio, joka siirtää toteutuneet unelmat (.completed) kategorialistan alapuolelle
    function sortListItems(listUl) {
        const items = listUl.children('li').get();
        items.sort((a, b) => {
            const aDone = $(a).hasClass('completed') ? 1 : 0;
            const bDone = $(b).hasClass('completed') ? 1 : 0;
            return aDone - bDone;
        });
        listUl.append(items);
    }

    // Funktio, joka lisää unelman listaan
    function addItemToList(text, categoryId, isCompleted = false) {
        const listUl = $('#' + categoryId); // Haetaan oikea kategoria-kortti
        if (listUl.length === 0) return;

        // Tehty muutos: Luodaan li jQueryllä ja piilotetaan aluksi .hide(), jotta se voidaan avata pehmeästi slideDownilla
        const li = $('<li>').hide();

        // Luo checkbox-elementin toteutuneen unelman merkitsemistä varten (Tehty muutos: jQuery-objekti)
        const checkbox = $('<input>', {
            type: 'checkbox',
            class: 'item-checkbox',
            checked: isCompleted
        });

        if (isCompleted) {
            li.addClass('completed');
        }

        // Havaitaan checkboxin klikkaus ja muutetaan css-luokka sen mukaan, lisäksi päivitetään kortilla oleva laskuri
        checkbox.on('change', () => {
            if (checkbox.prop('checked')) {
                li.addClass('completed');

                // Tehty muutos: Laukaistaan Canvas Confetti -efekti unelman täytyttyä
                if (typeof confetti === 'function') {
                    confetti({
                        particleCount: 100,
                        spread: 100,
                        origin: { y: 0.7 }
                    });
                }

                // Tehty muutos: Näytetään SweetAlert2-toast-ilmoitus unelman täytyttyä sivun oikeassa yläkulmassa
                if (typeof Swal !== 'undefined') {
                    Swal.fire({
                        toast: true,
                        position: 'top-end',
                        icon: 'success',
                        title: 'Dream achieved!',
                        showConfirmButton: false,
                        timer: 1800
                    });
                }
            } else {
                li.removeClass('completed');
            }

            // Tehty muutos: Järjestetään lista uudelleen, jotta ruksattu unelma siirtyy alas (tai takaisin ylös)
            sortListItems(listUl);
            updateCounters();
            saveToLocalStorage();
        });

        // Luodaan elementti korttiin, johon kirjattu unelma sijoitetaan
        const span = $('<span>', {
            class: 'item-text',
            text: text
        });

        // Luodaan div-elementti, jotta sisällön asettelu helpottuu
        const leftContainer = $('<div>', { class: 'item-left' });
        leftContainer.append(checkbox, span);

        // Luodaan poistonappi
        const deleteBtn = $('<button>', {
            text: '✕',
            class: 'delete-btn',
            title: 'Delete dream'
        });

        // Havaitaan poistonapin klikkaus ja poistetaan elementti listasta, päivitetään myös laskurit
        deleteBtn.on('click', () => {
            // Tehty muutos: Rivin poisto ja laskureiden/tallennuksen päivitys on eriytetty omaan apufunktioon
            const removeRow = () => {
                li.remove();
                updateCounters();
                saveToLocalStorage();
            };

            // Tehty muutos: Kysytään poistolle varmistus SweetAlert2-ikkunalla
            if (typeof Swal !== 'undefined') {
                Swal.fire({
                    title: 'Delete this dream?',
                    text: text,
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonText: 'Delete',
                    cancelButtonText: 'Cancel'
                }).then((result) => {
                    if (result.isConfirmed) {
                        removeRow();
                    }
                });
            } else {
                removeRow();
            }
        });

        // Lopuksi laitetaan kaikki tarvittavat elementit listaelementtiin ja päivitetään näkymä
        li.append(leftContainer, deleteBtn);
        listUl.append(li);
        sortListItems(listUl); // Tehty muutos: Järjestetään lista myös lisäyksen ja latauksen yhteydessä
        li.slideDown(200); // Tehty muutos: Pehmeä liukuväri-/liukuanimaatio rivin ilmestyessä

        updateCounters();
    }

    // Funktio, joka poistaa mahdollisesti näkyviin tulleen virheilmoituksen
    function resetValidation() {
        input.removeClass('invalid');
        categorySelect.removeClass('invalid');
        errorMessage.text('');
    }

    // Unelmalaskuri (Tehty muutos: Laskee nyt kategoriakohtaisten laskureiden lisäksi kaikkien kategorioiden yhteislaskurin)
    function updateCounters() {
        let totalAll = 0; // Tehty muutos: Kaikkien unelmien kokonaismäärä
        let completedAll = 0; // Tehty muutos: Kaikkien toteutuneiden unelmien määrä

        categories.forEach(catId => { // Käydään jokainen kategoria läpi
            const listUl = $('#' + catId); // Haetaan oikea kategoriakortti
            if (listUl.length === 0) return;

            const totalItems = listUl.find('li').length; // Lasketaan kaikki listaelementit
            const completedItems = listUl.find('li.completed').length; // Lasketaan kaikki toteutuneeksi merkatut listaelementit
            totalAll += totalItems; // Tehty muutos: Kertyy kokonaislaskuriin
            completedAll += completedItems; // Tehty muutos: Kertyy toteutuneiden kokonaislaskuriin

            const counterDiv = $('#counter-' + catId); // Etsitään laskuri-elementti, johon tulos sijoitetaan
            if (counterDiv.length > 0) {
                counterDiv.text(`${completedItems} / ${totalItems}`); // Päivitetään laskurin sisältö
            }
        });

        // Tehty muutos: Päivitetään yläreunan kokonaislaskuri (#total-counter)
        const totalCounterDiv = $('#total-counter');
        if (totalCounterDiv.length > 0) {
            totalCounterDiv.text(`Total dreams: ${completedAll} / ${totalAll}`);
        }
    }

    // Tallennetaan unelmat LocalStorageen
    function saveToLocalStorage() {
        // Käydään jokaisen kategorian ID läpi (Tehty muutos: hyödyntää koodin alussa olevaa categories-taulukkoa)
        categories.forEach(catId => {
            const listUl = $('#' + catId); // Haetaan oikea kategoria
            if (listUl.length === 0) return; // Palaa takaisin, jos kategoriaa ei löydy

            const items = listUl.find('li'); // Kerää löydetyt

            // Luodaan taulukot kerätyille tiedoille
            const texts = [];
            const states = [];

            // Käydään läpi kerätyt tiedot ja tsekataan onko klikattu toteutuneeksi vai ei
            items.each((_, liEl) => {
                const li = $(liEl);
                const text = li.find('.item-text').text();
                const isChecked = li.find('.item-checkbox').prop('checked');
                texts.push(text);
                states.push(isChecked ? '1' : '0'); // '1' = ruksattu, '0' = ei ruksattu
            });

            // Tallennetaan merkkijonoina erotinmerkillä
            localStorage.setItem(catId + '_texts', texts.join('||'));
            localStorage.setItem(catId + '_states', states.join('||'));
        });
    }

    // Hakee tallennetut tiedot
    function loadFromLocalStorage() {
        // Käydään jokaisen kategorian ID läpi (Tehty muutos: hyödyntää yläreunan categories-taulukkoa)
        categories.forEach(catId => {
            const savedTexts = localStorage.getItem(catId + '_texts');
            const savedStates = localStorage.getItem(catId + '_states');

            // Muutetaan merkkijonot takaisin taulukoiksi ja lisätään ne listaan
            if (savedTexts) {
                const texts = savedTexts.split('||');
                const states = savedStates ? savedStates.split('||') : [];

                for (let i = 0; i < texts.length; i++) {
                    if (texts[i].trim() !== '') { // Tarkistetaan, ettei rivi ole tyhjä
                        addItemToList(texts[i], catId, states[i] === '1'); // Lisätään tallennettu unelma kortille
                    }
                }
            }
        });
    }
});