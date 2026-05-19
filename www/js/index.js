function ajouterTache() {
    const task = document.getElementById('task');
    const enCours = document.getElementById('listeEnCours');
    const terminees = document.getElementById('listeTerminees');

    if (task.value) {
        const newItem = document.createElement('li');
        newItem.textContent = task.value;

        $(newItem).on('swiperight', function () {
            if (this.parentNode === enCours) {
                document.getElementById('blocTerminees').hidden = false;
                terminees.appendChild(this);
            } else {
                document.getElementById('blocEnCours').hidden = false;
                enCours.appendChild(this);
            }

            $(enCours).listview('refresh');
            $(terminees).listview('refresh');

            verifierListes();
        });

        $(newItem).on('swipeleft', function () {
            const parent = this.parentNode;

            $(this).hide('slow', function () {
                $(this).remove();

                $(enCours).listview('refresh');
                $(terminees).listview('refresh');

                verifierListes();
            });
        });

        document.getElementById('blocEnCours').hidden = false;

        enCours.appendChild(newItem);
        $(enCours).listview('refresh');

        task.value = "";
        task.select();
    }
}

function verifierListes() {
    const enCours = document.getElementById('listeEnCours');
    const terminees = document.getElementById('listeTerminees');

    document.getElementById('blocEnCours').hidden = enCours.children.length === 0;
    document.getElementById('blocTerminees').hidden = terminees.children.length === 0;
}

function reinitialiser() {
    document.getElementById('listeEnCours').innerHTML = "";
    document.getElementById('listeTerminees').innerHTML = "";

    document.getElementById('blocEnCours').hidden = true;
    document.getElementById('blocTerminees').hidden = true;

    document.getElementById('task').value = "";
}