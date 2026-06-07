import { useState } from "react";
import { Button } from "@/components/ui/button";

const CompoundMatcherFr = () => {
  const [currentRound, setCurrentRound] = useState(0);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [matches, setMatches] = useState<Set<string>>(new Set());
  const [isGameActive, setIsGameActive] = useState(false);
  const [currentSet, setCurrentSet] = useState(0);
  const [showCompletionBanner, setShowCompletionBanner] = useState(false);

  // Palette de couleurs pour les paires correspondantes
  const matchColors = [
    { bg: "bg-purple-600", text: "text-white", border: "border-purple-600" },
    { bg: "bg-green-600", text: "text-white", border: "border-green-600" },
    { bg: "bg-blue-600", text: "text-white", border: "border-blue-600" },
    { bg: "bg-orange-600", text: "text-white", border: "border-orange-600" },
    { bg: "bg-yellow-600", text: "text-white", border: "border-yellow-600" },
    { bg: "bg-pink-600", text: "text-white", border: "border-pink-600" },
    { bg: "bg-indigo-600", text: "text-white", border: "border-indigo-600" },
    { bg: "bg-teal-600", text: "text-white", border: "border-teal-600" },
  ];

  // 250 tours de correspondance de mots composés français (62+ ensembles de 4 mots chacun)
  const wordSets = [
    // Ensemble 1
    [
      { left: "arc", right: "ciel", compound: "arc-en-ciel" },
      { left: "porte", right: "monnaie", compound: "porte-monnaie" },
      { left: "grand", right: "mère", compound: "grand-mère" },
      { left: "petit", right: "fils", compound: "petit-fils" },
    ],
    // Ensemble 2
    [
      { left: "rouge", right: "gorge", compound: "rouge-gorge" },
      { left: "tire", right: "bouchon", compound: "tire-bouchon" },
      { left: "gratte", right: "ciel", compound: "gratte-ciel" },
      { left: "porte", right: "clés", compound: "porte-clés" },
    ],
    // Ensemble 3
    [
      { left: "chasse", right: "neige", compound: "chasse-neige" },
      { left: "coupe", right: "vent", compound: "coupe-vent" },
      { left: "garde", right: "robe", compound: "garde-robe" },
      { left: "belle", right: "mère", compound: "belle-mère" },
    ],
    // Ensemble 4
    [
      { left: "beau", right: "père", compound: "beau-père" },
      { left: "demi", right: "frère", compound: "demi-frère" },
      { left: "arrière", right: "grand", compound: "arrière-grand" },
      { left: "ex", right: "mari", compound: "ex-mari" },
    ],
    // Ensemble 5
    [
      { left: "lave", right: "vaisselle", compound: "lave-vaisselle" },
      { left: "lave", right: "linge", compound: "lave-linge" },
      { left: "sèche", right: "cheveux", compound: "sèche-cheveux" },
      { left: "ouvre", right: "boîte", compound: "ouvre-boîte" },
    ],
    // Ensemble 6
    [
      { left: "passe", right: "temps", compound: "passe-temps" },
      { left: "passe", right: "port", compound: "passeport" },
      { left: "sous", right: "sol", compound: "sous-sol" },
      { left: "hors", right: "jeu", compound: "hors-jeu" },
    ],
    // Ensemble 7
    [
      { left: "auto", right: "route", compound: "autoroute" },
      { left: "auto", right: "bus", compound: "autobus" },
      { left: "moto", right: "cross", compound: "motocross" },
      { left: "vélo", right: "drome", compound: "vélodrome" },
    ],
    // Ensemble 8
    [
      { left: "super", right: "marché", compound: "supermarché" },
      { left: "hyper", right: "marché", compound: "hypermarché" },
      { left: "mini", right: "marché", compound: "minimarché" },
      { left: "libre", right: "service", compound: "libre-service" },
    ],
    // Ensemble 9
    [
      { left: "eau", right: "vie", compound: "eau-de-vie" },
      { left: "pomme", right: "terre", compound: "pomme de terre" },
      { left: "chou", right: "fleur", compound: "chou-fleur" },
      { left: "petit", right: "pois", compound: "petits pois" },
    ],
    // Ensemble 10
    [
      { left: "salade", right: "fruits", compound: "salade de fruits" },
      { left: "jus", right: "orange", compound: "jus d'orange" },
      { left: "café", right: "lait", compound: "café au lait" },
      { left: "thé", right: "menthe", compound: "thé à la menthe" },
    ],
    // Ensemble 11
    [
      { left: "pain", right: "chocolat", compound: "pain au chocolat" },
      { left: "croissant", right: "amande", compound: "croissant aux amandes" },
      { left: "tarte", right: "pommes", compound: "tarte aux pommes" },
      { left: "gâteau", right: "chocolat", compound: "gâteau au chocolat" },
    ],
    // Ensemble 12
    [
      { left: "machine", right: "laver", compound: "machine à laver" },
      { left: "fer", right: "repasser", compound: "fer à repasser" },
      { left: "planche", right: "repasser", compound: "planche à repasser" },
      { left: "aspirateur", right: "main", compound: "aspirateur à main" },
    ],
    // Ensemble 13
    [
      { left: "salle", right: "bains", compound: "salle de bains" },
      { left: "salle", right: "manger", compound: "salle à manger" },
      { left: "chambre", right: "coucher", compound: "chambre à coucher" },
      { left: "salon", right: "coiffure", compound: "salon de coiffure" },
    ],
    // Ensemble 14
    [
      { left: "bureau", right: "poste", compound: "bureau de poste" },
      { left: "agence", right: "voyage", compound: "agence de voyage" },
      { left: "cabinet", right: "médecin", compound: "cabinet médical" },
      { left: "centre", right: "ville", compound: "centre-ville" },
    ],
    // Ensemble 15
    [
      { left: "gare", right: "routière", compound: "gare routière" },
      { left: "station", right: "métro", compound: "station de métro" },
      { left: "arrêt", right: "bus", compound: "arrêt de bus" },
      { left: "parking", right: "souterrain", compound: "parking souterrain" },
    ],
    // Ensemble 16
    [
      { left: "terrain", right: "sport", compound: "terrain de sport" },
      { left: "piscine", right: "municipale", compound: "piscine municipale" },
      { left: "gymnase", right: "scolaire", compound: "gymnase scolaire" },
      { left: "stade", right: "football", compound: "stade de football" },
    ],
    // Ensemble 17
    [
      { left: "école", right: "primaire", compound: "école primaire" },
      { left: "collège", right: "secondaire", compound: "collège secondaire" },
      { left: "lycée", right: "professionnel", compound: "lycée professionnel" },
      { left: "université", right: "publique", compound: "université publique" },
    ],
    // Ensemble 18
    [
      { left: "hôpital", right: "général", compound: "hôpital général" },
      { left: "clinique", right: "privée", compound: "clinique privée" },
      { left: "pharmacie", right: "garde", compound: "pharmacie de garde" },
      { left: "cabinet", right: "dentaire", compound: "cabinet dentaire" },
    ],
    // Ensemble 19
    [
      { left: "banque", right: "données", compound: "banque de données" },
      { left: "carte", right: "crédit", compound: "carte de crédit" },
      { left: "compte", right: "épargne", compound: "compte d'épargne" },
      { left: "distributeur", right: "billets", compound: "distributeur de billets" },
    ],
    // Ensemble 20
    [
      { left: "poste", right: "télévision", compound: "poste de télévision" },
      { left: "chaîne", right: "télé", compound: "chaîne de télé" },
      { left: "télécommande", right: "universelle", compound: "télécommande universelle" },
      { left: "antenne", right: "satellite", compound: "antenne satellite" },
    ],
    // Ensemble 21
    [
      { left: "ordinateur", right: "portable", compound: "ordinateur portable" },
      { left: "téléphone", right: "portable", compound: "téléphone portable" },
      { left: "appareil", right: "photo", compound: "appareil photo" },
      { left: "caméra", right: "vidéo", compound: "caméra vidéo" },
    ],
    // Ensemble 22
    [
      { left: "jeu", right: "vidéo", compound: "jeu vidéo" },
      { left: "console", right: "jeux", compound: "console de jeux" },
      { left: "manette", right: "jeu", compound: "manette de jeu" },
      { left: "casque", right: "audio", compound: "casque audio" },
    ],
    // Ensemble 23
    [
      { left: "voiture", right: "sport", compound: "voiture de sport" },
      { left: "moto", right: "course", compound: "moto de course" },
      { left: "vélo", right: "course", compound: "vélo de course" },
      { left: "bateau", right: "plaisance", compound: "bateau de plaisance" },
    ],
    // Ensemble 24
    [
      { left: "avion", right: "ligne", compound: "avion de ligne" },
      { left: "hélicoptère", right: "secours", compound: "hélicoptère de secours" },
      { left: "train", right: "marchandises", compound: "train de marchandises" },
      { left: "métro", right: "surface", compound: "métro de surface" },
    ],
    // Ensemble 25
    [
      { left: "chien", right: "garde", compound: "chien de garde" },
      { left: "chat", right: "gouttière", compound: "chat de gouttière" },
      { left: "oiseau", right: "paradis", compound: "oiseau de paradis" },
      { left: "poisson", right: "rouge", compound: "poisson rouge" },
    ],
    // Ensemble 26
    [
      { left: "fleur", right: "lys", compound: "fleur de lys" },
      { left: "bouquet", right: "roses", compound: "bouquet de roses" },
      { left: "pot", right: "fleurs", compound: "pot de fleurs" },
      { left: "jardin", right: "roses", compound: "jardin de roses" },
    ],
    // Ensemble 27
    [
      { left: "arbre", right: "noël", compound: "arbre de Noël" },
      { left: "sapin", right: "noël", compound: "sapin de Noël" },
      { left: "père", right: "noël", compound: "père Noël" },
      { left: "cadeau", right: "noël", compound: "cadeau de Noël" },
    ],
    // Ensemble 28
    [
      { left: "fête", right: "anniversaire", compound: "fête d'anniversaire" },
      { left: "gâteau", right: "anniversaire", compound: "gâteau d'anniversaire" },
      { left: "carte", right: "anniversaire", compound: "carte d'anniversaire" },
      { left: "cadeau", right: "anniversaire", compound: "cadeau d'anniversaire" },
    ],
    // Ensemble 29
    [
      { left: "jour", right: "an", compound: "jour de l'an" },
      { left: "saint", right: "valentin", compound: "saint-valentin" },
      { left: "fête", right: "mères", compound: "fête des mères" },
      { left: "fête", right: "pères", compound: "fête des pères" },
    ],
    // Ensemble 30
    [
      { left: "vacances", right: "été", compound: "vacances d'été" },
      { left: "vacances", right: "hiver", compound: "vacances d'hiver" },
      { left: "congés", right: "payés", compound: "congés payés" },
      { left: "week", right: "end", compound: "week-end" },
    ],
    // Ensemble 31
    [
      { left: "temps", right: "libre", compound: "temps libre" },
      { left: "loisir", right: "créatif", compound: "loisir créatif" },
      { left: "activité", right: "sportive", compound: "activité sportive" },
      { left: "club", right: "sport", compound: "club de sport" },
    ],
    // Ensemble 32
    [
      { left: "match", right: "football", compound: "match de football" },
      { left: "équipe", right: "basket", compound: "équipe de basket" },
      { left: "tournoi", right: "tennis", compound: "tournoi de tennis" },
      { left: "championnat", right: "rugby", compound: "championnat de rugby" },
    ],
    // Ensemble 33
    [
      { left: "cours", right: "français", compound: "cours de français" },
      { left: "leçon", right: "piano", compound: "leçon de piano" },
      { left: "professeur", right: "mathématiques", compound: "professeur de mathématiques" },
      { left: "manuel", right: "histoire", compound: "manuel d'histoire" },
    ],
    // Ensemble 34
    [
      { left: "livre", right: "cuisine", compound: "livre de cuisine" },
      { left: "recette", right: "gâteau", compound: "recette de gâteau" },
      { left: "chef", right: "cuisine", compound: "chef de cuisine" },
      { left: "école", right: "cuisine", compound: "école de cuisine" },
    ],
    // Ensemble 35
    [
      { left: "magasin", right: "vêtements", compound: "magasin de vêtements" },
      { left: "boutique", right: "mode", compound: "boutique de mode" },
      { left: "défilé", right: "mode", compound: "défilé de mode" },
      { left: "créateur", right: "mode", compound: "créateur de mode" },
    ],
    // Ensemble 36
    [
      { left: "salon", right: "beauté", compound: "salon de beauté" },
      { left: "institut", right: "beauté", compound: "institut de beauté" },
      { left: "produit", right: "beauté", compound: "produit de beauté" },
      { left: "concours", right: "beauté", compound: "concours de beauté" },
    ],
    // Ensemble 37
    [
      { left: "agence", right: "immobilière", compound: "agence immobilière" },
      { left: "agent", right: "immobilier", compound: "agent immobilier" },
      { left: "marché", right: "immobilier", compound: "marché immobilier" },
      { left: "investissement", right: "immobilier", compound: "investissement immobilier" },
    ],
    // Ensemble 38
    [
      { left: "contrat", right: "travail", compound: "contrat de travail" },
      { left: "offre", right: "emploi", compound: "offre d'emploi" },
      { left: "recherche", right: "emploi", compound: "recherche d'emploi" },
      { left: "entretien", right: "embauche", compound: "entretien d'embauche" },
    ],
    // Ensemble 39
    [
      { left: "réunion", right: "travail", compound: "réunion de travail" },
      { left: "pause", right: "déjeuner", compound: "pause déjeuner" },
      { left: "horaire", right: "travail", compound: "horaire de travail" },
      { left: "collègue", right: "travail", compound: "collègue de travail" },
    ],
    // Ensemble 40
    [
      { left: "voyage", right: "affaires", compound: "voyage d'affaires" },
      { left: "carte", right: "visite", compound: "carte de visite" },
      { left: "rendez", right: "vous", compound: "rendez-vous" },
      { left: "salle", right: "réunion", compound: "salle de réunion" },
    ],
    // Ensemble 41
    [
      { left: "film", right: "action", compound: "film d'action" },
      { left: "film", right: "horreur", compound: "film d'horreur" },
      { left: "film", right: "amour", compound: "film d'amour" },
      { left: "film", right: "aventure", compound: "film d'aventure" },
    ],
    // Ensemble 42
    [
      { left: "série", right: "télé", compound: "série télé" },
      { left: "émission", right: "télé", compound: "émission de télé" },
      { left: "programme", right: "télé", compound: "programme télé" },
      { left: "présentateur", right: "télé", compound: "présentateur télé" },
    ],
    // Ensemble 43
    [
      { left: "concert", right: "musique", compound: "concert de musique" },
      { left: "festival", right: "musique", compound: "festival de musique" },
      { left: "école", right: "musique", compound: "école de musique" },
      { left: "professeur", right: "musique", compound: "professeur de musique" },
    ],
    // Ensemble 44
    [
      { left: "spectacle", right: "danse", compound: "spectacle de danse" },
      { left: "cours", right: "danse", compound: "cours de danse" },
      { left: "école", right: "danse", compound: "école de danse" },
      { left: "professeur", right: "danse", compound: "professeur de danse" },
    ],
    // Ensemble 45
    [
      { left: "exposition", right: "art", compound: "exposition d'art" },
      { left: "galerie", right: "art", compound: "galerie d'art" },
      { left: "musée", right: "art", compound: "musée d'art" },
      { left: "critique", right: "art", compound: "critique d'art" },
    ],
    // Ensemble 46
    [
      { left: "théâtre", right: "rue", compound: "théâtre de rue" },
      { left: "pièce", right: "théâtre", compound: "pièce de théâtre" },
      { left: "troupe", right: "théâtre", compound: "troupe de théâtre" },
      { left: "festival", right: "théâtre", compound: "festival de théâtre" },
    ],
    // Ensemble 47
    [
      { left: "parc", right: "attractions", compound: "parc d'attractions" },
      { left: "parc", right: "loisirs", compound: "parc de loisirs" },
      { left: "parc", right: "national", compound: "parc national" },
      { left: "parc", right: "naturel", compound: "parc naturel" },
    ],
    // Ensemble 48
    [
      { left: "zoo", right: "safari", compound: "zoo safari" },
      { left: "aquarium", right: "marin", compound: "aquarium marin" },
      { left: "réserve", right: "naturelle", compound: "réserve naturelle" },
      { left: "sanctuaire", right: "animaux", compound: "sanctuaire d'animaux" },
    ],
    // Ensemble 49
    [
      { left: "plage", right: "sable", compound: "plage de sable" },
      { left: "bord", right: "mer", compound: "bord de mer" },
      { left: "station", right: "balnéaire", compound: "station balnéaire" },
      { left: "village", right: "vacances", compound: "village de vacances" },
    ],
    // Ensemble 50
    [
      { left: "montagne", right: "ski", compound: "montagne de ski" },
      { left: "station", right: "ski", compound: "station de ski" },
      { left: "piste", right: "ski", compound: "piste de ski" },
      { left: "école", right: "ski", compound: "école de ski" },
    ],
    // Ensemble 51
    [
      { left: "randonnée", right: "montagne", compound: "randonnée en montagne" },
      { left: "escalade", right: "rocher", compound: "escalade de rocher" },
      { left: "camping", right: "sauvage", compound: "camping sauvage" },
      { left: "refuge", right: "montagne", compound: "refuge de montagne" },
    ],
    // Ensemble 52
    [
      { left: "centre", right: "commercial", compound: "centre commercial" },
      { left: "galerie", right: "marchande", compound: "galerie marchande" },
      { left: "grand", right: "magasin", compound: "grand magasin" },
      { left: "boutique", right: "souvenirs", compound: "boutique de souvenirs" },
    ],
    // Ensemble 53
    [
      { left: "marché", right: "puces", compound: "marché aux puces" },
      { left: "brocante", right: "antiquités", compound: "brocante d'antiquités" },
      { left: "vente", right: "garage", compound: "vente de garage" },
      { left: "foire", right: "brocante", compound: "foire à la brocante" },
    ],
    // Ensemble 54
    [
      { left: "restaurant", right: "gastronomique", compound: "restaurant gastronomique" },
      { left: "bistrot", right: "quartier", compound: "bistrot de quartier" },
      { left: "café", right: "terrasse", compound: "café terrasse" },
      { left: "brasserie", right: "parisienne", compound: "brasserie parisienne" },
    ],
    // Ensemble 55
    [
      { left: "fast", right: "food", compound: "fast-food" },
      { left: "plat", right: "emporter", compound: "plat à emporter" },
      { left: "livraison", right: "domicile", compound: "livraison à domicile" },
      { left: "service", right: "traiteur", compound: "service traiteur" },
    ],
    // Ensemble 56
    [
      { left: "hôtel", right: "luxe", compound: "hôtel de luxe" },
      { left: "auberge", right: "jeunesse", compound: "auberge de jeunesse" },
      { left: "chambre", right: "hôtes", compound: "chambre d'hôtes" },
      { left: "gîte", right: "rural", compound: "gîte rural" },
    ],
    // Ensemble 57
    [
      { left: "agence", right: "location", compound: "agence de location" },
      { left: "contrat", right: "location", compound: "contrat de location" },
      { left: "caution", right: "locative", compound: "caution locative" },
      { left: "état", right: "lieux", compound: "état des lieux" },
    ],
    // Ensemble 58
    [
      { left: "assurance", right: "auto", compound: "assurance auto" },
      { left: "assurance", right: "habitation", compound: "assurance habitation" },
      { left: "assurance", right: "vie", compound: "assurance vie" },
      { left: "assurance", right: "santé", compound: "assurance santé" },
    ],
    // Ensemble 59
    [
      { left: "médecin", right: "famille", compound: "médecin de famille" },
      { left: "médecin", right: "garde", compound: "médecin de garde" },
      { left: "spécialiste", right: "coeur", compound: "spécialiste du coeur" },
      { left: "chirurgien", right: "esthétique", compound: "chirurgien esthétique" },
    ],
    // Ensemble 60
    [
      { left: "urgences", right: "médicales", compound: "urgences médicales" },
      { left: "salle", right: "urgences", compound: "salle des urgences" },
      { left: "service", right: "réanimation", compound: "service de réanimation" },
      { left: "bloc", right: "opératoire", compound: "bloc opératoire" },
    ],
    // Ensemble 61
    [
      { left: "pharmacie", right: "nuit", compound: "pharmacie de nuit" },
      { left: "médicament", right: "ordonnance", compound: "médicament sur ordonnance" },
      { left: "produit", right: "parapharmacie", compound: "produit de parapharmacie" },
      { left: "conseil", right: "pharmacien", compound: "conseil du pharmacien" },
    ],
    // Ensemble 62
    [
      { left: "centre", right: "santé", compound: "centre de santé" },
      { left: "maison", right: "santé", compound: "maison de santé" },
      { left: "cabinet", right: "groupe", compound: "cabinet de groupe" },
      { left: "consultation", right: "spécialisée", compound: "consultation spécialisée" },
    ],
    // Ensemble 63 (extra pour atteindre 252 au total)
    [
      { left: "rendez", right: "vous", compound: "rendez-vous médical" },
      { left: "carnet", right: "santé", compound: "carnet de santé" },
      { left: "dossier", right: "médical", compound: "dossier médical" },
      { left: "carte", right: "vitale", compound: "carte vitale" },
    ],
  ];

  const currentWords = wordSets[currentSet] || [];
  const leftWords = currentWords.map(w => w.left).sort(() => Math.random() - 0.5);
  const rightWords = currentWords.map(w => w.right).sort(() => Math.random() - 0.5);

  const startGame = () => {
    setIsGameActive(true);
    setCurrentSet(0);
    setCurrentRound(0);
    setMatches(new Set());
    setSelectedItems([]);
  };

  const getWordColor = (word: string) => {
    if (!matches.has(word)) return null;
    
    // Trouver à quelle paire ce mot appartient
    const pairIndex = currentWords.findIndex(w => 
      w.left === word || w.right === word
    );
    
    return matchColors[pairIndex % matchColors.length];
  };

  const handleWordClick = (word: string) => {
    if (matches.has(word)) return;

    if (selectedItems.includes(word)) {
      // Désélectionner si déjà sélectionné
      setSelectedItems(selectedItems.filter(item => item !== word));
    } else if (selectedItems.length < 2) {
      const newSelected = [...selectedItems, word];
      setSelectedItems(newSelected);

      // Vérifier la correspondance quand 2 éléments sont sélectionnés
      if (newSelected.length === 2) {
        setTimeout(() => {
          checkMatch(newSelected[0], newSelected[1]);
        }, 300);
      }
    }
  };

  const checkMatch = (word1: string, word2: string) => {
    const isMatch = currentWords.some(w => 
      (w.left === word1 && w.right === word2) || 
      (w.left === word2 && w.right === word1)
    );

    if (isMatch) {
      // Correspondance trouvée !
      setMatches(prev => new Set([...prev, word1, word2]));
      setSelectedItems([]);

      // Vérifier si toutes les correspondances sont trouvées (4 paires = 8 éléments)
      if (matches.size + 2 >= currentWords.length * 2) {
        setTimeout(() => {
          setShowCompletionBanner(true);
          setTimeout(() => {
            nextSet();
          }, 2500); // Afficher la bannière pendant 2,5 secondes
        }, 1500);
      }
    } else {
      // Pas de correspondance, effacer la sélection
      setSelectedItems([]);
    }
  };

  const nextSet = () => {
    setShowCompletionBanner(false);
    if (currentSet < wordSets.length - 1) {
      setCurrentSet(currentSet + 1);
      setCurrentRound(currentRound + 1);
      setMatches(new Set());
      setSelectedItems([]);
    } else {
      // Jeu terminé
      setIsGameActive(false);
      setCurrentSet(0);
      setCurrentRound(0);
    }
  };

  const stopGame = () => {
    setIsGameActive(false);
    setCurrentSet(0);
    setCurrentRound(0);
    setMatches(new Set());
    setSelectedItems([]);
    setShowCompletionBanner(false);
  };

  return (
    <div className="bg-white min-h-screen p-8">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-6xl font-bold mb-8 text-gray-800">
          🔗 Associateur de Mots Composés
        </h1>

        <div className="mb-8">
          <p className="text-2xl text-gray-600 mb-4">
            Cliquez sur deux mots qui forment un mot composé français !
          </p>
          {isGameActive && (
            <div className="text-3xl font-bold text-blue-600">
              Ensemble {currentSet + 1} sur {wordSets.length} | Tour {currentRound + 1}
            </div>
          )}
        </div>

        {/* Bannière de réussite */}
        {showCompletionBanner && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-3xl p-12 shadow-2xl text-center animate-pulse">
              <div className="text-8xl mb-6">🎉</div>
              <h2 className="text-6xl font-bold text-green-600 mb-4">TOUTES LES PAIRES TROUVÉES !</h2>
              <p className="text-3xl text-gray-700">Préparez-vous pour l'ensemble suivant...</p>
            </div>
          </div>
        )}

        {/* Contrôles de jeu */}
        <div className="mb-12">
          {!isGameActive ? (
            <Button
              onClick={startGame}
              size="lg"
              className="text-3xl px-12 py-6 bg-green-600 hover:bg-green-700"
            >
              Commencer le Jeu
            </Button>
          ) : (
            <div className="space-y-4">
              <div className="space-x-6">
                <Button
                  onClick={nextSet}
                  size="lg"
                  className="text-2xl px-8 py-4 bg-blue-600 hover:bg-blue-700"
                >
                  Ensemble Suivant
                </Button>
                <Button
                  onClick={stopGame}
                  size="lg"
                  className="text-2xl px-8 py-4 bg-red-600 hover:bg-red-700"
                >
                  Arrêter le Jeu
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Affichage du jeu */}
        <div className="bg-gray-50 rounded-3xl p-8 shadow-lg min-h-[60vh]">
          {!isGameActive ? (
            <div className="text-4xl text-gray-500 flex items-center justify-center h-full">
              Cliquez sur "Commencer le Jeu" pour débuter
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-12 h-full">
              {/* Colonne de gauche */}
              <div className="space-y-6">
                <h3 className="text-4xl font-bold text-blue-600 mb-8">Première Partie</h3>
                {leftWords.map((word, index) => {
                  const wordColor = getWordColor(word);
                  return (
                    <div
                      key={`left-${word}-${index}`}
                      onClick={() => handleWordClick(word)}
                      className={`
                        w-full text-6xl font-bold py-8 px-6 rounded-2xl border-4 transition-all min-h-[120px] flex items-center justify-center cursor-pointer relative
                        ${matches.has(word) 
                          ? `${wordColor?.bg} ${wordColor?.text} ${wordColor?.border} shadow-lg cursor-not-allowed` 
                          : selectedItems.includes(word)
                          ? 'bg-yellow-500 text-white border-yellow-500 shadow-lg'
                          : 'bg-white text-gray-800 border-gray-300 hover:bg-blue-50 hover:border-blue-300'
                        }
                      `}
                    >
                      {word}
                      {matches.has(word) && (
                        <div className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-lg">
                          <div className="text-2xl">✅</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Colonne de droite */}
              <div className="space-y-6">
                <h3 className="text-4xl font-bold text-purple-600 mb-8">Deuxième Partie</h3>
                {rightWords.map((word, index) => {
                  const wordColor = getWordColor(word);
                  return (
                    <div
                      key={`right-${word}-${index}`}
                      onClick={() => handleWordClick(word)}
                      className={`
                        w-full text-6xl font-bold py-8 px-6 rounded-2xl border-4 transition-all min-h-[120px] flex items-center justify-center cursor-pointer relative
                        ${matches.has(word) 
                          ? `${wordColor?.bg} ${wordColor?.text} ${wordColor?.border} shadow-lg cursor-not-allowed` 
                          : selectedItems.includes(word)
                          ? 'bg-yellow-500 text-white border-yellow-500 shadow-lg'
                          : 'bg-white text-gray-800 border-gray-300 hover:bg-purple-50 hover:border-purple-200'
                        }
                      `}
                    >
                      {word}
                      {matches.has(word) && (
                        <div className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-lg">
                          <div className="text-2xl">✅</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Afficher les correspondances terminées */}
        {isGameActive && matches.size > 0 && (
          <div className="mt-8 bg-gray-50 rounded-2xl p-6">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Correspondances Réussies :</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {currentWords
                .filter(w => matches.has(w.left) && matches.has(w.right))
                .map((match, index) => {
                  const color = matchColors[index % matchColors.length];
                  return (
                    <div key={index} className={`text-2xl font-bold ${color.text} ${color.bg} px-4 py-2 rounded-lg`}>
                      ✅ {match.compound}
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="mt-12 bg-blue-50 rounded-2xl p-8">
          <h2 className="text-3xl font-bold mb-4 text-blue-800">Comment Jouer</h2>
          <div className="text-xl text-blue-700 space-y-2">
            <p>1. Cliquez sur un mot de l'une des colonnes</p>
            <p>2. Cliquez sur un autre mot qui forme un mot composé français</p>
            <p>3. S'ils correspondent, les deux mots prennent la même couleur avec une coche</p>
            <p>4. Chaque paire correspondante obtient sa propre couleur unique</p>
            <p>5. Trouvez les 4 paires pour terminer l'ensemble</p>
            <p>6. Complétez tous les {wordSets.length} ensembles !</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompoundMatcherFr;