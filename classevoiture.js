class Voiture {
  // Constructeur : propriétés de la classe
  constructor({
    roues,
    couleur,
    nombreDeSieges,
    volant,
    pedale,
    boiteDeVitesse,
    nombreDePortes
  }) {
    this.roues = roues;
    this.couleur = couleur;
    this.nombreDeSieges = nombreDeSieges;
    this.volant = volant;
    this.pedale = pedale;
    this.boiteDeVitesse = boiteDeVitesse;
    this.nombreDePortes = nombreDePortes;

    this.enMarche = false;
    this.feuxAllumes = false;
  }

  // Méthodes de la classe
  demarrer() {
    this.enMarche = true;
    console.log("🚗 La voiture démarre");
  }

  arreter() {
    this.enMarche = false;
    console.log("🛑 La voiture est arrêtée");
  }

  klaxonner() {
    console.log("📢 BEEP BEEP !");
  }

  allumerFeux() {
    this.feuxAllumes = true;
    console.log("💡 Les feux sont allumés");
  }

  essuieGlace() {
    console.log("🌧️ Essuie-glaces en marche");
  }
}
// Exemplaire 1
const voiture1 = new Voiture({
  roues: 4,
  couleur: "Bleu",
  nombreDeSieges: 5,
  volant: true,
  pedale: 3,
  boiteDeVitesse: "Automatique",
  nombreDePortes: 5
});

// Exemplaire 2
const voiture2 = new Voiture({
  roues: 4,
  couleur: "Vert",
  nombreDeSieges: 5,
  volant: true,
  pedale: 3,
  boiteDeVitesse: "Manuelle",
  nombreDePortes: 3
});

// Exemplaire 3
const voiture3 = new Voiture({
  roues: 4,
  couleur: "Rouge",
  nombreDeSieges: 2,
  volant: true,
  pedale: 2,
  boiteDeVitesse: "Manuelle",
  nombreDePortes: 2
});
voiture1.demarrer();
voiture1.allumerFeux();
voiture1.klaxonner();
voiture1.essuieGlace();
voiture1.arreter();
