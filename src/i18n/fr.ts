import type { Pack } from "./pack";

/**
 * French overlay. Anything omitted falls back to the English source.
 *
 * Proper nouns are left alone on purpose: company names, the ELECTRO_SMG tag,
 * tool names and university names are not translated, because that is how they
 * appear on a CV and in search.
 */
export const fr: Pack = {
  identity: {
    title: "Analyste de données & Économiste",
    location: "France / Égypte",
  },

  aboutParagraphsText: [
    "Je m'appelle Zyad Husseini, analyste de données et économiste en devenir, actuellement en Master of Science en Data Analytics à Kedge Business School en France.",
    "Fort d'une solide formation en économie obtenue à l'Université américaine du Caire, complétée par des mineures en administration des affaires et en informatique, j'associe raisonnement analytique et expertise technique.",
    "J'aime me servir des données pour éclairer les décisions et résoudre des problèmes complexes. Mon expérience couvre l'analyse de données, la business intelligence, l'analyse d'investissement et le développement de produits d'IA.",
    "En dehors du travail, je suis un ancien basketteur professionnel avec six années de compétition — la discipline, le collectif et l'envie de performer sous pression.",
    "Une précision utile : mon prénom s'écrit de plusieurs façons — Ziad, Zeyad ou Ziyad Husseini. C'est toujours moi.",
  ],

  stats: [
    { label: "Années d'expérience" },
    { label: "Projets réalisés" },
    { label: "Entreprises" },
    { label: "Langues parlées" },
  ],

  faqs: [
    {
      question: "Qui est Zyad Husseini ?",
      answer:
        "Zyad Husseini est un analyste de données, économiste et entrepreneur égyptien qui travaille entre la France et l'Égypte. Il prépare un MSc en Data Analytics for Business à Kedge Business School, après avoir obtenu en 2025 une licence en économétrie et économie quantitative à l'Université américaine du Caire, avec des mineures en administration des affaires et en informatique. Son travail couvre la business intelligence, l'économétrie, l'analyse d'investissement et le développement de produits d'IA.",
    },
    {
      question: "Que fait Zyad Husseini ?",
      answer:
        "Il transforme les données d'entreprise en décisions — conception de tableaux de bord et de modèles de données Power BI, analyses économétriques et développement de produits d'IA. Il est CEO de PNM Agency, analyste de données chez Pack 'N' Move Logistics Egypt, et cofondateur de Matgarak et fondateur de NAVI. Ses postes précédents couvrent l'automatisation par IA chez bub AI, le développement produit chez Brayn Solutions, l'analyse d'investissement chez Media Trade et la business intelligence chez EFG Holding.",
    },
    {
      question: "Où a-t-il étudié ?",
      answer:
        "Il prépare un MSc en Data Analytics for Business à Kedge Business School en France, prévu pour 2027. Auparavant, il a étudié l'économétrie et l'économie quantitative à l'Université américaine du Caire (AUC), diplômé en 2025 avec des mineures en administration des affaires et en informatique, ainsi qu'une mention au Dean's List. Il a obtenu un baccalauréat américain et international à MASE, en Égypte, en 2020.",
    },
    {
      question: "Sur quoi porte sa recherche ?",
      answer:
        "Son mémoire de master, « Predicting In-Game Spending Behaviour Using Machine Learning : An Economic and Behavioural Analysis », examine si le comportement des joueurs permet de prédire les dépenses en microtransactions dans les jeux free-to-play. Sur cinq jeux de données couvrant plus de 50 000 joueurs, treize classifieurs n'ont pas fait mieux que le hasard — alors que le même pipeline atteignait 0,95 d'AUC sur des données réelles au niveau du jeu, montrant que le signal manquait aux données et non au phénomène.",
    },
    {
      question: "Qu'a démontré son article d'économétrie ?",
      answer:
        "En étudiant les données de la Banque mondiale pour sept pays de 1990 à 2023, il a constaté qu'une hausse de la part des énergies renouvelables dans la consommation était associée à une croissance plus faible à court terme : une hausse d'un point de cette part correspondait à une baisse de 1,44 point de pourcentage de la croissance du PIB par habitant en doubles moindres carrés. La lecture n'est pas de ralentir la décarbonation, mais de la séquencer.",
    },
    {
      question: "En quoi consistait le projet L'Oréal ?",
      answer:
        "Un hackathon L'Oréal consacré à la classification d'affections cutanées à partir de descriptions de produits de beauté, évalué sur le coût carbone et la taille du modèle autant que sur la précision. Au sein d'une équipe de cinq personnes, le pipeline léger a conservé environ 93 % du micro-F1 d'un Longformer affiné tout en émettant près de 2 000 fois moins de CO₂. L'équipe a présenté ses travaux au siège de L'Oréal à Paris.",
    },
    {
      question: "Dans quelles entreprises est-il impliqué ?",
      answer:
        "Il développe plusieurs entreprises en parallèle de son travail d'analyste : PNM Agency, une agence digitale ; PNM Group, un groupe de logistique et de holding ; NAVI, un système d'exploitation pour étudiants ; Matgarak, qui aide les équipes à lancer des produits numériques ; et Qemto, prévisions de marché par apprentissage automatique pour la Bourse égyptienne.",
    },
    {
      question: "Quels outils et langages utilise-t-il ?",
      answer:
        "Power BI et DAX, Python, SQL, STATA, R, C++ et la suite Microsoft Office, avec l'économétrie et l'apprentissage automatique au cœur de l'analyse. Il travaille en anglais et en arabe à un niveau natif, et en français à un niveau professionnel.",
    },
    {
      question: "Zyad Husseini est-il disponible pour un poste ?",
      answer:
        "Oui — il est ouvert aux postes à temps plein, aux stages et au conseil en analyse de données, business intelligence et économie, tout en terminant son MSc à Kedge Business School. Le courriel est la voie la plus rapide : zyadmhrhusseini@aucegypt.edu, ou zmr@pnmico.com pour les demandes professionnelles.",
    },
    {
      question: "Où trouver son CV et son portfolio ?",
      answer:
        "Ce site est le portfolio — projets, recherche et postes réunis au même endroit et tenus à jour. Le CV est téléchargeable en anglais et en français depuis la section CV, et chaque version fait office de curriculum vitae pour les candidatures. Les deux articles de recherche sont également hébergés ici dans leur intégralité : rien à demander par courriel.",
    },
    {
      question: "Fait-il de la compétition en esport ?",
      answer:
        "Oui — il joue à Tekken sous le pseudonyme ELECTRO_SMG, avec Victor, dans la Tekken Egyptian League du circuit Moyen-Orient et Afrique du Tekken World Tour. Une 7e place lors d'un événement Tekken Dojo l'a qualifié pour le tournoi suivant. Cela fait suite à six années de basket professionnel, et le site héberge un match diffusé avec commentaires ainsi que des images tournées sur place.",
    },
    {
      question: "Son nom s'écrit-il autrement ?",
      answer:
        "Oui. La transcription d'un nom arabe ne suit aucune norme unique : Zyad Husseini s'écrit aussi Ziad Husseini, Zeyad Husseini ou Ziyad Husseini. Les travaux universitaires sont déposés sous son nom complet, Zyad Mohamed Mahmoud Reda Husseini. Ils désignent tous la même personne — l'analyste de données et économiste derrière zyadhusseini.com.",
    },
  ],

  venturesIntro:
    "Analyste de données et entrepreneur, il construit des produits numériques, des marques et des entreprises dans la tech, le marketing et la logistique. CEO de PNM Agency ; cofondateur de Matgarak et fondateur de NAVI.",

  ventures: [
    { category: "Agence digitale", description: "Agence digitale qui conçoit marques, sites web et marketing pour des clients de toute la région. Zyad en est le CEO." },
    { category: "Logistique & Holding", description: "Groupe de déménagement et de logistique au service de l'Égypte et du Golfe — la famille de marques Pack N Move." },
    { category: "Ed-Tech", description: "Votre système d'exploitation étudiant — cours, notes, emplois du temps, groupes de travail et outils d'IA dans un seul poste de commande." },
    { category: "Produits numériques", description: "Plateforme e-commerce qu'il a cofondée : ouvrir une boutique, gérer les commandes, connecter la livraison et encaisser les paiements au même endroit." },
    { category: "IA & Marchés", description: "Prévisions de marché par apprentissage automatique pour la Bourse égyptienne — signaux, prévisions et scores en direct." },
  ],

  esports: {
    summary:
      "Je participe à des compétitions Tekken sous le pseudonyme ELECTRO_SMG, avec Victor, dans la Tekken Egyptian League du circuit Moyen-Orient et Afrique du Tekken World Tour. Une 7e place lors d'un événement Tekken Dojo m'a qualifié pour le tournoi suivant.",
    throughline:
      "Les jeux de combat récompensent exactement ce que récompensait le basket : lire son adversaire, s'adapter en cours de série et rester lucide quand un match se joue à quelques images près.",
    history:
      "Tekken fait suite à douze années de compétition sur FIFA et Call of Duty avec Reading Ravens Esports, où les podiums étaient la norme.",
    placement: "7e place",
  },

  education: [
    { degree: "MSc Data Analytics", place: "Bordeaux, France" },
    { degree: "Licence en économétrie & économie quantitative", place: "Le Caire, Égypte" },
  ],

  languages: [
    { name: "Anglais", level: "Bilingue" },
    { name: "Arabe", level: "Bilingue" },
    { name: "Français", level: "Professionnel" },
  ],

  navLinks: [
    { label: "À propos" },
    { label: "Entreprises" },
    { label: "Expérience" },
    { label: "Projets" },
    { label: "Compétences" },
    { label: "Recherche" },
    { label: "Décisions" },
    { label: "Ventures" },
    { label: "CV" },
    { label: "Espace de travail" },
    { label: "Terminal" },
    { label: "Esport" },
    { label: "Contact" },
  ],
};
