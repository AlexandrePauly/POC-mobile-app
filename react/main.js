import React, { useState, useEffect } from 'react';
import { Heart, Club, Diamond, Spade, HelpCircle, RotateCcw } from 'lucide-react';

const TruthCardGame = () => {
  const [deck, setDeck] = useState([]);
  const [currentCard, setCurrentCard] = useState(null);
  const [showHelp, setShowHelp] = useState(false);
  const [suggestion, setSuggestion] = useState('');

  const suits = {
    hearts: { name: '♥', color: '#e11d48', icon: Heart, action: 'Question amour/sexe' },
    clubs: { name: '♣', color: '#1e293b', icon: Club, action: 'Question générale' },
    diamonds: { name: '♦', color: '#dc2626', icon: Diamond, action: 'Tu préfères' },
    spades: { name: '♠', color: '#0f172a', icon: Spade, action: 'Je n\'ai jamais' }
  };

  const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'V', 'D', 'R'];

  const questionBank = {
    hearts: {
      easy: [
        "As-tu déjà eu le béguin pour quelqu'un ici ?",
        "Quel est ton type de personne idéal ?",
        "Préfères-tu les relations sérieuses ou casual ?",
        "Quel est le compliment qui te fait le plus plaisir ?",
        "Qu'est-ce qui te fait craquer chez quelqu'un ?",
        "Quel est ton premier souvenir amoureux ?",
        "Comment préfères-tu qu'on te drague ?",
        "Quelle est ta définition d'un rendez-vous parfait ?",
        "Es-tu plutôt romantique ou pas du tout ?",
        "Quelle est la qualité que tu recherches le plus chez un partenaire ?",
        "As-tu déjà écrit une lettre d'amour ?",
        "Quel est ton film ou série romantique préféré ?",
        "Crois-tu au coup de foudre ?",
        "Quel est ton langage d'amour principal ?",
        "As-tu déjà chanté une chanson d'amour à quelqu'un ?",
        "Quelle est ta chanson d'amour préférée ?",
        "Préfères-tu faire le premier pas ou qu'on le fasse pour toi ?",
        "Quel surnom mignon aimerais-tu qu'on te donne ?",
        "As-tu déjà fait une déclaration d'amour embarrassante ?",
        "Quelle est la chose la plus mignonne qu'on t'ait dite ?"
      ],
      medium: [
        "Quelle est la chose la plus romantique qu'on t'ait faite ?",
        "As-tu déjà trompé quelqu'un ?",
        "Quel est ton plus grand regret amoureux ?",
        "Décris ton meilleur souvenir intime",
        "As-tu déjà été en couple avec deux personnes en même temps ?",
        "Quelle est l'expérience la plus folle que tu aies vécue avec un partenaire ?",
        "As-tu déjà eu des sentiments pour quelqu'un en couple ?",
        "Quel est le mensonge le plus gros que tu aies dit à un ex ?",
        "As-tu déjà simulé pendant l'acte ?",
        "Combien de partenaires as-tu eu ?",
        "As-tu déjà regretté d'avoir couché avec quelqu'un ?",
        "Quelle est ta plus grande insécurité en amour ?",
        "As-tu déjà été largué de manière horrible ?",
        "Quelle est la rupture la plus difficile que tu aies vécue ?",
        "As-tu déjà embrassé quelqu'un dont tu ne te souviens pas ?",
        "Quel est le pire plan cul que tu aies eu ?",
        "As-tu déjà stalké un ex sur les réseaux sociaux ?",
        "Quelle est la chose la plus gênante qui te soit arrivée pendant l'acte ?",
        "As-tu déjà eu une aventure secrète ?",
        "Quel âge avais-tu lors de ta première fois et comment c'était ?"
      ],
      hard: [
        "Quelle est ta fantaisie secrète que tu n'as jamais osé réaliser ?",
        "As-tu déjà été amoureux de deux personnes en même temps ?",
        "Quelle est la chose la plus osée que tu aies faite en public ?",
        "Si tu pouvais coucher avec quelqu'un ici sans conséquences, qui ce serait ?",
        "As-tu déjà participé à un plan à trois ou plus ?",
        "Quelle est la chose la plus perverse à laquelle tu aies pensé ?",
        "As-tu déjà couché avec quelqu'un pour autre chose que l'attirance ?",
        "Quel est ton kink le plus inavouable ?",
        "As-tu déjà été attiré sexuellement par quelqu'un de très inapproprié ?",
        "Quelle est la limite que tu ne franchirais jamais au lit ?",
        "As-tu déjà trompé pendant que ton partenaire dormait à côté ?",
        "Combien de personnes dans cette pièce voudrais-tu embrasser ?",
        "Quelle est la chose la plus dégradante que tu aies acceptée par amour ?",
        "As-tu déjà couché avec quelqu'un pour te venger ?",
        "Quelle partie du corps te fait le plus fantasmer chez les autres ?",
        "As-tu déjà fait l'amour en pensant à quelqu'un d'autre ?",
        "Quel est ton fantasme le plus sombre que tu gardes secret ?",
        "As-tu déjà utilisé quelqu'un juste pour le sexe ?",
        "Quelle est la pire chose que tu aies faite pour obtenir l'attention de quelqu'un ?",
        "Si tu pouvais revivre une nuit avec n'importe qui, qui et pourquoi ?"
      ]
    },
    clubs: {
      easy: [
        "Quelle est ta plus grande peur ?",
        "Si tu pouvais avoir un super-pouvoir, lequel ?",
        "Quel est ton souvenir d'enfance préféré ?",
        "Quelle est la chose dont tu es le plus fier ?",
        "Si tu gagnais au loto demain, que ferais-tu ?",
        "Quel est ton plus grand rêve dans la vie ?",
        "Quelle est ta passion secrète ?",
        "Si tu pouvais dîner avec n'importe qui, mort ou vivant, qui ?",
        "Quel est ton talent caché ?",
        "Quelle est la chose la plus spontanée que tu aies faite ?",
        "Si tu pouvais vivre n'importe où, où irais-tu ?",
        "Quel est ton film préféré de tous les temps ?",
        "Quelle est ta plus grande qualité selon toi ?",
        "Quel est ton plus grand défaut ?",
        "Si tu pouvais changer une chose dans ta vie, quoi ?",
        "Quelle est ta plus grande réussite ?",
        "Quel métier aurais-tu aimé faire si l'argent n'était pas un problème ?",
        "Quelle est la meilleure décision que tu aies prise ?",
        "Si tu pouvais retourner à un âge, lequel et pourquoi ?",
        "Quel est ton plus beau voyage ?"
      ],
      medium: [
        "Quelle est la chose la plus embarrassante qui te soit arrivée ?",
        "As-tu déjà menti à tes parents sur quelque chose d'important ?",
        "Quel est ton plus grand secret ?",
        "Si tu savais que tu vas mourir demain, que ferais-tu ?",
        "As-tu déjà volé quelque chose de valeur ?",
        "Quelle est la chose la plus stupide que tu aies faite étant ivre ?",
        "As-tu déjà été viré d'un job ? Pourquoi ?",
        "Quel est le plus gros mensonge que tu aies raconté ?",
        "As-tu déjà trahi la confiance d'un ami ?",
        "Quelle est ta plus grande honte ?",
        "As-tu déjà fait quelque chose d'illégal ?",
        "Quel est ton plus grand échec ?",
        "As-tu déjà fait semblant d'être malade pour éviter quelque chose ?",
        "Quelle est la rumeur la plus folle qu'on ait racontée sur toi ?",
        "As-tu déjà espionné quelqu'un ? Qui et pourquoi ?",
        "Quel est le secret le plus lourd que tu portes ?",
        "As-tu déjà menti sur ton CV ou lors d'un entretien ?",
        "Quelle est la chose la plus hypocrite que tu aies faite ?",
        "As-tu déjà saboté quelqu'un volontairement ?",
        "Quel est ton plus grand regret dans la vie ?"
      ],
      hard: [
        "Quelle est la chose la plus immorale que tu aies faite ?",
        "As-tu déjà eu des pensées sombres ? Lesquelles ?",
        "Si tu pouvais effacer un événement de ta vie, lequel ?",
        "Quelle est la vérité sur toi que personne ne connaît ?",
        "As-tu déjà souhaité la mort de quelqu'un ?",
        "Quelle est la chose la plus cruelle que tu aies dite à quelqu'un ?",
        "As-tu déjà eu envie de tout abandonner ? Pourquoi ?",
        "Si tu devais tuer quelqu'un pour sauver un proche, le ferais-tu ?",
        "Quel est le traumatisme qui t'a le plus marqué ?",
        "As-tu déjà fait du mal à quelqu'un intentionnellement ?",
        "Quelle est ta plus grande lâcheté ?",
        "Si tu pouvais ruiner la vie de quelqu'un sans conséquences, qui ?",
        "As-tu déjà été complice de quelque chose de grave ?",
        "Quel secret de quelqu'un d'autre as-tu révélé par vengeance ?",
        "Quelle est la chose la plus égoïste que tu aies faite ?",
        "As-tu déjà profité de la faiblesse de quelqu'un ?",
        "Si on te payait un million, quelle ligne rouge franchirais-tu ?",
        "Quelle partie de ton passé te hante encore aujourd'hui ?",
        "As-tu déjà manipulé quelqu'un pour obtenir ce que tu voulais ?",
        "Quelle est la vérité que tu ne diras jamais à tes proches ?"
      ]
    },
    diamonds: {
      easy: [
        "Tu préfères : être riche ou célèbre ?",
        "Tu préfères : vivre sans musique ou sans films ?",
        "Tu préfères : pouvoir voler ou devenir invisible ?",
        "Tu préfères : été ou hiver ?",
        "Tu préfères : vivre en ville ou à la campagne ?",
        "Tu préfères : ne plus jamais manger sucré ou salé ?",
        "Tu préfères : être trop chaud ou trop froid tout le temps ?",
        "Tu préfères : ne plus jamais utiliser ton téléphone ou ton ordinateur ?",
        "Tu préfères : parler toutes les langues ou jouer de tous les instruments ?",
        "Tu préfères : vivre sans télé ou sans musique ?",
        "Tu préfères : avoir un chien ou un chat ?",
        "Tu préfères : café ou thé ?",
        "Tu préfères : plage ou montagne ?",
        "Tu préfères : pizza ou burger ?",
        "Tu préfères : lire les pensées ou voir l'avenir ?",
        "Tu préfères : être bloqué dans le passé ou dans le futur ?",
        "Tu préfères : avoir plus de temps ou plus d'argent ?",
        "Tu préfères : ne jamais vieillir physiquement ou mentalement ?",
        "Tu préfères : pouvoir téléporter ou arrêter le temps ?",
        "Tu préfères : être très intelligent ou très charismatique ?"
      ],
      medium: [
        "Tu préfères : savoir quand tu vas mourir ou comment ?",
        "Tu préfères : perdre tous tes souvenirs ou ne jamais pouvoir en créer de nouveaux ?",
        "Tu préfères : pouvoir lire les pensées ou voir l'avenir ?",
        "Tu préfères : vivre sans internet ou sans clim/chauffage ?",
        "Tu préfères : être seul toute ta vie ou avec quelqu'un que tu n'aimes pas ?",
        "Tu préfères : perdre la vue ou l'ouïe ?",
        "Tu préfères : connaître toute la vérité sur l'univers ou avoir la vie éternelle ?",
        "Tu préfères : revivre le même jour ou ne plus jamais dormir ?",
        "Tu préfères : pouvoir changer ton passé ou voir ton avenir ?",
        "Tu préfères : avoir toujours raison ou toujours être heureux ?",
        "Tu préfères : être aimé ou respecté ?",
        "Tu préfères : perdre tous tes biens ou tous tes souvenirs ?",
        "Tu préfères : toujours dire la vérité ou toujours mentir ?",
        "Tu préfères : être exceptionnellement beau ou exceptionnellement intelligent ?",
        "Tu préfères : vivre 200 ans en mauvaise santé ou 50 en parfaite santé ?",
        "Tu préfères : avoir le pouvoir de changer le passé ou d'influencer l'avenir ?",
        "Tu préfères : être pauvre et entouré ou riche et seul ?",
        "Tu préfères : tout savoir ou être toujours surpris ?",
        "Tu préfères : être célèbre après ta mort ou oublié mais heureux de ton vivant ?",
        "Tu préfères : vivre sans émotions ou avec des émotions incontrôlables ?"
      ],
      hard: [
        "Tu préfères : sauver ta famille ou 100 inconnus ?",
        "Tu préfères : perdre ton meilleur ami ou tous tes autres amis ?",
        "Tu préfères : trahir quelqu'un ou être trahi ?",
        "Tu préfères : vivre dans un monde sans art ou sans science ?",
        "Tu préfères : tuer quelqu'un innocent ou laisser mourir 10 personnes ?",
        "Tu préfères : sacrifier ta vie pour un inconnu ou laisser mourir 5 proches ?",
        "Tu préfères : être responsable d'une catastrophe ou impuissant face à elle ?",
        "Tu préfères : vivre en sachant que tout est déterminé ou que rien n'a de sens ?",
        "Tu préfères : pouvoir sauver une personne de la mort ou empêcher une guerre ?",
        "Tu préfères : être immortel en voyant tous tes proches mourir ou mourir jeune ?",
        "Tu préfères : perdre ton identité ou perdre tous ceux que tu aimes ?",
        "Tu préfères : vivre en dictature avec sécurité ou en anarchie avec liberté ?",
        "Tu préfères : torturer quelqu'un pour sauver des milliers de vies ou ne rien faire ?",
        "Tu préfères : découvrir que ta vie est une simulation ou qu'il n'y a rien après la mort ?",
        "Tu préfères : sauver ton enfant ou 1000 enfants inconnus ?",
        "Tu préfères : revivre ta pire journée chaque jour ou ne plus jamais ressentir de joie ?",
        "Tu préfères : être le bourreau ou la victime ?",
        "Tu préfères : vivre avec un poids sur la conscience ou être puni injustement ?",
        "Tu préfères : sacrifier ta morale pour le bonheur ou rester moral dans la souffrance ?",
        "Tu préfères : mourir en héros ou vivre en lâche ?"
      ]
    },
    spades: {
      easy: [
        "Je n'ai jamais... chanté sous la douche",
        "Je n'ai jamais... menti sur mon âge",
        "Je n'ai jamais... raté un examen",
        "Je n'ai jamais... volé quelque chose",
        "Je n'ai jamais... fait semblant d'être malade pour éviter quelque chose",
        "Je n'ai jamais... stalké quelqu'un sur les réseaux sociaux",
        "Je n'ai jamais... oublié l'anniversaire de quelqu'un d'important",
        "Je n'ai jamais... menti pour éviter une sortie sociale",
        "Je n'ai jamais... regardé une série en entier en une journée",
        "Je n'ai jamais... mangé quelque chose tombé par terre",
        "Je n'ai jamais... envoyé un message à la mauvaise personne",
        "Je n'ai jamais... fouillé dans le téléphone de quelqu'un",
        "Je n'ai jamais... menti sur mes notes à mes parents",
        "Je n'ai jamais... fait semblant d'avoir lu un livre",
        "Je n'ai jamais... pleuré pendant un film d'animation",
        "Je n'ai jamais... triché à un jeu de société",
        "Je n'ai jamais... fait croire que j'étais occupé pour éviter quelqu'un",
        "Je n'ai jamais... google mon propre nom",
        "Je n'ai jamais... menti sur mon poids ou ma taille",
        "Je n'ai jamais... raconté un secret qu'on m'avait confié"
      ],
      medium: [
        "Je n'ai jamais... embrassé quelqu'un du même sexe",
        "Je n'ai jamais... été arrêté par la police",
        "Je n'ai jamais... pleuré devant un film",
        "Je n'ai jamais... trompé à un examen",
        "Je n'ai jamais... volé dans un magasin",
        "Je n'ai jamais... eu une IST",
        "Je n'ai jamais... menti sur mon statut relationnel",
        "Je n'ai jamais... embrassé quelqu'un en étant en couple",
        "Je n'ai jamais... été viré d'un travail",
        "Je n'ai jamais... uriné dans une piscine",
        "Je n'ai jamais... envoyé de nude",
        "Je n'ai jamais... fait un ghost à quelqu'un",
        "Je n'ai jamais... eu un kick de quelqu'un de beaucoup plus vieux/jeune",
        "Je n'ai jamais... menti sur mon nombre de partenaires",
        "Je n'ai jamais... regardé le téléphone de mon/ma partenaire en cachette",
        "Je n'ai jamais... eu une aventure avec un collègue",
        "Je n'ai jamais... été aux urgences pour une raison embarrassante",
        "Je n'ai jamais... fait semblant d'avoir un orgasme",
        "Je n'ai jamais... couché avec quelqu'un le soir de ma rencontre",
        "Je n'ai jamais... menti pour obtenir un avantage au travail"
      ],
      hard: [
        "Je n'ai jamais... eu de relation d'un soir",
        "Je n'ai jamais... consommé de drogues",
        "Je n'ai jamais... eu de sentiments pour l'ex de mon ami(e)",
        "Je n'ai jamais... été viré d'un travail",
        "Je n'ai jamais... trompé quelqu'un physiquement",
        "Je n'ai jamais... fait l'amour dans un lieu public",
        "Je n'ai jamais... été en relation avec plusieurs personnes en même temps",
        "Je n'ai jamais... couché avec quelqu'un pour de l'argent ou des faveurs",
        "Je n'ai jamais... participé à un plan à trois",
        "Je n'ai jamais... eu une relation avec quelqu'un de marié",
        "Je n'ai jamais... fait quelque chose de sexuel que je regrette profondément",
        "Je n'ai jamais... trompé avec un ami proche de mon ex",
        "Je n'ai jamais... menti sur une maladie grave",
        "Je n'ai jamais... fait du chantage émotionnel",
        "Je n'ai jamais... ruiné volontairement la réputation de quelqu'un",
        "Je n'ai jamais... été complice d'un délit",
        "Je n'ai jamais... souhaité qu'il arrive quelque chose de grave à quelqu'un",
        "Je n'ai jamais... caché quelque chose de majeur à mes proches",
        "Je n'ai jamais... profité de quelqu'un en état d'ivresse",
        "Je n'ai jamais... fait quelque chose dont j'ai vraiment honte"
      ]
    }
  };

  const initDeck = () => {
    const newDeck = [];
    Object.keys(suits).forEach(suit => {
      values.forEach(value => {
        newDeck.push({ suit, value });
      });
    });
    return newDeck.sort(() => Math.random() - 0.5);
  };

  useEffect(() => {
    setDeck(initDeck());
  }, []);

  const getDifficulty = (value) => {
    const easyCards = ['A', '2', '3', '4'];
    const hardCards = ['7', '8', '9', '10', 'V', 'D', 'R'];
    if (easyCards.includes(value)) return 'easy';
    if (hardCards.includes(value)) return 'hard';
    return 'medium';
  };

  const drawCard = () => {
    if (deck.length === 0) {
      setDeck(initDeck());
      return;
    }

    const [card, ...remainingDeck] = deck;
    setCurrentCard(card);
    setDeck(remainingDeck);
    setShowHelp(false);
    setSuggestion('');
  };

  const getHelp = () => {
    if (!currentCard) return;
    
    const difficulty = getDifficulty(currentCard.value);
    const questions = questionBank[currentCard.suit][difficulty];
    const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
    
    setSuggestion(randomQuestion);
    setShowHelp(true);
  };

  const resetGame = () => {
    setDeck(initDeck());
    setCurrentCard(null);
    setShowHelp(false);
    setSuggestion('');
  };

  const SuitIcon = currentCard ? suits[currentCard.suit].icon : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 p-4 flex flex-col items-center justify-center">
      <div className="max-w-md w-full">
        <h1 className="text-4xl font-bold text-white text-center mb-2">
          Jeu de la Vérité
        </h1>
        <p className="text-purple-200 text-center mb-8 text-sm">
          {deck.length} carte{deck.length > 1 ? 's' : ''} restante{deck.length > 1 ? 's' : ''}
        </p>

        {!currentCard ? (
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 text-center border border-white/20">
            <p className="text-white text-lg mb-6">
              Prêt à commencer ? Piochez une carte !
            </p>
            <button
              onClick={drawCard}
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-lg"
            >
              Piocher une carte
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div 
              className="bg-white rounded-3xl p-8 shadow-2xl transform transition-all hover:scale-105"
              style={{ 
                borderTop: `8px solid ${suits[currentCard.suit].color}`,
                animation: 'slideIn 0.3s ease-out'
              }}
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-6xl font-bold" style={{ color: suits[currentCard.suit].color }}>
                  {currentCard.value}
                </span>
                <SuitIcon 
                  size={64} 
                  style={{ color: suits[currentCard.suit].color }}
                  strokeWidth={2}
                />
              </div>
              
              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <p className="text-sm text-gray-600 font-semibold mb-1">ACTION :</p>
                <p className="text-lg font-bold" style={{ color: suits[currentCard.suit].color }}>
                  {suits[currentCard.suit].action}
                </p>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded">
                <p className="text-xs text-yellow-800">
                  💡 Le joueur pose la question aux autres mais n'est pas obligé d'y répondre
                </p>
              </div>
            </div>

            {showHelp && suggestion && (
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 animate-fadeIn">
                <div className="flex items-start gap-3">
                  <HelpCircle className="text-yellow-300 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <p className="text-yellow-300 font-semibold mb-2">Suggestion :</p>
                    <p className="text-white">{suggestion}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={getHelp}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <HelpCircle size={20} />
                Aide
              </button>
              
              <button
                onClick={drawCard}
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-semibold transition-all"
              >
                Carte suivante
              </button>
            </div>

            <button
              onClick={resetGame}
              className="w-full bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 border border-white/20 transition-colors"
            >
              <RotateCcw size={20} />
              Réinitialiser le jeu
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default TruthCardGame;