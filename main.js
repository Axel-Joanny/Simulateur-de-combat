let Sentinelle = {
    nom: 'Sentinelle', vie: 130, attaque: 20, precision: 0.5,
};

let Orochi = {
    nom: 'Orochi', vie: 110, attaque: 15, precision: 0.8,
};

function precision(attaquant) {
    const chance = Math.random();
    if (chance < attaquant.precision) {
        console.log(`${attaquant.nom} attaque touche`)
        return true;
    } else {
        console.log(`${attaquant.nom} attaque rate`);
        return false;
    }
}

function attaquer (attaquant, cible) {
    const attaque_perso = attaquant.attaque;
    const vie_perso = cible.vie;
    const nom_perso = cible.nom;

    const peut_attaquer = precision(attaquant);
    if (peut_attaquer) {
        cible.vie = vie_perso - attaque_perso;
        console.log(`${nom_perso} a perdu ${attaque_perso} pv`);
    }
}

while (Sentinelle.vie > 0 && Orochi.vie > 0) {
  attaquer(Sentinelle, Orochi);
  if (Orochi.vie <= 0) {
    console.log(`${Orochi.nom} Mort`);
    console.log(`${Sentinelle.nom} Gagne`);
    break;
  }

  attaquer(Orochi, Sentinelle);
  if (Sentinelle.vie <= 0) {
    console.log(`${Sentinelle.nom} Mort`);
    console.log(`${Orochi.nom} Gagne`);
    break;
  }
}
