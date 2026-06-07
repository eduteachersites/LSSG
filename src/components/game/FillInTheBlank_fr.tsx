import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const FillInTheBlankFr = () => {
  const [currentRound, setCurrentRound] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isGameActive, setIsGameActive] = useState(false);
  const [userGuess, setUserGuess] = useState("");
  const [displayWord, setDisplayWord] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);

  // Liste de mots français avec lettres manquantes (250 mots)
  const words = [
    { word: "livre", missing: "i", display: "l_vre" },
    { word: "chat", missing: "a", display: "ch_t" },
    { word: "chien", missing: "e", display: "chi_n" },
    { word: "soleil", missing: "e", display: "sol_il" },
    { word: "voiture", missing: "i", display: "vo_ture" },
    { word: "chapeau", missing: "a", display: "chap_au" },
    { word: "stylo", missing: "y", display: "st_lo" },
    { word: "tasse", missing: "a", display: "t_sse" },
    { word: "lit", missing: "i", display: "l_t" },
    { word: "boîte", missing: "î", display: "bo_te" },
    { word: "sac", missing: "a", display: "s_c" },
    { word: "courir", missing: "u", display: "co_rir" },
    { word: "assis", missing: "s", display: "a_sis" },
    { word: "grand", missing: "a", display: "gr_nd" },
    { word: "rouge", missing: "o", display: "r_uge" },
    { word: "haut", missing: "a", display: "h_ut" },
    { word: "chaud", missing: "a", display: "ch_ud" },
    { word: "mouillé", missing: "o", display: "m_uillé" },
    { word: "amusant", missing: "u", display: "am_sant" },
    { word: "oui", missing: "u", display: "o_i" },
    { word: "carte", missing: "a", display: "c_rte" },
    { word: "filet", missing: "e", display: "fil_t" },
    { word: "gagner", missing: "a", display: "g_gner" },
    { word: "fermeture", missing: "e", display: "f_rmeture" },
    { word: "mélanger", missing: "é", display: "m_langer" },
    { word: "réparer", missing: "é", display: "r_parer" },
    { word: "six", missing: "i", display: "s_x" },
    { word: "renard", missing: "a", display: "ren_rd" },
    { word: "taxe", missing: "a", display: "t_xe" },
    { word: "cire", missing: "i", display: "c_re" },
    { word: "confiture", missing: "i", display: "conf_ture" },
    { word: "travail", missing: "a", display: "trav_il" },
    { word: "joie", missing: "o", display: "j_ie" },
    { word: "clé", missing: "é", display: "cl_" },
    { word: "jambe", missing: "a", display: "j_mbe" },
    { word: "bûche", missing: "û", display: "b_che" },
    { word: "boue", missing: "o", display: "b_ue" },
    { word: "sieste", missing: "e", display: "si_ste" },
    { word: "noix", missing: "o", display: "n_ix" },
    { word: "hibou", missing: "i", display: "h_bou" },
    { word: "cochon", missing: "o", display: "c_chon" },
    { word: "pot", missing: "o", display: "p_t" },
    { word: "rat", missing: "a", display: "r_t" },
    { word: "triste", missing: "i", display: "tr_ste" },
    { word: "robinet", missing: "o", display: "r_binet" },
    { word: "camion", missing: "a", display: "c_mion" },
    { word: "toile", missing: "o", display: "t_ile" },
    { word: "zoo", missing: "o", display: "z_o" },
    { word: "bras", missing: "a", display: "br_s" },
    { word: "art", missing: "a", display: "_rt" },
    { word: "demander", missing: "e", display: "d_mander" },
    { word: "mauvais", missing: "a", display: "m_uvais" },
    { word: "chauve-souris", missing: "a", display: "ch_uve-souris" },
    { word: "abeille", missing: "e", display: "ab_ille" },
    { word: "parier", missing: "a", display: "p_rier" },
    { word: "mordre", missing: "o", display: "m_rdre" },
    { word: "garçon", missing: "a", display: "g_rçon" },
    { word: "insecte", missing: "e", display: "ins_cte" },
    { word: "autobus", missing: "u", display: "a_tobus" },
    { word: "acheter", missing: "e", display: "ach_ter" },
    { word: "pouvoir", missing: "o", display: "p_uvoir" },
    { word: "casquette", missing: "a", display: "c_squette" },
    { word: "vache", missing: "a", display: "v_che" },
    { word: "pleurer", missing: "e", display: "pl_urer" },
    { word: "chaise", missing: "a", display: "ch_ise" },
    { word: "jour", missing: "o", display: "j_ur" },
    { word: "profond", missing: "o", display: "pr_fond" },
    { word: "fait", missing: "a", display: "f_it" },
    { word: "faire", missing: "a", display: "f_ire" },
    { word: "bas", missing: "a", display: "b_s" },
    { word: "dessiner", missing: "e", display: "d_ssiner" },
    { word: "sec", missing: "e", display: "s_c" },
    { word: "sombre", missing: "o", display: "s_mbre" },
    { word: "cher", missing: "e", display: "ch_r" },
    { word: "terminé", missing: "e", display: "t_rminé" },
    { word: "laisser", missing: "a", display: "l_isser" },
    { word: "conduire", missing: "o", display: "c_nduire" },
    { word: "danse", missing: "a", display: "d_nse" },
    { word: "bureau", missing: "u", display: "b_reau" },
    { word: "œuf", missing: "œ", display: "_uf" },
    { word: "œil", missing: "œ", display: "_il" },
    { word: "oreille", missing: "e", display: "or_ille" },
    { word: "manger", missing: "a", display: "m_nger" },
    { word: "fin", missing: "i", display: "f_n" },
    { word: "chaque", missing: "a", display: "ch_que" },
    { word: "tôt", missing: "ô", display: "t_t" },
    { word: "facile", missing: "a", display: "f_cile" },
    { word: "même", missing: "ê", display: "m_me" },
    { word: "jamais", missing: "a", display: "j_mais" },
    { word: "huit", missing: "u", display: "h_it" },
    { word: "autre", missing: "u", display: "a_tre" },
    { word: "vide", missing: "i", display: "v_de" },
    { word: "profiter", missing: "o", display: "pr_fiter" },
    { word: "entrer", missing: "e", display: "_ntrer" },
    { word: "terre", missing: "e", display: "t_rre" },
    { word: "poisson", missing: "o", display: "p_isson" },
    { word: "feu", missing: "e", display: "f_u" },
    { word: "visage", missing: "i", display: "v_sage" },
    { word: "rapide", missing: "a", display: "r_pide" },
    { word: "amusant", missing: "a", display: "_musant" },
    { word: "loin", missing: "o", display: "l_in" },
    { word: "sentir", missing: "e", display: "s_ntir" },
    { word: "pieds", missing: "e", display: "pi_ds" },
    { word: "peu", missing: "e", display: "p_u" },
    { word: "trouver", missing: "o", display: "tr_uver" },
    { word: "bien", missing: "i", display: "b_en" },
    { word: "premier", missing: "e", display: "pr_mier" },
    { word: "cinq", missing: "i", display: "c_nq" },
    { word: "voler", missing: "o", display: "v_ler" },
    { word: "nourriture", missing: "o", display: "n_urriture" },
    { word: "pour", missing: "o", display: "p_ur" },
    { word: "quatre", missing: "a", display: "qu_tre" },
    { word: "gratuit", missing: "a", display: "gr_tuit" },
    { word: "aller", missing: "a", display: "_ller" },
    { word: "bon", missing: "o", display: "b_n" },
    { word: "vert", missing: "e", display: "v_rt" },
    { word: "donner", missing: "o", display: "d_nner" },
    { word: "jeu", missing: "e", display: "j_u" },
    { word: "obtenir", missing: "o", display: "_btenir" },
    { word: "fille", missing: "i", display: "f_lle" },
    { word: "eu", missing: "e", display: "_u" },
    { word: "grandir", missing: "a", display: "gr_ndir" },
    { word: "donna", missing: "o", display: "d_nna" },
    { word: "content", missing: "o", display: "c_ntent" },
    { word: "verre", missing: "e", display: "v_rre" },
    { word: "or", missing: "o", display: "_r" },
    { word: "parti", missing: "a", display: "p_rti" },
    { word: "herbe", missing: "e", display: "h_rbe" },
    { word: "gris", missing: "i", display: "gr_s" },
    { word: "groupe", missing: "o", display: "gr_upe" },
    { word: "chapeau", missing: "a", display: "ch_peau" },
    { word: "maison", missing: "a", display: "m_ison" },
    { word: "main", missing: "a", display: "m_in" },
    { word: "aide", missing: "a", display: "_ide" },
    { word: "chaud", missing: "a", display: "ch_ud" },
    { word: "avait", missing: "a", display: "_vait" },
    { word: "a", missing: "a", display: "_" },
    { word: "avoir", missing: "a", display: "_voir" },
    { word: "il", missing: "i", display: "_l" },
    { word: "tête", missing: "ê", display: "t_te" },
    { word: "entendre", missing: "e", display: "_ntendre" },
    { word: "ici", missing: "i", display: "_ci" },
    { word: "haut", missing: "a", display: "h_ut" },
    { word: "lui", missing: "u", display: "l_i" },
    { word: "son", missing: "o", display: "s_n" },
    { word: "comment", missing: "o", display: "c_mment" },
    { word: "heureux", missing: "e", display: "h_ureux" },
    { word: "glace", missing: "a", display: "gl_ce" },
    { word: "dans", missing: "a", display: "d_ns" },
    { word: "est", missing: "e", display: "_st" },
    { word: "encre", missing: "e", display: "_ncre" },
    { word: "si", missing: "i", display: "s_" },
    { word: "je", missing: "e", display: "j_" },
    { word: "idée", missing: "é", display: "id_e" },
    { word: "malade", missing: "a", display: "m_lade" },
    { word: "pouce", missing: "o", display: "p_uce" },
    { word: "fer", missing: "e", display: "f_r" },
    { word: "article", missing: "a", display: "_rticle" },
    { word: "intérieur", missing: "é", display: "int_rieur" },
    { word: "île", missing: "î", display: "_le" },
    { word: "inviter", missing: "i", display: "_nviter" },
    { word: "image", missing: "a", display: "im_ge" },
    { word: "sauter", missing: "a", display: "s_uter" },
    { word: "travail", missing: "a", display: "tr_vail" },
    { word: "joie", missing: "o", display: "j_ie" },
    { word: "juste", missing: "u", display: "j_ste" },
    { word: "confiture", missing: "o", display: "c_nfiture" },
    { word: "rejoindre", missing: "o", display: "rej_indre" },
    { word: "blague", missing: "a", display: "bl_gue" },
    { word: "jus", missing: "u", display: "j_s" },
    { word: "juin", missing: "u", display: "j_in" },
    { word: "juillet", missing: "u", display: "j_illet" },
    { word: "jazz", missing: "a", display: "j_zz" },
    { word: "prison", missing: "i", display: "pr_son" },
    { word: "pot", missing: "o", display: "p_t" },
    { word: "mâchoire", missing: "â", display: "m_choire" },
    { word: "jet", missing: "e", display: "j_t" },
    { word: "bijou", missing: "i", display: "b_jou" },
    { word: "gelée", missing: "e", display: "g_lée" },
    { word: "juge", missing: "u", display: "j_ge" },
    { word: "clé", missing: "é", display: "cl_" },
    { word: "gentil", missing: "e", display: "g_ntil" },
    { word: "garder", missing: "a", display: "g_rder" },
    { word: "savoir", missing: "a", display: "s_voir" },
    { word: "kit", missing: "i", display: "k_t" },
    { word: "roi", missing: "o", display: "r_i" },
    { word: "baiser", missing: "a", display: "b_iser" },
    { word: "genou", missing: "e", display: "g_nou" },
    { word: "savait", missing: "a", display: "s_vait" },
    { word: "couteau", missing: "o", display: "c_uteau" },
    { word: "frapper", missing: "a", display: "fr_pper" },
    { word: "coup", missing: "o", display: "c_up" },
    { word: "tuer", missing: "u", display: "t_er" },
    { word: "cerf-volant", missing: "e", display: "c_rf-volant" },
    { word: "chaton", missing: "a", display: "ch_ton" },
    { word: "cuisine", missing: "u", display: "c_isine" },
    { word: "gardé", missing: "a", display: "g_rdé" },
    { word: "enfant", missing: "a", display: "enf_nt" },
    { word: "amour", missing: "o", display: "am_ur" },
    { word: "regarder", missing: "e", display: "r_garder" },
    { word: "lumière", missing: "i", display: "lum_ère" },
    { word: "long", missing: "o", display: "l_ng" },
    { word: "laisser", missing: "a", display: "l_isser" },
    { word: "dernier", missing: "e", display: "d_rnier" },
    { word: "tard", missing: "a", display: "t_rd" },
    { word: "gauche", missing: "a", display: "g_uche" },
    { word: "vie", missing: "i", display: "v_e" },
    { word: "comme", missing: "o", display: "c_mme" },
    { word: "ligne", missing: "i", display: "l_gne" },
    { word: "vivre", missing: "i", display: "v_vre" },
    { word: "lot", missing: "o", display: "l_t" },
    { word: "fort", missing: "o", display: "f_rt" },
    { word: "faible", missing: "a", display: "f_ible" },
    { word: "dame", missing: "a", display: "d_me" },
    { word: "terre", missing: "e", display: "t_rre" },
    { word: "grand", missing: "a", display: "gr_nd" },
    { word: "lune", missing: "u", display: "l_ne" },
    { word: "faire", missing: "a", display: "f_ire" },
    { word: "plus", missing: "u", display: "pl_s" },
    { word: "homme", missing: "o", display: "h_mme" },
    { word: "lait", missing: "a", display: "l_it" },
    { word: "mai", missing: "a", display: "m_i" },
    { word: "moi", missing: "o", display: "m_i" },
    { word: "mon", missing: "o", display: "m_n" },
    { word: "beaucoup", missing: "e", display: "b_aucoup" },
    { word: "doit", missing: "o", display: "d_it" },
    { word: "fait", missing: "a", display: "f_it" },
    { word: "bouger", missing: "o", display: "b_uger" },
    { word: "argent", missing: "a", display: "_rgent" },
    { word: "mère", missing: "è", display: "m_re" },
    { word: "musique", missing: "u", display: "m_sique" },
    { word: "rencontrer", missing: "e", display: "r_ncontrer" },
    { word: "nouveau", missing: "o", display: "n_uveau" },
    { word: "gentil", missing: "e", display: "g_ntil" },
    { word: "nom", missing: "o", display: "n_m" },
    { word: "maintenant", missing: "a", display: "m_intenant" },
    { word: "non", missing: "o", display: "n_n" },
    { word: "pas", missing: "a", display: "p_s" },
    { word: "besoin", missing: "e", display: "b_soin" },
    { word: "suivant", missing: "u", display: "s_ivant" },
    { word: "nuit", missing: "u", display: "n_it" },
    { word: "neuf", missing: "e", display: "n_uf" },
    { word: "près", missing: "è", display: "pr_s" },
    { word: "nouvelles", missing: "o", display: "n_uvelles" },
    { word: "midi", missing: "i", display: "m_di" },
    { word: "nord", missing: "o", display: "n_rd" },
    { word: "note", missing: "o", display: "n_te" },
    { word: "nombre", missing: "o", display: "n_mbre" },
    { word: "infirmière", missing: "i", display: "_nfirmière" },
    { word: "vieux", missing: "i", display: "v_eux" },
    { word: "ouvrir", missing: "u", display: "o_vrir" },
    { word: "sur", missing: "u", display: "s_r" },
    { word: "dehors", missing: "e", display: "d_hors" },
    { word: "de", missing: "e", display: "d_" },
    { word: "ou", missing: "o", display: "_u" },
    { word: "un", missing: "u", display: "_n" },
    { word: "seulement", missing: "e", display: "s_ulement" },
    { word: "notre", missing: "o", display: "n_tre" },
    { word: "propre", missing: "o", display: "pr_pre" },
    { word: "éteint", missing: "é", display: "_teint" },
    { word: "huile", missing: "u", display: "h_ile" },
    { word: "fois", missing: "o", display: "f_is" },
    { word: "ordre", missing: "o", display: "_rdre" },
    { word: "autre", missing: "a", display: "_utre" },
    { word: "océan", missing: "é", display: "oc_an" },
    { word: "souvent", missing: "o", display: "s_uvent" },
    { word: "jouer", missing: "o", display: "j_uer" },
    { word: "mettre", missing: "e", display: "m_ttre" },
    { word: "parc", missing: "a", display: "p_rc" },
    { word: "stylo", missing: "y", display: "st_lo" },
    { word: "animal", missing: "a", display: "_nimal" },
    { word: "gens", missing: "e", display: "g_ns" },
    { word: "lieu", missing: "i", display: "l_eu" },
    { word: "plaire", missing: "a", display: "pl_ire" },
    { word: "tirer", missing: "i", display: "t_rer" },
    { word: "pousser", missing: "o", display: "p_usser" },
    { word: "choisir", missing: "o", display: "ch_isir" },
    { word: "partie", missing: "a", display: "p_rtie" },
    { word: "page", missing: "a", display: "p_ge" },
    { word: "peinture", missing: "e", display: "p_inture" },
    { word: "papier", missing: "a", display: "p_pier" },
    { word: "fête", missing: "ê", display: "f_te" },
    { word: "chemin", missing: "e", display: "ch_min" },
    { word: "paix", missing: "a", display: "p_ix" },
  ];

  const currentWord = words[currentRound];

  useEffect(() => {
    if (currentWord) {
      setDisplayWord(currentWord.display);
    }
  }, [currentWord]);

  useEffect(() => {
    if (userGuess && currentWord) {
      const correct = userGuess.toLowerCase() === currentWord.missing.toLowerCase();
      setIsCorrect(correct);
      
      if (correct) {
        // Remplir la lettre manquante dans le mot affiché
        const filledWord = currentWord.word;
        setDisplayWord(filledWord);
        
        // Avancer automatiquement au mot suivant après 2 secondes
        setTimeout(() => {
          nextRound();
        }, 2000);
      }
    }
  }, [userGuess, currentWord]);

  const startGame = () => {
    setIsGameActive(true);
    setCurrentRound(0);
    setShowAnswer(false);
    setUserGuess("");
    setIsCorrect(false);
    if (words[0]) {
      setDisplayWord(words[0].display);
    }
  };

  const nextRound = () => {
    if (currentRound < words.length - 1) {
      setCurrentRound(currentRound + 1);
      setShowAnswer(false);
      setUserGuess("");
      setIsCorrect(false);
      if (words[currentRound + 1]) {
        setDisplayWord(words[currentRound + 1].display);
      }
    } else {
      // Jeu terminé
      setIsGameActive(false);
      setCurrentRound(0);
    }
  };

  const handleGuess = (letter: string) => {
    if (!isCorrect) { // Permettre la saisie seulement si pas encore correct
      setUserGuess(letter.toLowerCase());
    }
  };

  const stopGame = () => {
    setIsGameActive(false);
    setCurrentRound(0);
    setShowAnswer(false);
    setUserGuess("");
    setIsCorrect(false);
  };

  return (
    <div className="bg-white min-h-screen p-8">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-6xl font-bold mb-8 text-gray-800">
          📝 Compléter les Mots
        </h1>

        <div className="mb-8">
          <p className="text-2xl text-gray-600 mb-4">
            Devinez la lettre manquante pour compléter le mot français !
          </p>
          {isGameActive && (
            <div className="text-3xl font-bold text-blue-600">
              Mot {currentRound + 1} sur {words.length}
            </div>
          )}
        </div>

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
                  onClick={() => setShowAnswer(!showAnswer)}
                  size="lg"
                  className="text-2xl px-8 py-4 bg-yellow-600 hover:bg-yellow-700"
                >
                  {showAnswer ? "Cacher la Réponse" : "Montrer la Réponse"}
                </Button>
                <Button
                  onClick={nextRound}
                  size="lg"
                  className="text-2xl px-8 py-4 bg-blue-600 hover:bg-blue-700"
                >
                  Mot Suivant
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
        <div className="bg-gray-50 rounded-3xl p-8 shadow-lg min-h-[60vh] flex flex-col items-center justify-center">
          {!isGameActive ? (
            <div className="text-4xl text-gray-500">
              Cliquez sur "Commencer le Jeu" pour débuter
            </div>
          ) : (
            <div className="text-center space-y-8">
              {/* Mot avec lettre manquante ou mot complété */}
              <div className={`text-[20rem] font-bold leading-none tracking-wider ${
                isCorrect ? 'text-green-600' : 'text-blue-600'
              }`}>
                {displayWord}
              </div>

              {/* Montrer la réponse si demandé */}
              {showAnswer && (
                <div className="text-3xl font-bold text-red-600 mb-4 p-4 bg-red-100 rounded-xl border-4 border-red-400 shadow-lg">
                  🎯 RÉPONSE : {currentWord.word}
                </div>
              )}

              {/* Saisie pour la devinette */}
              {!isCorrect && (
                <div className="space-y-4">
                  <div className="text-3xl text-gray-700">
                    Quelle lettre manque-t-il ?
                  </div>
                  <input
                    type="text"
                    maxLength={1}
                    value={userGuess}
                    onChange={(e) => handleGuess(e.target.value)}
                    className="text-6xl text-center w-32 h-32 border-4 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                    placeholder="?"
                  />
                  {userGuess && (
                    <div className="text-2xl">
                      {userGuess.toLowerCase() === currentWord.missing.toLowerCase() ? (
                        <span className="text-green-600 font-bold">✓ Correct ! Passage au mot suivant...</span>
                      ) : (
                        <span className="text-red-600 font-bold">✗ Essayez encore</span>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Montrer le message de succès quand correct */}
              {isCorrect && (
                <div className="text-4xl font-bold text-green-600">
                  🎉 Parfait ! Passage au mot suivant...
                </div>
              )}
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="mt-12 bg-blue-50 rounded-2xl p-8">
          <h2 className="text-3xl font-bold mb-4 text-blue-800">Comment Jouer</h2>
          <div className="text-xl text-blue-700 space-y-2">
            <p>1. Regardez le mot français avec la lettre manquante</p>
            <p>2. Tapez votre devinette dans la case de saisie</p>
            <p>3. Quand c'est correct, le mot se complète et avance automatiquement</p>
            <p>4. Cliquez sur "Montrer la Réponse" si vous avez besoin d'aide</p>
            <p>5. Complétez tous les 250 mots !</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FillInTheBlankFr;