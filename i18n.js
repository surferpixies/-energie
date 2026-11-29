(() => {
  'use strict';
  const SUPPORTED=['fr-CA','fr-FR','en'];
  const stored=localStorage.getItem('energieLocale');
  const browser=(navigator.languages||[navigator.language||'fr-CA']).find(l=>/^fr-FR/i.test(l)||/^fr/i.test(l)||/^en/i.test(l));
  const locale=SUPPORTED.includes(stored)?stored:(/^fr-FR/i.test(browser||'')?'fr-FR':/^en/i.test(browser||'')?'en':'fr-CA');
  window.ENERGIE_LOCALE=locale;
  document.documentElement.lang=locale;

  const frFR={
    'Journal':'Journal','Historique':'Historique','Observations':'Observations','Profil':'Profil',
    'Déjeuner':'Petit-déjeuner','Dîner':'Déjeuner','Souper':'Dîner','Collation':'En-cas','Boisson':'Boisson',
    'Courriel':'E-mail','Adresse courriel':'Adresse e-mail','Mot de passe':'Mot de passe',
    'Sauvegarde infonuagique':'Sauvegarde dans le cloud','Sauvegarde en ligne':'Sauvegarde en ligne',
    'Repas enregistrés':'Repas enregistrés','Objectif d\'eau':"Objectif d’eau",'Nombre de gouttes affichées':'Nombre de gouttes affichées',
    'Rappels de ressenti':'Rappels de ressenti','Repas concernés':'Repas concernés','Délai après le repas':'Délai après le repas',
    'Autoriser les notifications':'Autoriser les notifications','Mon repas':'Mon repas','Ajouter un repas':'Ajouter un repas','Modifier le repas':'Modifier le repas',
    "Copier le déjeuner d'hier":"Copier le petit-déjeuner d’hier",'Choisir un repas favori':'Choisir un repas favori',
    'Choisir un favori…':'Choisir un favori…','Type de repas':'Type de repas','Heure':'Heure',
    'Ce que tu as mangé ou bu':'Ce que vous avez mangé ou bu','Énergie avant le repas':'Énergie avant le repas',
    'Photo facultative':'Photo facultative','Notes facultatives':'Notes facultatives','Enregistrer':'Enregistrer',
    'Sommeil de la nuit dernière':'Sommeil de la nuit dernière','Nombre d’heures':"Nombre d’heures",'Nombre d\'heures':"Nombre d’heures",
    'Ajouter une activité':'Ajouter une activité','Choisis une activité':'Choisissez une activité','Durée en minutes':'Durée en minutes',
    'Après le repas':'Après le repas','Comment te sens-tu?':'Comment vous sentez-vous ?','Qu’as-tu ressenti?':'Qu’avez-vous ressenti ?',
    'Sélectionne tous les éléments qui s’appliquent.':'Sélectionnez tous les éléments qui s’appliquent.',
    'Autre chose?':'Autre chose ?','Enregistrer le ressenti':'Enregistrer le ressenti',
    'Bienvenue':'Bienvenue','J’ai compris':'J’ai compris','Ne plus afficher ce message automatiquement':'Ne plus afficher ce message automatiquement',
    'Profil et préférences':'Profil et préférences','Protège ton historique':'Protégez votre historique',
    'La copie locale seule peut disparaître sur iPhone.':'La copie locale seule peut disparaître sur iPhone.',
    'Se connecter':'Se connecter','Se déconnecter':'Se déconnecter','Synchroniser':'Synchroniser',
    'Observations et recommandations':'Observations et recommandations','Insights personnels':'Observations personnelles',
    'Suggestions générales':'Suggestions générales','Afficher les sources':'Afficher les sources',
    'Message d’information':'Message d’information','Afficher':'Afficher','Sauvegarde supplémentaire':'Sauvegarde supplémentaire',
    'Exporter JSON':'Exporter en JSON','Importer JSON':'Importer un JSON','Mes favoris':'Mes favoris',
    'À noter':'À renseigner','À ajouter':'À ajouter','Plusieurs possibles':'Plusieurs possibles','Aucun repas pour cette journée.':'Aucun repas pour cette journée.',
    'Repas':'Repas','Sommeil':'Sommeil','Activité':'Activité','Hydratation':'Hydratation','Énergie avant':'Énergie avant',
    'Aujourd’hui':"Aujourd’hui",'Hier':'Hier','Jour précédent':'Jour précédent','Jour suivant':'Jour suivant',
    'Non connecté':'Non connecté','Hors ligne':'Hors ligne','Erreur synchro':'Erreur de synchronisation','Sauvegardé ☁️':'Sauvegardé ☁️',
    'Marche':'Marche','Course':'Course à pied','Vélo':'Vélo','Musculation':'Renforcement musculaire','Yoga':'Yoga','Natation':'Natation','Autre':'Autre',
    'Mal de tête':'Mal de tête','Mal de ventre':'Mal au ventre','Ballonnements':'Ballonnements','Nausées':'Nausées','Fatigue':'Fatigue',
    'Étourdissements':'Vertiges','Reflux':'Reflux','Gaz':'Gaz','Plein d’énergie':'Plein d’énergie','Bonne humeur':'Bonne humeur',
    'Bonne concentration':'Bonne concentration','Digestion facile':'Digestion facile','Je me sens bien':'Je me sens bien',
    'Langue':'Langue','Langue de l’application':'Langue de l’application','Français (Canada)':'Français (Canada)','Français (France)':'Français (France)','English':'English'
  };
  const en={
    "Saisie plus précise": "More precise entry",
    "Saisie guidée avec le FCÉN": "Guided entry using the CNF",
    "Saisie guidée FCÉN": "Guided CNF entry",
    "Suivre mes apports nutritionnels": "Track my nutrient intake",
    "Afficher le tableau des apports dans Observations. Les journées incomplètes sont indiquées, sans objectif imposé.": "Show nutrient intake in Observations. Incomplete days are identified, with no prescribed targets.",
    "à noter": "to record",
    "À noter": "To record",
    "Aucun repas noté": "No meal logged",
    "Aucune collation notée": "No snack logged",
    "Quantités reliées directement aux fiches FCÉN": "Amounts linked directly to CNF records",
    "Estimation multi-sources · modifiable": "Multi-source estimate · editable",
    "Photo seulement par défaut · ✨ analyse IA sur demande.": "Photo only by default · ✨ AI analysis on request.",
    "Note facultative": "Optional note",
    "Votre mesure de glycémie pourra être indiquée à partir de ": "You can record your blood glucose measurement starting at ",
    "Mesure enregistrée :": "Recorded measurement:",

    "Saisie guidée Ciqual": "Guided Ciqual entry",
    "La saisie guidée nutritionnelle est obligatoire dans tes préférences.": "Guided nutrition entry is required in your preferences.",
    "Aucun aliment trouvé dans les référentiels. Essaie un terme plus simple ou précise la préparation.": "No food found in the reference databases. Try a simpler term or specify how it is prepared.",
    "Entre une quantité valide.": "Enter a valid amount.",
    "Grammes (g)": "Grams (g)",
    "La recherche nutritionnelle n’est pas disponible pour le moment.": "Nutrition search is not available right now.",

    "Recherche un aliment dans le Fichier canadien sur les éléments nutritifs de Santé Canada, choisis une quantité, puis ajoute les autres aliments du repas.": "Search Health Canada's Canadian Nutrient File, choose a quantity, then add the other foods in your meal.",
    "Rechercher un aliment": "Search for a food",
    "Ex. aubergine, œuf, fromage cottage…": "E.g. eggplant, egg, cottage cheese…",
    "Aliment sélectionné": "Selected food",
    "Quantité": "Quantity",
    "Unité": "Unit",
    "Ajouter cet aliment": "Add this food",
    "Aliments du repas": "Foods in this meal",
    "Ajouter un autre aliment": "Add another food",
    "Aucun aliment ajouté pour l’instant.": "No foods added yet.",
    "Les valeurs sont calculées directement à partir des fiches FCÉN choisies et des quantités saisies. Pour un plat maison ou un produit de marque, la composition réelle peut tout de même varier.": "Values are calculated from the selected Canadian Nutrient File records and entered quantities. The actual composition of homemade dishes or branded products may vary.",
    "Terminer la saisie": "Finish entry",
    "Annuler": "Cancel",
    "Fatigue, manque d’énergie ou envie de dormir": "Fatigue, low energy or sleepiness",
    "Faiblesse, étourdissements ou tremblements": "Weakness, dizziness or trembling",
    "Brouillard mental ou concentration difficile": "Brain fog or difficulty concentrating",
    "Mal de tête ou migraine": "Headache or migraine",
    "Sensibilité à la lumière, au bruit ou aux odeurs": "Sensitivity to light, noise or smells",
    "Démangeaisons ou rougeurs": "Itching or redness",
    "Somnolence ou envie de dormir": "Drowsiness or sleepiness",
    "Sensibilité au bruit": "Sensitivity to noise",
    "Difficulté à se concentrer": "Difficulty concentrating",
    "Rougeurs": "Redness",
    "Complété": "Completed",
    "Repas + avant + après": "Meal + before + after",
    "Avant le repas": "Before the meal",
    "Après le repas": "After the meal",
    "Modifier": "Edit",
    "Compose ton repas ou reprends un repas récent": "Build your meal or reuse a recent one",
    "Déjeuner d’hier": "Yesterday’s breakfast",
    "Souper d’hier": "Yesterday’s dinner",
    "Souper précédent": "Previous dinner",
    "Favoris": "Favorites",
    "Récents": "Recent",
    "Description du repas · 1 000 caractères maximum": "Meal description · 1,000 characters maximum",
    "Comment cette estimation a-t-elle été calculée ?": "How was this estimate calculated?",
    "Comment cette estimation a-t-elle été calculée?": "How was this estimate calculated?",
    "Nutrition estimée": "Estimated nutrition",
    "Détail du calcul": "Calculation details",
    "Source du calcul :": "Calculation source:",
    "Quantité interprétée :": "Interpreted quantity:",
    "Correspondance :": "Match:",
    "Les valeurs demeurent des estimations et peuvent varier selon le produit, la portion et la préparation.": "Values are estimates and may vary by product, serving size and preparation.",
    "Inconforts": "Discomforts",
    "Ballonnements": "Bloating",
    "Gaz": "Gas",
    "Douleurs ou crampes abdominales": "Abdominal pain or cramps",
    "Reflux ou brûlures d’estomac": "Reflux or heartburn",
    "Nausées ou vomissements": "Nausea or vomiting",
    "Diarrhée ou selles urgentes": "Diarrhea or urgent bowel movements",
    "Constipation": "Constipation",
    "Lourdeur ou digestion lente": "Heaviness or slow digestion",
    "Suivi de la glycémie": "Blood glucose tracking",
    "Mesure de glycémie à noter": "Blood glucose measurement due",
    "Enregistrer": "Save",
    "Mesure enregistrée :": "Recorded measurement:",
    "Dépense estimée": "Estimated expenditure",
    "Dépense planifiée": "Planned expenditure",
    "avant le repère déficit": "before the deficit target",
    "Non consigné": "Not recorded",
    "1 ressenti": "1 feeling",
    "Options de ce client": "Options for this client",
    "La configuration des options nécessite la migration Supabase des options par client, puis une connexion au serveur.": "Configuring options requires the Supabase per-client options migration and a server connection.",
    "Adapte Énergie à ce client. Une option imposée s’applique et son contrôle est caché dans son profil. Les autorisations de partage restent au client.": "Adapt Énergie to this client. A required option applies and its control is hidden in their profile. Sharing permissions remain under the client’s control.",
    "Qui choisit ?": "Who chooses?",
    "Réglage": "Setting",
    "Au choix du client": "Client’s choice",
    "Par défaut, modifiable": "Default, client can change",
    "Imposé par le professionnel": "Required by the professional",
    "Activé": "Enabled",
    "Désactivé": "Disabled",
    "Enregistrer les options de ce client": "Save options for this client",
    "Un réglage par défaut laisse ensuite le client choisir. En repassant au choix du client, ses préférences personnelles sont rétablies. Les données enregistrées sont conservées.": "A default setting lets the client choose afterwards. Switching back to the client’s choice restores their personal preferences. Saved data is preserved.",
    "Options enregistrées. Elles seront appliquées à la prochaine synchronisation du client.": "Options saved. They will apply at the client’s next sync.",
    "Configuration non confirmée par le serveur.": "Configuration not confirmed by the server.",
    "Impossible d’enregistrer les options.": "Could not save options.",
    "Afficher la saisie guidée FCÉN": "Show CNF guided entry",
    "Afficher la saisie guidée Ciqual": "Show Ciqual guided entry",
    "Exiger la saisie guidée": "Require guided entry",
    "Afficher les raisons de manger": "Show eating reasons",
    "Afficher les éléments reconnus": "Show recognized items",
    "Masquer les repas complétés en vue Sommaire": "Hide completed meals in Summary view",
    "Saisie des aliments": "Food entry",
    "Favoris, méthodes de saisie et options des repas": "Favorites, entry methods and meal options",

    "Ce que j’apprends de toi": "What I’m learning about you",
    "Ton journal en bref": "Your journal at a glance",
    "Tes repas et tes ressentis construisent le portrait de tes habitudes. Les autres suivis ajoutent du contexte.": "Your meals and how you feel build a picture of your habits. Other tracking adds context.",
    "Couverture du journal": "Journal coverage",
    "Ton portrait commence avec ta première entrée.": "Your picture begins with your first entry.",
    "repas et collations": "meals and snacks",
    "Les repas et leurs ressentis": "Meals and how you feel",
    "Le cœur de ce que le Cerveau apprend de toi.": "The core of what the Brain learns about you.",
    "Journées avec ce repas consigné": "Days with this meal recorded",
    "Repas et collations avec un ressenti avant": "Meals and snacks with feelings recorded before",
    "Repas et collations avec un ressenti après": "Meals and snacks with feelings recorded after",
    "Les trois repas principaux servent de repères de saisie. Une entrée absente ne signifie pas que tu n’as pas mangé. Les collations sont facultatives.": "The three main meals are recording benchmarks. A missing entry does not mean you did not eat. Snacks are optional.",
    "Au fil des semaines": "Week by week",
    "Comment ton journal se documente, semaine après semaine.": "How your journal builds up, week after week.",
    "Semaine partielle": "Partial week",
    "Semaine entière": "Full week",
    "Sans données": "No data",
    "La comparaison apparaîtra après deux semaines complètes de suivi.": "A comparison will appear after two full weeks of tracking.",
    "Ton journal est plus complet que la semaine précédente.": "Your journal is more complete than the previous week.",
    "Ton journal contient moins d’informations que la semaine précédente.": "Your journal has less information than the previous week.",
    "La couverture de ton journal est stable d’une semaine à l’autre.": "Your journal coverage is stable from week to week.",
    "Les semaines partielles sont indiquées. La comparaison porte sur les deux dernières semaines complètes.": "Partial weeks are marked. The comparison uses the two most recent full weeks.",
    "Ce qui ajoute du contexte": "What adds context",
    "Journées avec sommeil consigné": "Days with sleep recorded",
    "Journées avec eau consignée": "Days with water recorded",
    "Journées avec pas consignés": "Days with steps recorded",
    "Journées avec une activité consignée": "Days with an activity recorded",
    "Les activités enrichissent le contexte sans diminuer la couverture lorsqu’il n’y en a pas.": "Activities add context without lowering coverage when none are recorded.",
    "Le savais-tu ?": "Did you know?",
    "Ce que tu consignes dans ton journal nourrit le Cerveau d’Énergie. Les observations puisent dans ces informations pour faire ressortir des tendances : les repas et les ressentis en sont le cœur; le sommeil, l’eau et les mouvements ajoutent du contexte.": "What you record in your journal feeds Énergie’s Brain. Observations draw on this information to highlight patterns: meals and how you feel are at the core; sleep, water and movement add context.",
    "Pour enrichir ce portrait": "To enrich this picture",
    "Commence avec un repas et tes ressentis avant et après. Le Cerveau construira progressivement son portrait.": "Start with a meal and how you feel before and after. The Brain will gradually build its picture.",
    "Consigner les repas qui manquent habituellement aiderait le Cerveau à mieux connaître tes journées.": "Recording meals that are usually missing would help the Brain better understand your days.",
    "Les ressentis avant les repas sont moins souvent renseignés. Quelques notes ajouteraient du contexte à tes observations.": "Feelings before meals are recorded less often. A few notes would add context to your observations.",
    "Les ressentis après les repas sont moins souvent renseignés. Quelques notes aideraient à enrichir tes observations.": "Feelings after meals are recorded less often. A few notes would help enrich your observations.",
    "Tes repas et tes ressentis sont régulièrement documentés. Continue à ton rythme : chaque entrée enrichit le portrait.": "Your meals and how you feel are regularly recorded. Keep going at your own pace: each entry enriches the picture.",
    "Comment cette couverture est calculée": "How this coverage is calculated",
    "Les repas et les ressentis représentent 80 % de la couverture : 40 % pour les trois repas principaux, 20 % pour les ressentis avant et 20 % pour les ressentis après. L’eau, le sommeil et les pas, si leur suivi est activé, partagent les 20 % restants. Les activités ne sont pas pénalisées.": "Meals and how you feel account for 80% of coverage: 40% for the three main meals, 20% for feelings before and 20% for feelings after. Water, sleep and steps, when tracking is enabled, share the remaining 20%. Activities are not penalized.",
    "La période couvre les quatre dernières semaines, à partir de ta première journée documentée. Les journées vides suivantes sont incluses. Il s’agit de la présence des informations, pas d’une note sur tes habitudes ni d’une certitude sur les observations.": "The period covers the four most recent weeks, starting with your first documented day. Later empty days are included. This measures the presence of information, not a grade for your habits or certainty about observations.",
    "Aliments, raisons de manger et suppléments": "Foods, eating reasons and supplements",
    "Ces détails sont préparés à l’ouverture.": "These details are prepared when opened.",
    "Données alimentaires reconnaissables": "Recognizable food information",
    "Aliments reconnus dans les entrées des 60 derniers jours.": "Foods recognized in entries from the last 60 days.",
    "Ces valeurs décrivent la reconnaissance des données, pas la suffisance des apports.": "These values describe data recognition, not whether intake is sufficient.",
    "Les aliments reconnus apparaîtront ici au fil de tes entrées.": "Recognized foods will appear here as you add entries.",

    'Vue du journal':'Journal view','Sommaire':'Summary','Détaillée':'Detailed','Consultation':'Consultation','Ma journée':'My Day',
    'Vues du Journal':'Journal views',
    'Choisis les vues à afficher. Garde Sommaire ou Détaillée pour ajouter des repas.':'Choose which views to show. Keep Summary or Detailed to add meals.',
    'Choisis les vues que tu souhaites utiliser.':'Choose which views you want to use.',
    'Sommaire ou Détaillée : au moins une des deux est requise pour ajouter des repas.':'Summary or Detailed: at least one is required to add meals.',
    'Vue simple pour ajouter tes repas et suivre leur progression.':'A simple view to add meals and track your progress.',
    'Vue complète avec les informations et observations de la journée.':'A detailed view of your daily information and observations.',
    'Chronologie de ta journée : repas, ressentis et autres observations.':'Your daily timeline: meals, feelings and other observations.',
    'Option du Sommaire':'Summary option',
    "📚 Saisie guidée FCÉN / Ciqual":"📚 CNF / Ciqual guided entry","⚖️ Affichage des calories":"⚖️ Calorie display","🇨🇦 Afficher la saisie guidée FCÉN":"🇨🇦 Show CNF guided entry","🇫🇷 Afficher la saisie guidée Ciqual":"🇫🇷 Show Ciqual guided entry","Choisis si le lien de saisie guidée apparaît dans le repas. Le FCÉN est proposé en français Canada et en anglais; Ciqual en français France. Les deux bases restent utilisées pour la reconnaissance des aliments.":"Choose whether the guided entry link appears in the meal. CNF is offered in Canadian French and English; Ciqual in French from France. Both databases are still used to recognize foods.","Santé Canada · français Canada et anglais":"Health Canada · Canadian French and English","Anses · français France":"Anses · French from France","Lorsque le lien est affiché, ajoute les aliments avec la saisie guidée plutôt qu’en tapant une description libre.":"When the link is shown, add foods using guided entry rather than typing a free description.","Masque les calories, les cibles et les graphiques dans le Journal, les repas et les activités. Les valeurs enregistrées sont conservées.":"Hides calories, targets and charts in the Journal, meals and activities. Saved values are kept.",
    "Rattrape aussi les journées passées sans données, sur six mois et tout ton historique Énergie. Les valeurs déjà saisies dans le passé sont conservées.":"Also fills missing data for past days, covering six months and your full Énergie history. Values already recorded in past days are preserved.",
    "Mon profil personnel":"My personal profile","Âge, taille, poids et contexte personnel":"Age, height, weight and personal context","Repas et saisie":"Meals and entry","FCÉN, Ciqual, favoris et façon de noter mes repas":"CNF, Ciqual, favorites and meal entry","Calories et objectifs":"Calories and targets","Affichage, estimations et cible calorique":"Display, estimates and calorie target","Suivi quotidien":"Daily tracking","Hydratation, pas, Santé, ressentis et suppléments":"Water, steps, Health, feelings and supplements","Tendances, analyses et suggestions":"Trends, analysis and suggestions","Confidentialité et partage":"Privacy and sharing","Photos, accès professionnel et sauvegarde":"Photos, professional access and backup","Apparence":"Appearance","Langue, thème et présentation du journal":"Language, theme and journal layout","Guide, informations et scénarios de démonstration":"Guide, information and demo scenarios","Thème":"Theme","Choisir une apparence claire ou sombre":"Choose a light or dark appearance",
    "Je rassemble les données de ton journal…":"Gathering your journal data…","Les données du Cerveau n’ont pas pu être préparées. Reviens dans cet onglet pour réessayer.":"Brain data could not be prepared. Return to this tab to try again.",
    "Confidentialité de tes données":"Privacy of your data",
    "Ce qui est conservé":"What is stored",
    "Énergie conserve une copie locale de ton journal sur ton appareil. Lorsque tu es connecté, tes repas, ressentis, sommeil, hydratation, activités, poids et renseignements de profil enregistrés sont synchronisés dans la base de données associée à ton compte. Les photos synchronisées sont conservées dans un espace de stockage distinct.":"Énergie keeps a local copy of your journal on your device. When you are signed in, your recorded meals, feelings, sleep, hydration, activities, weight and profile information are synced to the database associated with your account. Synced photos are kept in separate file storage.",
    "Ce que ton professionnel peut consulter":"What your professional can view",
    "Un professionnel que tu autorises en acceptant son invitation peut consulter ton journal, les renseignements de profil utilisés pour le suivi et les tendances qui en découlent. Il ne peut pas modifier tes entrées du journal, mais peut ajouter des notes de suivi. Les photos de repas et ta photo de profil nécessitent chacune une autorisation distincte. Tu peux retirer son accès sans supprimer ton compte ni ton journal.":"A professional you authorize by accepting their invitation can view your journal, profile information used for follow-up and the resulting trends. They cannot edit your journal entries, but can add follow-up notes. Meal photos and your profile photo each require separate permission. You can revoke their access without deleting your account or journal.",
    "Analyse photo facultative":"Optional photo analysis",
    "Une photo est transmise au service d’analyse par l’IA seulement lorsque tu choisis « Analyser avec l’IA ». Ajouter une photo à ton repas ne déclenche pas cette analyse.":"A photo is sent to the AI analysis service only when you choose “Analyze with AI”. Adding a photo to your meal does not trigger this analysis.",
    "Suppression définitive":"Permanent deletion",
    "Après ta confirmation, la suppression efface ton compte Énergie, les données qui lui sont associées, ses photos et ses liens de suivi. La copie locale sur cet appareil est effacée lorsque le serveur confirme la suppression. Cette action est irréversible : tu ne pourras pas récupérer ton compte ou ton journal dans Énergie. Exporte ton journal avant de continuer si tu souhaites en garder une copie.":"After you confirm, deletion removes your Énergie account, its associated data, photos and professional links. The local copy on this device is cleared when the server confirms deletion. This action is irreversible: you will not be able to recover your account or journal in Énergie. Export your journal first if you want to keep a copy.",
    "Les données d’Apple Santé restent intactes. La suppression ne retire pas les copies déjà exportées ou conservées hors d’Énergie. Des copies peuvent subsister temporairement dans les sauvegardes de l’hébergeur, selon sa durée de rétention; elles ne constituent pas une option de récupération de ton compte.":"Apple Health data remains intact. Deletion does not remove copies already exported or retained outside Énergie. Copies may remain temporarily in the hosting provider’s backups, according to its retention period; these do not provide an account recovery option.",
    "Tes données, tes choix":"Your data, your choices",
    "Ton journal est enregistré sur ton appareil et synchronisé avec ton compte Énergie lorsque tu es connecté.":"Your journal is stored on your device and synced with your Énergie account when you are signed in.",
    "Le partage de ton journal passe par les professionnels que tu autorises. La visibilité de ta photo se règle dans Confidentialité et partage.":"Your journal is shared through the professionals you authorize. You can control photo visibility under Privacy and sharing.",
    "L’analyse des photos par l’IA est facultative : une photo est transmise au service d’analyse seulement lorsque tu la demandes.":"AI photo analysis is optional: a photo is sent to the analysis service only when you request it.",
    "Tu peux exporter ton journal ou demander la suppression de ton compte ci-dessous.":"You can export your journal or request account deletion below.",
    'Masquer toutes les calories' :'Hide all calories','Retirer la photo':'Remove photo','Analyser avec l’IA':'Analyze with AI','Affichage des calories':'Calorie display','Afficher la saisie guidée FCÉN':'Show CNF guided entry','Afficher la saisie guidée Ciqual':'Show Ciqual guided entry','Rendre la saisie guidée obligatoire':'Require guided entry','Saisie guidée FCÉN / Ciqual':'CNF / Ciqual guided entry','Chargement du scénario…':'Loading the scenario…','Le scénario n’a pas pu être ouvert. Ton journal a été conservé.':'The scenario could not be opened. Your journal was preserved.','Une goutte = 500 ml':'One drop = 500 ml','Heure non consignée':'Time not recorded','Supprimer mon compte':'Delete my account','Connecte-toi à Internet pour supprimer ton compte.':'Connect to the Internet to delete your account.','Supprimer définitivement ton compte Énergie, ton journal, tes photos et tes liens de suivi? Cette action est irréversible. Les données d’Apple Santé ne seront pas supprimées.':'Permanently delete your Énergie account, journal, photos and professional links? This cannot be undone. Apple Health data will not be deleted.','Suppression en cours…':'Deleting…','Ton compte Énergie a été supprimé.':'Your Énergie account has been deleted.','Tu peux aussi retirer Énergie dans les réglages de ton compte Apple, sous Connexion avec Apple.':'You can also remove Énergie from your Apple Account settings under Sign in with Apple.','La suppression n’a pas été confirmée. Vérifie ta connexion et réessaie. Si le problème persiste, contacte le soutien Énergie.':'Deletion was not confirmed. Check your connection and try again. If the problem persists, contact Énergie support.','Notes':'Notes','Ressentis avant':'Feelings before','Ressentis après':'Feelings after',
    'Voir les détails':'View details','Voir ou modifier':'View or edit','Coucher':'Bedtime','Réveil':'Wake-up',
    'Non consigné':'Not recorded','Aucune entrée pour cette journée.':'No entries for this day.',
    'Qu’est-ce qui t’a amené à manger?':'What prompted you to eat?',
    'Journal':'Journal','Historique':'History','Observations':'Insights','Observations':'Insights','Profil':'Profile',
    'Déjeuner':'Breakfast','Dîner':'Lunch','Souper':'Dinner','Collation':'Snack','En-cas':'Snack','Boisson':'Drink','Repas':'Meal',
    'Mon repas':'My meal','Ajouter un repas':'Add a meal','Modifier le repas':'Edit meal','Choisir un repas favori':'Choose a favorite meal',
    'Choisir un favori…':'Choose a favorite…','Type de repas':'Meal type','Le type de repas':'Meal type','Heure':'Time','Ce que tu as mangé ou bu':'What you ate or drank',
    'Ce que vous avez mangé ou bu':'What you ate or drank','Énergie avant le repas':'Energy before the meal','Photo facultative':'Optional photo',
    'Retirer la photo':'Remove photo','Notes facultatives':'Optional notes','Enregistrer':'Save',"Copier le déjeuner d'hier":"Copy yesterday’s breakfast",
    'Repos':'Rest','Sommeil':'Sleep','Sommeil de la nuit dernière':'Last night’s sleep','Inscris simplement la durée totale approximative.':'Simply enter the approximate total duration.',
    "Nombre d'heures":'Number of hours','Nombre d’heures':'Number of hours','Enregistrer le sommeil':'Save sleep',
    'Mouvement':'Movement','Ajouter une activité':'Add an activity','Choisis une activité':'Choose an activity','Choisissez une activité':'Choose an activity',
    'Durée en minutes':'Duration in minutes','Intensité':'Intensity','Faible':'Low','Modérée':'Moderate','Élevée':'High','Calories estimées':'Estimated calories','Calories mesurées':'Measured calories','Activités enregistrées':'Saved activities',"Ajouter l'activité":'Add activity',
    'Marche':'Walk','Course':'Run','Course à pied':'Run','Vélo':'Cycling','Musculation':'Strength training','Renforcement musculaire':'Strength training','Yoga':'Yoga','Natation':'Swimming','Autre':'Other',
    'Après le repas':'After the meal','Ressenti':'Feeling','Comment te sens-tu?':'How do you feel?','Comment vous sentez-vous ?':'How do you feel?',
    'Qu’as-tu ressenti?':'What did you notice?','Qu’avez-vous ressenti ?':'What did you notice?','Sélectionne tous les éléments qui s’appliquent.':'Select everything that applies.',
    'Sélectionnez tous les éléments qui s’appliquent.':'Select everything that applies.','Autre chose?':'Anything else?','Autre chose ?':'Anything else?',
    'Enregistrer le ressenti':'Save feeling','Notes facultatives':'Optional notes','Bienvenue':'Welcome','J’ai compris':'I understand',
    'Ne plus afficher ce message automatiquement':'Do not show this message automatically again','Transparence':'Transparency','Pourquoi je vois ceci?':'Why am I seeing this?',
    'Sauvegarde infonuagique':'Cloud backup','Sauvegarde dans le cloud':'Cloud backup','Connexion':'Sign in','Créer un compte':'Create an account',
    'Adresse courriel':'Email address','Adresse e-mail':'Email address','Mot de passe':'Password','Confirmer le mot de passe':'Confirm password',
    'Me connecter':'Sign in','Créer mon compte':'Create my account','Mot de passe oublié':'Forgot password',
    'Journal':'Journal','Historique':'History','Profil et préférences':'Profile and preferences','Protège ton historique':'Protect your history','Protégez votre historique':'Protect your history',
    'La copie locale seule peut disparaître sur iPhone.':'A local-only copy may disappear from your iPhone.','Compte connecté':'Connected account',
    'Synchroniser':'Sync','Se déconnecter':'Sign out','Sauvegarde en ligne':'Online backup','Se connecter':'Sign in',
    'Observations et recommandations':'Insights and recommendations','Tu gardes le contrôle sur ce qui apparaît dans le tableau de bord.':'You control what appears in your dashboard.',
    'Insights personnels':'Personal insights','Observations personnelles':'Personal insights','Tendances calculées à partir de ton historique':'Patterns calculated from your history',
    'Observations nutritionnelles':'Nutrition observations','Estimations prudentes selon les descriptions saisies':'Careful estimates based on your descriptions',
    'Suggestions générales':'General suggestions','Conseils facultatifs et non moralisateurs':'Optional, non-judgmental suggestions','Afficher les sources':'Show sources',
    'Message d’information':'Information notice','Afficher':'Show','Rappels de ressenti':'Feeling reminders','Repas concernés':'Meals included',
    'Délai après le repas':'Delay after meal','Autoriser les notifications':'Allow notifications','Objectif d’eau':'Water goal',"Objectif d'eau":'Water goal',
    'Nombre de gouttes affichées':'Number of drops displayed','Mes favoris':'My favorites','Sauvegarde supplémentaire':'Additional backup',
    'Exporter JSON':'Export JSON','Exporter en JSON':'Export JSON','Importer JSON':'Import JSON','Importer un JSON':'Import JSON',
    'Aujourd’hui':'Today','Hier':'Yesterday','Jour précédent':'Previous day','Jour suivant':'Next day','Journal':'Journal','repas principaux':'main meals',
    'Commence par ton prochain repas':'Start with your next meal','À noter':'To add','À renseigner':'To add','À ajouter':'To add','Plusieurs possibles':'Multiple allowed',
    'Sommeil':'Sleep','Activité':'Activity','Hydratation':'Hydration','Énergie avant':'Energy before','Repas enregistrés':'Saved meals','Aucun repas pour cette journée.':'No meals saved for this day.',
    'Non connecté':'Not signed in','Hors ligne':'Offline','Erreur synchro':'Sync error','Sauvegardé ☁️':'Saved ☁️','à synchroniser':'to sync',
    'Mal de tête':'Headache','Mal de ventre':'Stomach ache','Mal au ventre':'Stomach ache','Ballonnements':'Bloating','Nausées':'Nausea','Fatigue':'Fatigue',
    'Étourdissements':'Dizziness','Vertiges':'Dizziness','Reflux':'Reflux','Gaz':'Gas','Plein d’énergie':'Full of energy','Bonne humeur':'Good mood',
    'Bonne concentration':'Good focus','Digestion facile':'Easy digestion','Je me sens bien':'I feel good',
    'Langue':'Language','Langue de l’application':'App language','Français (Canada)':'French (Canada)','Français (France)':'French (France)','English':'English'
  };
  Object.assign(frFR,{
    'Ressentis positifs':'Ressentis positifs','Digestion':'Digestion','Énergie et état général':'Énergie et état général',
    'Tête et sens':'Tête et sens','Réactions cutanées et respiratoires':'Réactions cutanées et respiratoires',
    'Humeur et envies':'Humeur et envies','Autres signes physiques':'Autres signes physiques',
    'Énergie stable':'Énergie stable','Plus énergique':'Plus énergique','Rassasié':'Rassasié',
    'Digestion confortable':'Digestion confortable','Léger après le repas':'Léger après le repas','Calme ou détendu':'Calme ou détendu',
    'Douleur abdominale':'Douleur abdominale','Crampes abdominales':'Crampes abdominales',
    'Reflux ou brûlures d’estomac':'Reflux ou brûlures d’estomac','Vomissements':'Vomissements','Diarrhée':'Diarrhée',
    'Constipation':'Constipation','Selles urgentes':'Selles urgentes','Sensation de lourdeur':'Sensation de lourdeur',
    'Digestion lente':'Digestion lente','Faim rapidement après le repas':'Faim rapidement après le repas',
    'Perte d’appétit':'Perte d’appétit','Somnolence':'Somnolence','Baisse d’énergie':'Baisse d’énergie',
    'Faiblesse':'Faiblesse','Tremblements':'Tremblements','Brouillard mental':'Brouillard mental',
    'Difficulté à se concentrer':'Difficulté à se concentrer','Migraine':'Migraine',
    'Sensibilité à la lumière':'Sensibilité à la lumière','Sensibilité au bruit':'Sensibilité au bruit',
    'Sensibilité aux odeurs':'Sensibilité aux odeurs','Vision trouble':'Vision trouble',
    'Démangeaisons':'Démangeaisons','Rougeurs':'Rougeurs','Urticaire':'Urticaire','Gonflement':'Gonflement',
    'Nez congestionné':'Nez bouché','Éternuements':'Éternuements','Gorge irritée':'Gorge irritée',
    'Irritabilité':'Irritabilité','Stress':'Stress','Anxiété':'Anxiété','Humeur basse':'Humeur maussade',
    'Envie intense de sucre':'Forte envie de sucre','Fringale':'Fringale','Palpitations':'Palpitations',
    'Bouffées de chaleur':'Bouffées de chaleur','Frissons':'Frissons','Soif inhabituelle':'Soif inhabituelle',
    'Envie fréquente d’uriner':'Envie fréquente d’uriner','Douleur musculaire':'Douleur musculaire'
  });
  Object.assign(en,{
    'Ressentis positifs':'Positive feelings','Digestion':'Digestion','Énergie et état général':'Energy and general wellbeing',
    'Tête et sens':'Head and senses','Réactions cutanées et respiratoires':'Skin and respiratory reactions',
    'Humeur et envies':'Mood and cravings','Autres signes physiques':'Other physical signs',
    'Énergie stable':'Steady energy','Plus énergique':'More energetic','Rassasié':'Satisfied',
    'Digestion confortable':'Comfortable digestion','Léger après le repas':'Light after the meal',
    'Calme ou détendu':'Calm or relaxed','Douleur abdominale':'Abdominal pain','Crampes abdominales':'Abdominal cramps',
    'Reflux ou brûlures d’estomac':'Reflux or heartburn','Vomissements':'Vomiting','Diarrhée':'Diarrhea',
    'Constipation':'Constipation','Selles urgentes':'Urgent bowel movement','Sensation de lourdeur':'Feeling of heaviness',
    'Digestion lente':'Slow digestion','Faim rapidement après le repas':'Hungry soon after the meal',
    'Perte d’appétit':'Loss of appetite','Somnolence':'Sleepiness','Baisse d’énergie':'Energy drop',
    'Faiblesse':'Weakness','Tremblements':'Shakiness','Brouillard mental':'Brain fog',
    'Difficulté à se concentrer':'Difficulty concentrating','Migraine':'Migraine',
    'Sensibilité à la lumière':'Light sensitivity','Sensibilité au bruit':'Sound sensitivity',
    'Sensibilité aux odeurs':'Smell sensitivity','Vision trouble':'Blurred vision',
    'Démangeaisons':'Itching','Rougeurs':'Redness','Urticaire':'Hives','Gonflement':'Swelling',
    'Nez congestionné':'Nasal congestion','Éternuements':'Sneezing','Gorge irritée':'Throat irritation',
    'Irritabilité':'Irritability','Stress':'Stress','Anxiété':'Anxiety','Humeur basse':'Low mood',
    'Envie intense de sucre':'Strong sugar craving','Fringale':'Craving','Palpitations':'Palpitations',
    'Bouffées de chaleur':'Hot flashes','Frissons':'Chills','Soif inhabituelle':'Unusual thirst',
    'Envie fréquente d’uriner':'Frequent urination','Douleur musculaire':'Muscle pain'
  });


  Object.assign(frFR, {
    'Changer le thème':'Changer le thème','Fermer':'Fermer','Aperçu':'Aperçu','Repos':'Repos','Mouvement':'Mouvement',
    'Type d’activité':"Type d’activité",'Ressenti général':'Ressenti général','Sécurité':'Sécurité','Choisir un mot de passe':'Choisir un mot de passe',
    'Presque terminé':'Presque terminé','Enregistrer le mot de passe':'Enregistrer le mot de passe',
    'Connexion directe dans l’app iPhone':"Connexion directe dans l’application iPhone",'Au moins 8 caractères':'Au moins 8 caractères','Répète le mot de passe':'Répétez le mot de passe',
    'Mot de passe oublié ou compte créé avec un lien magique?':'Mot de passe oublié ou compte créé avec un lien magique ?',
    'Cette application sert à suivre tes repas, ton niveau d’énergie avant de manger et certaines habitudes afin de t’aider à observer des tendances personnelles.':
      'Cette application sert à suivre vos repas, votre niveau d’énergie avant de manger et certaines habitudes afin de vous aider à observer des tendances personnelles.',
    'Un outil d’observation, pas un avis médical':'Un outil d’observation, pas un avis médical',
    'Les observations et suggestions sont informatives. Elles ne posent aucun diagnostic, ne prouvent pas un lien de cause à effet et ne remplacent pas les conseils d’un médecin, d’un nutritionniste ou d’un autre professionnel de la santé.':
      'Les observations et suggestions sont informatives. Elles ne posent aucun diagnostic, ne prouvent pas un lien de cause à effet et ne remplacent pas les conseils d’un médecin, d’un nutritionniste ou d’un autre professionnel de santé.',
    'Les estimations nutritionnelles peuvent être incomplètes, surtout lorsque l’application ne connaît pas les portions ni les valeurs nutritives exactes.':
      'Les estimations nutritionnelles peuvent être incomplètes, notamment lorsque l’application ne connaît pas les portions ni les valeurs nutritionnelles exactes.',
    'Ce mot de passe permettra la connexion directe dans l’app installée.':'Ce mot de passe permettra la connexion directe dans l’application installée.',
    'Ex. bagel, œufs et café':'Ex. : tartines, œufs et café','Contexte, digestion, humeur…':'Contexte, digestion, humeur…','Ex. 45':'Ex. : 45',
    'Commence par ton prochain repas':'Commencez par votre prochain repas','Cette carte repose uniquement sur tes données personnelles.':'Cette carte repose uniquement sur vos données personnelles.',
    'Aucun ressenti en attente':'Aucun ressenti en attente','Tu peux le modifier depuis le repas.':'Vous pouvez le modifier depuis le repas.',
    'Les rappels apparaîtront après tes repas principaux.':'Les rappels apparaîtront après vos repas principaux.',
    'Ajouter un ressenti':'Ajouter un ressenti','Modifier le ressenti':'Modifier le ressenti','Supprimer':'Supprimer','Ajouter aux favoris':'Ajouter aux favoris',
    'Aucune activité enregistrée pour cette journée.':'Aucune activité enregistrée pour cette journée.',
    'Ajoute un repas existant à tes favoris avec l’étoile.':'Ajoutez un repas existant à vos favoris grâce à l’étoile.','Aucun résultat.':'Aucun résultat.',
    'favoris':'favoris','verres notés':'verres enregistrés','jours suivis':'jours suivis','sommeil moyen':'sommeil moyen'
  });
  Object.assign(en, {
    'Changer le thème':'Change theme','Fermer':'Close','Aperçu':'Preview','Repos':'Rest','Mouvement':'Movement',
    'Type d’activité':'Activity type','Ressenti général':'Overall feeling','Sécurité':'Security','Choisir un mot de passe':'Choose a password',
    'Presque terminé':'Almost done','Enregistrer le mot de passe':'Save password','Connexion directe dans l’app iPhone':'Sign in directly in the iPhone app',
    'Au moins 8 caractères':'At least 8 characters','Répète le mot de passe':'Repeat the password',
    'Mot de passe oublié ou compte créé avec un lien magique?':'Forgot your password or created your account with a magic link?',
    'Cette application sert à suivre tes repas, ton niveau d’énergie avant de manger et certaines habitudes afin de t’aider à observer des tendances personnelles.':
      'This app helps you track meals, your energy before eating, and selected habits so you can notice personal patterns over time.',
    'Un outil d’observation, pas un avis médical':'A tracking tool, not medical advice',
    'Les observations et suggestions sont informatives. Elles ne posent aucun diagnostic, ne prouvent pas un lien de cause à effet et ne remplacent pas les conseils d’un médecin, d’un nutritionniste ou d’un autre professionnel de la santé.':
      'Insights and suggestions are for informational purposes only. They do not provide a diagnosis, prove cause and effect, or replace advice from a doctor, dietitian, or other healthcare professional.',
    'Les estimations nutritionnelles peuvent être incomplètes, surtout lorsque l’application ne connaît pas les portions ni les valeurs nutritives exactes.':
      'Nutrition estimates may be incomplete, especially when serving sizes and exact nutrition facts are unknown.',
    'Ce mot de passe permettra la connexion directe dans l’app installée.':'This password will let you sign in directly from the installed app.',
    'Ex. bagel, œufs et café':'E.g. bagel, eggs, and coffee','Contexte, digestion, humeur…':'Context, digestion, mood…','Ex. 45':'E.g. 45',
    'Commence par ton prochain repas':'Start with your next meal','Cette carte repose uniquement sur tes données personnelles.':'This card is based only on your personal data.',
    'Aucun ressenti en attente':'No pending check-ins','Tu peux le modifier depuis le repas.':'You can edit it from the meal.',
    'Les rappels apparaîtront après tes repas principaux.':'Reminders will appear after your main meals.',
    'Ajouter un ressenti':'Add a check-in','Modifier le ressenti':'Edit check-in','Supprimer':'Delete','Ajouter aux favoris':'Add to favorites',
    'Aucune activité enregistrée pour cette journée.':'No activity saved for this day.',
    'Ajoute un repas existant à tes favoris avec l’étoile.':'Use the star on a saved meal to add it to your favorites.','Aucun résultat.':'No results.',
    'favoris':'favorites','verres notés':'glasses logged','jours suivis':'days tracked','sommeil moyen':'average sleep',
    'Très faible':'Very low','Faible':'Low','Moyenne':'Moderate','Élevée':'High','Très élevée':'Very high','Préliminaire':'Preliminary',
    'Soirée':'Evening','Beau temps ce matin':'Clear morning','Beau temps cet après-midi':'Clear afternoon','Pluie aujourd’hui':'Rain today','Neige aujourd’hui':'Snow today',
    'Code météo absent':'Weather code unavailable','Géolocalisation indisponible':'Location unavailable',
    'Notifications autorisées.':'Notifications allowed.','Les notifications ne sont pas autorisées dans ce navigateur.':'Notifications are not allowed in this browser.',
    'Choisis un type d’activité.':'Choose an activity type.','Indique une durée en minutes.':'Enter a duration in minutes.',
    'Aucun déjeuner trouvé hier.':'No breakfast was found yesterday.','Aucun symptôme ou état sélectionné. Enregistrer seulement la note globale?':'No symptom or positive state selected. Save only the overall rating?',
    'Ce repas est déjà dans tes favoris.':'This meal is already in your favorites.','Nom du repas favori :':'Favorite meal name:',
    'Repas ajouté aux favoris ⭐':'Meal added to favorites ⭐','Supprimer ce repas?':'Delete this meal?',
    'Après l’inscription, confirme le courriel de Supabase.':'After signing up, confirm the email sent by Supabase.',
    'La connexion se fait directement dans l’application.':'You sign in directly in the app.','Connexion…':'Signing in…','Création du compte…':'Creating account…',
    'Le mot de passe doit contenir au moins 8 caractères.':'The password must contain at least 8 characters.','Les deux mots de passe ne sont pas identiques.':'The passwords do not match.',
    'Compte créé. Confirme le courriel, puis connecte-toi.':'Account created. Confirm your email, then sign in.','Entre d’abord ton adresse courriel.':'Enter your email address first.',
    'Courriel de récupération envoyé.':'Recovery email sent.','Les mots de passe ne sont pas identiques.':'The passwords do not match.','Minimum 8 caractères.':'Minimum 8 characters.',
    'Mot de passe enregistré.':'Password saved.','Importer aussi cette copie dans Supabase?':'Import this copy into Supabase too?','Ce fichier JSON ne peut pas être importé.':'This JSON file cannot be imported.',
    'Courriel ou mot de passe incorrect.':'Incorrect email or password.','Confirme d’abord ton adresse courriel.':'Confirm your email address first.',
    'Ce courriel possède déjà un compte.':'An account already exists for this email.','Trop de tentatives rapprochées. Attends un peu puis réessaie.':'Too many attempts in a short time. Wait a moment and try again.',
    'Une erreur est survenue.':'An error occurred.','Les observations sont désactivées dans les paramètres.':'Insights are disabled in settings.',
    'Continue d’enregistrer tes repas pour obtenir des observations.':'Keep logging meals to unlock insights.',
    'Ce résumé repose uniquement sur les données que tu as enregistrées.':'This summary is based only on the data you recorded.',
    'Cette journée contribue progressivement à mieux décrire tes habitudes.':'This day gradually adds context to your habits.',
    'Journée associée à plus d’énergie':'Day associated with higher energy','Énergie observée avant certains repas':'Energy observed before certain meals',
    'Ce que j’apprends sur toi':'What I’m learning about you','Tu prends un déjeuner presque tous les jours.':'You eat breakfast almost every day.','Tu choisis souvent un fruit comme collation.':'You often choose fruit as a snack.','Les légumes sont présents dans la majorité de tes soupers.':'Vegetables are present in most of your dinners.','Une source de protéines apparaît dans la plupart de tes repas principaux.':'A protein source appears in most of your main meals.','Ton hydratation est très constante les jours où tu la documentes.':'Your hydration is very consistent on the days you track it.','Ton journal devient assez complet pour faire ressortir progressivement des habitudes plus utiles.':'Your journal is becoming complete enough to gradually reveal more useful habits.','Aliments possiblement plus salés':'Foods that may be higher in sodium','Aliments possiblement plus sucrés':'Foods that may be higher in sugar',
    'Gras saturés à surveiller dans les choix fréquents':'Saturated fat in frequently logged foods','Certains aliments notés fréquemment peuvent contenir davantage de gras saturés. Il ne s’agit pas d’un jugement sur un repas; la variété au fil du temps est ce qui compte.':'Some frequently logged foods may contain more saturated fat. This is not a judgment about any meal; variety over time is what matters.','Peu de végétaux repérés dans les descriptions':'Few plant foods detected in descriptions',
    'Organisation mondiale de la Santé — Alimentation saine':'World Health Organization — Healthy diet','Santé Canada — Guide alimentaire canadien':"Health Canada — Canada's Food Guide",
    'Santé Canada — Limiter les aliments hautement transformés':'Health Canada — Limit highly processed foods','Santé Canada — Symbole nutritionnel sur le devant de l’emballage':'Health Canada — Front-of-package nutrition symbol'
  });

  Object.assign(frFR, {
    'Smart Timeline':'Chronologie intelligente','Ton historique, organisé naturellement':'Votre historique, organisé naturellement',
    'Les repas sont regroupés par journée, semaine et mois pour rester faciles à consulter avec le temps.':'Les repas sont regroupés par jour, semaine et mois pour rester faciles à consulter au fil du temps.',
    'Ton parcours':'Votre parcours','Résumé de la journée':'Résumé de la journée','Période':'Période','PÉRIODE':'PÉRIODE','Tout':'Tout','7 jours':'7 jours','Ce mois':'Ce mois','Cette année':'Cette année',
    'Type de repas':'Type de repas','⭐ Favoris':'⭐ Favoris','Énergie faible':'Énergie faible','Énergie élevée':'Énergie élevée','Chronologie':'Chronologie',
    'Rechercher un aliment, une note ou une date…':'Rechercher un aliment, une note ou une date…',
    'Tableau de bord & observations':'Tableau de bord et observations','Observe tes habitudes sans jugement':'Observez vos habitudes',
    'Les cartes décrivent des tendances possibles. Elles ne posent aucun diagnostic et ne prouvent jamais qu’un aliment cause un effet.':'Les cartes décrivent des tendances possibles. Elles ne posent aucun diagnostic et ne prouvent jamais qu’un aliment provoque un effet.',
    'Repas — 7 jours':'Repas — 7 jours','Repas au total':'Repas au total','Heure moyenne':'Heure moyenne','Énergie avant — jours récents':'Énergie avant — jours récents',
    'Pas encore assez de données.':'Pas encore assez de données.','énergie faible':'énergie faible','énergie élevée':'énergie élevée','Repas les plus fréquents':'Repas les plus fréquents',
    'Ajoute quelques repas pour voir le classement.':'Ajoutez quelques repas pour voir le classement.','🧠 Observations':'🧠 Observations',
    'Mode aperçu activé':'Mode aperçu activé','Tes vraies données':'Vos données réelles','Des données exemples montrent la présentation. Elles ne sont jamais sauvegardées.':'Des données d’exemple illustrent la présentation. Elles ne sont jamais enregistrées.',
    'Le tableau de bord utilise seulement tes repas enregistrés.':'Le tableau de bord utilise uniquement vos repas enregistrés.','Voir mes données':'Voir mes données','Voir l’aperçu':'Voir l’aperçu',
    'Les valeurs du mode aperçu sont fictives et servent uniquement à prévisualiser la présentation.':'Les valeurs du mode aperçu sont fictives et servent uniquement à prévisualiser la présentation.',
    'repas':'repas','journées':'jours','mois':'mois','jour de suivi':'jour de suivi','jours de suivi':'jours de suivi','Depuis le':'Depuis le',
    'fatigue moyenne':'fatigue moyenne','Sources générales':'Sources générales','Observation nutritionnelle estimée':'Observation nutritionnelle estimée',
    'Ambiance du jour':'Ambiance du jour','Beau temps ce matin':'Beau temps ce matin','Pluie aujourd’hui':'Pluie aujourd’hui','Neige aujourd’hui':'Neige aujourd’hui'
  });
  Object.assign(en, {
    'Smart Timeline':'Smart Timeline','Ton historique, organisé naturellement':'Your history, naturally organized',
    'Les repas sont regroupés par journée, semaine et mois pour rester faciles à consulter avec le temps.':'Meals are grouped by day, week, and month so they stay easy to browse over time.',
    'Ton parcours':'Your journey','Résumé de la journée':'Daily summary','Période':'Period','PÉRIODE':'PERIOD','Tout':'All','7 jours':'7 days','Ce mois':'This month','Cette année':'This year',
    'Type de repas':'Meal type','Le type de repas':'Meal type','⭐ Favoris':'⭐ Favorites','Énergie faible':'Low energy','Énergie élevée':'High energy','Chronologie':'Timeline',
    'Rechercher un aliment, une note ou une date…':'Search food, notes, or a date…',
    'Tableau de bord & observations':'Dashboard & insights','Observe tes habitudes sans jugement':'Notice your habits',
    'Les cartes décrivent des tendances possibles. Elles ne posent aucun diagnostic et ne prouvent jamais qu’un aliment cause un effet.':'These cards describe possible patterns. They do not diagnose anything or prove that a food causes an effect.',
    'Repas — 7 jours':'Meals — 7 days','Repas au total':'Total meals','Heure moyenne':'Average time','Énergie avant — jours récents':'Energy before meals — recent days',
    'Pas encore assez de données.':'Not enough data yet.','énergie faible':'low energy','énergie élevée':'high energy','Repas les plus fréquents':'Most frequent meals',
    'Ajoute quelques repas pour voir le classement.':'Log a few meals to see the ranking.','🧠 Observations':'🧠 Insights',
    'Mode aperçu activé':'Preview mode on','Tes vraies données':'Your actual data','Des données exemples montrent la présentation. Elles ne sont jamais sauvegardées.':'Sample data shows how the dashboard will look. It is never saved.',
    'Le tableau de bord utilise seulement tes repas enregistrés.':'The dashboard uses only your saved meals.','Voir mes données':'View my data','Voir l’aperçu':'View preview',
    'Les valeurs du mode aperçu sont fictives et servent uniquement à prévisualiser la présentation.':'Preview values are fictional and are shown only to demonstrate the presentation.',
    'repas':'meals','journées':'days','mois':'months','jour de suivi':'day tracked','jours de suivi':'days tracked','Depuis le':'Since',
    'fatigue moyenne':'average fatigue','Sources générales':'General sources','Observation nutritionnelle estimée':'Estimated nutrition observation',
    'Ambiance du jour':'Today’s atmosphere','Beau temps ce matin':'Clear this morning','Pluie aujourd’hui':'Rain today','Neige aujourd’hui':'Snow today',
    'Aucun repas pour cette journée.':'No meals saved for this day.','Tableau de bord':'Dashboard','Observations':'Insights','carte':'card','cartes':'cards'
  });


  // V2.4.3 — nettoyage UX du Journal et derniers correctifs de traduction ciblés.
  Object.assign(en, {
    'Local':'Local','Changer le thème':'Change theme','Navigation principale':'Main navigation','Fermer':'Close','Aperçu':'Preview',
    'Un outil d’observation, pas un avis médical':'A tracking tool, not medical advice',
    'Cette application sert à suivre tes repas, ton niveau d’énergie avant de manger et certaines habitudes afin de t’aider à observer des tendances personnelles.':'This app helps you track meals, your energy before eating, and selected habits so you can notice personal patterns.',
    'Les observations et suggestions sont informatives. Elles ne posent aucun diagnostic, ne prouvent pas un lien de cause à effet et ne remplacent pas les conseils d’un médecin, d’un nutritionniste ou d’un autre professionnel de la santé.':'Insights and suggestions are informational. They do not provide a diagnosis, prove cause and effect, or replace advice from a physician, dietitian, or other health professional.',
    'Connexion directe dans l’app iPhone':'Sign in directly in the iPhone app','Mot de passe oublié ou compte créé avec un lien magique?':'Forgot your password or created your account with a magic link?',
    'Sécurité':'Security','Choisir un mot de passe':'Choose a password','Presque terminé':'Almost done','Nouveau mot de passe':'New password',
    'Revoir les limites et l’utilisation prévue de l’application':'Review the app’s limits and intended use',
    'Choisis si et quand l’application te rappelle de noter ton ressenti après un repas.':'Choose whether and when the app reminds you to record how you feel after a meal.',
    'Désactive ceci pour ne recevoir aucun rappel':'Turn this off to receive no reminders',
    'Sur le Web, les rappels système dépendent des permissions du navigateur et peuvent nécessiter que l’app soit ouverte. Les ressentis dus restent toujours visibles dans le Journal.':'On the web, system reminders depend on browser permissions and may require the app to be open. Due check-ins always remain visible in the Journal.',
    'Connecte-toi afin que les repas et favoris soient enregistrés dans Supabase.':'Sign in so your meals and favorites are saved in Supabase.',
    'La synchronisation Supabase est active.':'Supabase sync is active.','Compte connecté':'Connected account',
    'Ajoute « Pourquoi je vois ceci? » aux cartes':'Add “Why am I seeing this?” to cards',
    'Observations nutritionnelles':'Nutrition insights','Tendances calculées à partir de ton historique':'Patterns calculated from your history',
    'Estimations prudentes selon les descriptions saisies':'Careful estimates based on entered descriptions',
    'Conseils facultatifs et non moralisateurs':'Optional, non-judgmental suggestions',
    'Choisir une activité':'Choose an activity','Ajouter l\'activité':'Add activity','Ressenti général':'Overall feeling',
    'Répondre':'Respond','Utiliser':'Use','Limites importantes':'Important limitations',
    'Cette observation est automatisée et informative. Elle ne constitue ni un diagnostic, ni une preuve de causalité, ni un remplacement d’un avis professionnel.':'This automated insight is informational. It is not a diagnosis, proof of causation, or a substitute for professional advice.',
    'Cette observation utilise les données disponibles dans l’application.':'This insight uses the data available in the app.',
    'Tu es hors ligne. Les changements seront synchronisés plus tard.':'You are offline. Changes will sync later.',
    'Très faible':'Very low','Faible':'Low','Moyenne':'Moderate','Bonne':'Good','Excellente':'Excellent',
    '1 heure':'1 hour','2 heures':'2 hours','3 heures':'3 hours','Tous':'All',
    'Utilisé':'Used','fois':'times','Confiance':'Confidence','élevée':'high','moyenne':'moderate','faible':'low',
    'Repas principaux':'Main meals','repas principal':'main meal','repas principaux':'main meals',
    'journée':'day','jour':'day','jours':'days','mois':'months','Depuis':'Since',
    'Aucun ressenti en attente':'No pending check-ins','Dernier ressenti':'Latest feeling',
    '😊 Ressenti':'😊 Feeling','⭐ Mes favoris':'⭐ My favorites','Observation personnelle':'Personal insight','Observations':'Insight','Observations':'Insights','Pourquoi je vois ceci?':'Why am I seeing this?',
    'Sources générales':'General sources','Afficher les sources':'Show sources',
    'Objectif d\'eau':'Water goal','Nombre de gouttes affichées':'Number of drops displayed',
    'Sauvegarde supplémentaire':'Additional backup','copie(s) locale(s) de sécurité.':'local backup copies.',
    'Énergie V':'Energy V','Enregistrer le mot de passe':'Save password',
    'Repas concernés':'Meals included','Délai après le repas':'Delay after meal',
    'Mode aperçu activé':'Preview mode enabled','Tes vraies données':'Your real data',
    'Des données exemples montrent la présentation. Elles ne sont jamais sauvegardées.':'Sample data demonstrates the experience. It is never saved.',
    'Les observations utilisent seulement tes repas enregistrés.':'The dashboard uses only your logged meals.',
    'Repas au total':'Total meals','Résumé de la journée':'Daily summary','Chronologie':'Timeline','Période':'Period','PÉRIODE':'PERIOD',
    'Ton parcours':'Your journey','Observe tes habitudes sans jugement':'Notice your habits',
    'Observations':'Dashboard & insights','Smart Timeline':'Smart Timeline',
    'Ton historique, organisé naturellement':'Your history, naturally organized',
    'Repas — 7 jours':'Meals — 7 days','Heure moyenne':'Average time','Énergie avant — jours récents':'Energy before meals — recent days',
    'Repas les plus fréquents':'Most frequent meals','Pas encore assez de données.':'Not enough data yet.',
    'Journal':'Journal','Historique':'History','Tableau':'Insights','Profil':'Profile'
  });

  Object.assign(frFR, {
    'Changer le thème':'Changer de thème','Navigation principale':'Navigation principale','Fermer':'Fermer',
    'Cette application sert à suivre tes repas, ton niveau d’énergie avant de manger et certaines habitudes afin de t’aider à observer des tendances personnelles.':'Cette application permet de suivre vos repas, votre niveau d’énergie avant de manger et certaines habitudes afin de vous aider à observer des tendances personnelles.',
    'Un outil d’observation, pas un avis médical':'Un outil d’observation, pas un avis médical',
    'Les observations et suggestions sont informatives. Elles ne posent aucun diagnostic, ne prouvent pas un lien de cause à effet et ne remplacent pas les conseils d’un médecin, d’un nutritionniste ou d’un autre professionnel de la santé.':'Les observations et suggestions sont informatives. Elles ne posent aucun diagnostic, ne prouvent pas de lien de cause à effet et ne remplacent pas les conseils d’un médecin, d’un diététicien ou d’un autre professionnel de santé.',
    'Connexion directe dans l’app iPhone':'Connexion directe dans l’application iPhone',
    'Mot de passe oublié ou compte créé avec un lien magique?':'Mot de passe oublié ou compte créé avec un lien magique ?',
    'Choisis si et quand l’application te rappelle de noter ton ressenti après un repas.':'Choisissez si et quand l’application vous rappelle de noter votre ressenti après un repas.',
    'Désactive ceci pour ne recevoir aucun rappel':'Désactivez cette option pour ne recevoir aucun rappel',
    'Connecte-toi afin que les repas et favoris soient enregistrés dans Supabase.':'Connectez-vous afin que vos repas et favoris soient enregistrés dans Supabase.',
    'Tu es hors ligne. Les changements seront synchronisés plus tard.':'Vous êtes hors ligne. Les modifications seront synchronisées ultérieurement.',
    'Répondre':'Répondre','Utiliser':'Utiliser','Limites importantes':'Limites importantes',
    '😊 Ressenti':'😊 Ressenti','⭐ Mes favoris':'⭐ Mes favoris','Observation personnelle':'Observation personnelle','Très faible':'Très faible','Faible':'Faible','Moyenne':'Moyenne','Bonne':'Bonne','Excellente':'Excellente'
  });



  // V3.7.0 — Sprint 2C : interface du moteur d’observations alimentaires.
  Object.assign(en, {
    'Observations alimentaires':'Food insights','Ce que tes repas semblent révéler':'What your meals may be revealing',
    'Nouvelle tendance détectée':'New trend detected','Tendance forte':'Strong trend','Tendance modérée':'Moderate trend','Tendance légère':'Slight trend',
    'Avec':'With','Sans':'Without','journées analysées':'days analyzed','journée analysée':'day analyzed',
    'Ton journal apprend encore':'Your journal is still learning',
    'Continue à remplir ton journal. Après quelques semaines, Énergie commencera à repérer des tendances personnelles entre tes repas et ton niveau d’énergie.':'Keep filling in your journal. After a few weeks, Énergie will begin noticing personal patterns between your meals and energy level.',
    'actuellement analysable':'currently analyzable','actuellement analysables':'currently analyzable',
    'journée analysable':'analyzable day','journées analysables':'analyzable days','documentée':'documented','documentées':'documented',
    'Ces observations comparent uniquement les journées de ton propre historique. Elles décrivent des associations possibles, ne prouvent aucune cause et ne constituent jamais un diagnostic.':'These insights compare only days from your own history. They describe possible associations, do not prove a cause, and never constitute a diagnosis.',
    'Pourquoi cette tendance apparaît-elle?':'Why does this trend appear?','À interpréter avec prudence':'Interpret with care',
    'Une association ne signifie pas que cet aliment ou cette catégorie est la cause du niveau d’énergie observé. Le sommeil, l’hydratation, les portions, le moment des repas et d’autres facteurs peuvent varier.':'An association does not mean that this food or category caused the observed energy level. Sleep, hydration, portions, meal timing, and other factors may vary.',
    'Comment cette observation est calculée':'How this insight is calculated',
    'Énergie classe les descriptions de repas par catégories, compare les journées avec et sans la catégorie, puis conserve seulement les écarts suffisamment nets avec assez de journées comparables.':'Énergie classifies meal descriptions into categories, compares days with and without the category, and keeps only sufficiently clear differences supported by enough comparable days.',
    'Le moteur préfère ne rien afficher lorsque les données sont insuffisantes ou que la différence est trop faible.':'The engine prefers to show nothing when there is not enough data or the difference is too small.',
    'Autres observations':'Other insights','Continue d’enregistrer tes repas pour obtenir d’autres observations personnelles.':'Keep logging meals to unlock other personal insights.'
  });
  Object.assign(frFR, {
    'Observations alimentaires':'Observations alimentaires','Ce que tes repas semblent révéler':'Ce que vos repas semblent révéler',
    'Nouvelle tendance détectée':'Nouvelle tendance détectée','Tendance forte':'Tendance forte','Tendance modérée':'Tendance modérée','Tendance légère':'Tendance légère',
    'Ton journal apprend encore':'Votre journal apprend encore',
    'Continue à remplir ton journal. Après quelques semaines, Énergie commencera à repérer des tendances personnelles entre tes repas et ton niveau d’énergie.':'Continuez à remplir votre journal. Après quelques semaines, Énergie commencera à repérer des tendances personnelles entre vos repas et votre niveau d’énergie.',
    'Ces observations comparent uniquement les journées de ton propre historique. Elles décrivent des associations possibles, ne prouvent aucune cause et ne constituent jamais un diagnostic.':'Ces observations comparent uniquement les journées de votre propre historique. Elles décrivent des associations possibles, ne prouvent aucune cause et ne constituent jamais un diagnostic.',
    'Pourquoi cette tendance apparaît-elle?':'Pourquoi cette tendance apparaît-elle ?',
    'Une association ne signifie pas que cet aliment ou cette catégorie est la cause du niveau d’énergie observé. Le sommeil, l’hydratation, les portions, le moment des repas et d’autres facteurs peuvent varier.':'Une association ne signifie pas que cet aliment ou cette catégorie est à l’origine du niveau d’énergie observé. Le sommeil, l’hydratation, les portions, l’heure des repas et d’autres facteurs peuvent varier.',
    'Énergie classe les descriptions de repas par catégories, compare les journées avec et sans la catégorie, puis conserve seulement les écarts suffisamment nets avec assez de journées comparables.':'Énergie classe les descriptions de repas par catégories, compare les journées avec et sans la catégorie, puis conserve uniquement les écarts suffisamment nets reposant sur assez de journées comparables.',
    'Continue d’enregistrer tes repas pour obtenir d’autres observations personnelles.':'Continuez à enregistrer vos repas pour obtenir d’autres observations personnelles.'
  });

  // V3.7.1 — Le cerveau d’Énergie.
  Object.assign(en, {
    'Le cerveau d’Énergie':'Énergie’s brain','Je fais connaissance avec toi':'I’m getting to know you','Le cerveau d’Énergie apprend encore':'Énergie’s brain is still learning',
    'Premières connexions détectées':'First connections detected','Mes observations gagnent en confiance':'My insights are gaining confidence','Ton journal est riche en données':'Your journal is rich in data',
    'Les premières tendances se préparent':'Your first trends are taking shape','Continue simplement à remplir ton journal. Le cerveau d’Énergie compare déjà tes journées, mais préfère attendre avant de montrer une observation trop fragile.':'Keep filling in your journal. Énergie’s brain is already comparing your days, but prefers to wait rather than show an insight that is too fragile.',
    'Analyse avancée':'Advanced analysis','La croissance continue avec chaque nouvelle journée.':'Growth continues with every new day.','avant les premières tendances':'until the first trends','pour renforcer les observations':'to strengthen insights','vers un journal riche':'toward a rich journal'
  });
  Object.assign(frFR, {
    'Je fais connaissance avec toi':'Je fais connaissance avec vous','Le cerveau d’Énergie apprend encore':'Le cerveau d’Énergie apprend encore','Premières connexions détectées':'Premières connexions détectées','Mes observations gagnent en confiance':'Mes observations gagnent en fiabilité','Ton journal est riche en données':'Votre journal est riche en données',
    'Les premières tendances se préparent':'Les premières tendances se préparent','Continue simplement à remplir ton journal. Le cerveau d’Énergie compare déjà tes journées, mais préfère attendre avant de montrer une observation trop fragile.':'Continuez simplement à remplir votre journal. Le cerveau d’Énergie compare déjà vos journées, mais préfère attendre avant d’afficher une observation trop fragile.'
  });


  // V3.15.1 — audit complet de localisation (anglais et français de France).
  Object.assign(en, {
    "(facultatif)":"(optional)",
    "Ajout rapide":"Quick add",
    "Ajoute rapidement son nom au repas":"Quickly add its name to the meal",
    "Ajouter au repas":"Add to meal",
    "Aperçu de la caméra":"Camera preview",
    "Aperçu de la démo":"Demo preview",
    "Bienvenue dans":"Welcome to",
    "Calories":"Calories",
    "Cauchemars":"Nightmares",
    "Cerveau":"Brain",
    "Commencer avec mon journal":"Start with my journal",
    "Commencer mon journal":"Start my journal",
    "Continuer":"Continue",
    "Continuer à explorer la démo":"Continue exploring the demo",
    "Derniers repas":"Recent meals",
    "Difficulté à s’endormir":"Difficulty falling asleep",
    "Durée de l’activité en minutes":"Activity duration in minutes",
    "Découvre ce que ton journal peut raconter avec le temps.":"Discover what your journal can reveal over time.",
    "Découvre comment Énergie transforme de petites notes quotidiennes en tendances personnelles.":"Discover how Énergie turns small daily notes into personal patterns.",
    "Effacer les valeurs":"Clear values",
    "Entre la valeur de ta montre ou de ton appareil pour remplacer l’estimation.":"Enter the value from your watch or device to replace the estimate.",
    "Entre un nom":"Enter a name",
    "Entrer le numéro sous le code-barres":"Enter the number below the barcode",
    "Estimation approximative basée sur une portion courante. Les recettes et portions réelles peuvent varier.":"Approximate estimate based on a typical serving. Actual recipes and portions may vary.",
    "Estimation indicative selon l’activité, la durée et l’intensité.":"Indicative estimate based on activity, duration, and intensity.",
    "Estimation nutritionnelle":"Nutrition estimate",
    "Estimer":"Estimate",
    "Explore six mois de données fictives de Phil, puis vois comment les repas, le sommeil, l’eau, l’activité et le ressenti deviennent des observations utiles.":"Explore six months of Phil’s fictional data, then see how meals, sleep, water, activity, and feelings become useful insights.",
    "Explorer la démo guidée":"Explore guided demo",
    "Explorer librement":"Explore freely",
    "Fermer la visite":"Close tour",
    "Fibres (g)":"Fiber (g)",
    "Glucides (g)":"Carbohydrates (g)",
    "Icône Énergie":"Énergie icon",
    "Important":"Important",
    "Intensité de l’activité":"Activity intensity",
    "Journal fictif":"Fictional journal",
    "La durée compte, mais le contexte de la nuit aussi.":"Duration matters, but so does the context of the night.",
    "La démo demeure entièrement locale et n’est jamais envoyée à Supabase.":"The demo remains entirely local and is never sent to Supabase.",
    "Les observations ne prouvent pas un lien de cause à effet, ne posent aucun diagnostic et ne remplacent pas un professionnel de la santé.":"Insights do not prove cause and effect, provide a diagnosis, or replace a health professional.",
    "Levé pour uriner":"Got up to urinate",
    "Lipides (g)":"Fat (g)",
    "Mes collations":"My snacks",
    "Modifie la quantité pour calculer seulement ce que tu as réellement mangé.":"Adjust the quantity to calculate only what you actually ate.",
    "Nom de l’aliment":"Food name",
    "Nombre d’heures de sommeil":"Hours of sleep",
    "Nutrition facultative":"Optional nutrition",
    "Observer, jamais diagnostiquer":"Observe, never diagnose",
    "Place le code-barres dans le cadre. Énergie récupère uniquement le nom du produit, que tu peux modifier avant de l’ajouter.":"Place the barcode inside the frame. Énergie retrieves only the product name, which you can edit before adding it.",
    "Produit reconnu":"Product recognized",
    "Protéines (g)":"Protein (g)",
    "Préparation de la caméra…":"Preparing camera…",
    "Quantité consommée":"Amount consumed",
    "Recherche de produits : Open Food Facts. Les valeurs nutritionnelles, lorsqu’elles existent, restent approximatives et modifiables.":"Product search: Open Food Facts. Nutrition values, when available, remain approximate and editable.",
    "Rechercher":"Search",
    "Retour":"Back",
    "Revoir la visite":"Replay tour",
    "Rien de particulier":"Nothing in particular",
    "Ronflements / apnée":"Snoring / apnea",
    "Réessayer la caméra":"Try camera again",
    "Réveil très tôt":"Woke very early",
    "Réveils fréquents":"Frequent awakenings",
    "Scanner un produit":"Scan a product",
    "Sodium (mg)":"Sodium (mg)",
    "Sucres (g)":"Sugars (g)",
    "Trop chaud / inconfort":"Too hot / discomfort",
    "Tu peux choisir plusieurs réponses.":"You can choose multiple answers.",
    "Tu viens d’explorer 180 jours de journal.":"You just explored 180 days of journal data.",
    "Type de connexion":"Sign-in method",
    "Visite guidée":"Guided tour",
    "Visite terminée":"Tour complete",
    "ou":"or",
    "tendances":"patterns",
    "À propos d’Énergie":"About Énergie",
    "Énergie a relié des repas, du sommeil, de l’hydratation, de l’activité et des ressentis — tout en restant prudent sur ce que les données peuvent réellement dire.":"Énergie connected meals, sleep, hydration, activity, and feelings—while remaining cautious about what the data can truly say.",
    "Énergie aide à repérer des associations possibles entre les repas, le sommeil, l’hydratation, l’activité et le ressenti.":"Énergie helps identify possible associations between meals, sleep, hydration, activity, and feelings.",
    "Étape 1":"Step 1",
    "✓ Graphiques":"✓ Charts",
    "✓ Historique détaillé":"✓ Detailed history",
    "✓ Journal quotidien":"✓ Daily journal",
    "✓ Tendances expliquées":"✓ Explained patterns",
    "＋ Ajouter une collation":"＋ Add a snack",
    "🌙 Qu'est-ce qui a marqué ton sommeil ?":"🌙 What stood out about your sleep?",
    "🍱 Restants : copier le souper d'hier":"🍱 Leftovers: copy yesterday’s dinner",
    "🍳 Copier le déjeuner d'hier":"🍳 Copy yesterday’s breakfast",
    "💡 Voir la suggestion":"💡 View suggestion",
    "📝 Commentaire":"📝 Comment",
    "Cet accès de démonstration n’est pas activé pour ce compte.":"Demo access is not enabled for this account.",
    "Ce profil de démonstration est en lecture seule.":"This demo profile is read-only.",
    "Quitter la démo et revenir à ton journal? Les données fictives seront retirées.":"Leave the demo and return to your journal? Fictional data will be removed.",
    "Connecte-toi avec un compte autorisé pour ouvrir les profils de démonstration.":"Sign in with an authorized account to open demo profiles.",
    "Aucun déjeuner trouvé hier.":"No breakfast found yesterday.",
    "Aucun souper trouvé hier.":"No dinner found yesterday.",
    "Supprimer ce repas?":"Delete this meal?",
    "Aucune collation enregistrée.":"No snacks saved.",
    "Autorise la caméra, puis vise le code-barres.":"Allow camera access, then point it at the barcode.",
    "Entre un numéro de code-barres valide.":"Enter a valid barcode number.",
    "Impossible d’ouvrir le scanner. Entre le numéro sous le code-barres.":"Unable to open the scanner. Enter the number below the barcode.",
    "La caméra n’est pas disponible ici. Entre le numéro manuellement.":"The camera is not available here. Enter the number manually.",
    "Place le code-barres au centre du cadre.":"Center the barcode in the frame.",
    "Recherche du produit…":"Searching for product…",
    "Recherche impossible pour le moment. Entre le nom manuellement.":"Search is unavailable right now. Enter the name manually.",
    "Produit non trouvé. Tu peux entrer son nom.":"Product not found. You can enter its name.",
    "Le produit existe, mais son nom est manquant.":"The product exists, but its name is missing.",
    "Produit trouvé dans tes scans récents.":"Product found in your recent scans.",
    "Tu peux simplifier ou modifier le nom avant de l’ajouter.":"You can simplify or edit the name before adding it.",
    "Entre une durée de sommeil entre 0 et 24 heures.":"Enter a sleep duration between 0 and 24 hours.",
    "Non noté":"Not recorded",
    "Aucun ressenti":"No feeling recorded",
    "Aucune donnée pour cette journée.":"No data for this day.",
    "Pas encore commencé":"Not started yet",
    "Peu de données":"Limited data",
    "Données limitées":"Limited data",
    "Ouvrir le Cerveau":"Open Brain",
    "Mémoire alimentaire":"Food memory",
    "Ta mémoire grandit":"Your memory is growing",
    "Réparation de la mémoire alimentaire":"Repairing food memory",
    "Synchronisation de la mémoire alimentaire":"Syncing food memory",
    "Copie avant démo non enregistrée":"Pre-demo copy was not saved",
    "Copie de la mémoire avant démo impossible":"Unable to copy memory before demo",
    "Restauration de la mémoire impossible":"Unable to restore memory",
    "Mode démo":"Demo mode",
    "Démo locale temporaire":"Temporary local demo",
    "Profil ouvert":"Profile opened",
    "Démo":"Demo",
    "Observation":"Insight",
    "Symptômes":"Symptoms",
    "Observations négatives":"Negative observations",
    "Aucun signalement":"No reports",
    "Activité et détente":"Activity and relaxation",
    "Hydratation et énergie":"Hydration and energy",
    "Une journée de plus compte":"One more day counts",
    "Aujourd’hui, j’apprends encore un peu grâce à ton journal.":"Today, I’m learning a little more from your journal.",
    "Chaque journée m’aide à mieux comprendre tes habitudes.":"Each day helps me understand your habits better.",
    "Chaque nouvelle journée m’aide à distinguer une vraie répétition d’une simple coïncidence.":"Each new day helps me distinguish a real pattern from a simple coincidence.",
    "Chaque repas ajouté aide le Cerveau à mieux comprendre tes habitudes.":"Each meal you add helps the Brain understand your habits better.",
    "Plus ton historique grandit, plus mes observations deviennent précises.":"The more your history grows, the more precise my insights become.",
    "Les tendances les plus fiables prennent du temps à apparaître.":"The most reliable patterns take time to appear.",
    "Je préfère attendre suffisamment de données plutôt que de te montrer une conclusion fragile.":"I prefer to wait for enough data rather than show you a fragile conclusion.",
    "Je compare maintenant tes repas avec ton énergie, ton sommeil et ton hydratation.":"I’m now comparing your meals with your energy, sleep, and hydration.",
    "Le cerveau reste prudent":"The brain remains cautious",
    "J’apprends":"I’m learning",
    "Je découvre":"I’m discovering",
    "Ton journal commence à détecter des tendances":"Your journal is starting to detect patterns",
    "Ton journal connaît maintenant bien tes habitudes":"Your journal now knows your habits well",
    "Votre journal commence à détecter des tendances":"Your journal is starting to detect patterns",
    "Votre journal connaît maintenant bien vos habitudes":"Your journal now knows your habits well",
    "Très forte tendance":"Very strong pattern",
    "Très inhabituel":"Very unusual",
    "Ajoute encore quelques repas pour qu’une habitude claire puisse se dégager.":"Add a few more meals so a clear habit can emerge.",
    "Continue normalement; le Cerveau vérifie surtout la stabilité de tes habitudes.":"Keep going as usual; the Brain is mainly checking the stability of your habits.",
    "Continue simplement à noter tes repas; une suggestion plus personnalisée apparaîtra avec le temps.":"Keep logging your meals; a more personalized suggestion will appear over time.",
    "Tes repas sont déjà variés et structurés.":"Your meals are already varied and well structured.",
    "Ton alimentation demeure variée et régulière.":"Your diet remains varied and regular.",
    "Tes routines d’activité et d’hydratation sont constantes.":"Your activity and hydration routines are consistent.",
    "Aucune priorité particulière ne ressort; poursuis simplement ton suivi.":"No particular priority stands out; simply continue tracking.",
    "Aucune association négative répétée ne se distingue jusqu’ici.":"No repeated negative association stands out so far.",
    "Cette tendance utilise uniquement les données disponibles dans ton journal.":"This pattern uses only the data available in your journal.",
    "Cette comparaison ne tient pas compte de toutes les différences entre les journées.":"This comparison does not account for every difference between days.",
    "D’autres facteurs peuvent expliquer une partie de cette différence.":"Other factors may explain part of this difference.",
    "Cette association ne prouve pas qu’une durée de sommeil cause directement la différence.":"This association does not prove that sleep duration directly causes the difference.",
    "Il s’agit d’une association dans le journal, pas d’un diagnostic ni d’une preuve d’intolérance.":"This is an association in the journal, not a diagnosis or proof of intolerance.",
    "Le journal contient beaucoup de données, mais aucune différence suffisamment claire et répétée ne ressort actuellement. Le Cerveau préfère ne pas créer une tendance artificielle.":"The journal contains a lot of data, but no sufficiently clear and repeated difference currently stands out. The Brain prefers not to create an artificial pattern.",
    "Les symptômes enregistrés ici apparaîtront automatiquement ici.":"Symptoms recorded here will appear automatically.",
    "Les états positifs enregistrés ici apparaîtront automatiquement ici.":"Positive states recorded here will appear automatically."
  });
  Object.assign(frFR, {
    "Ajoute rapidement son nom au repas":"Ajoutez rapidement son nom au repas",
    "Commencer avec mon journal":"Commencer avec mon journal",
    "Commencer mon journal":"Commencer mon journal",
    "Découvre ce que ton journal peut raconter avec le temps.":"Découvrez ce que votre journal peut révéler avec le temps.",
    "Découvre comment Énergie transforme de petites notes quotidiennes en tendances personnelles.":"Découvrez comment Énergie transforme de petites notes quotidiennes en tendances personnelles.",
    "Entre la valeur de ta montre ou de ton appareil pour remplacer l’estimation.":"Saisissez la valeur de votre montre ou de votre appareil pour remplacer l’estimation.",
    "Explore six mois de données fictives de Phil, puis vois comment les repas, le sommeil, l’eau, l’activité et le ressenti deviennent des observations utiles.":"Explorez six mois de données fictives de Phil, puis découvrez comment les repas, le sommeil, l’eau, l’activité et le ressenti deviennent des observations utiles.",
    "Modifie la quantité pour calculer seulement ce que tu as réellement mangé.":"Modifiez la quantité pour calculer uniquement ce que vous avez réellement mangé.",
    "Place le code-barres dans le cadre. Énergie récupère uniquement le nom du produit, que tu peux modifier avant de l’ajouter.":"Placez le code-barres dans le cadre. Énergie récupère uniquement le nom du produit, que vous pouvez modifier avant de l’ajouter.",
    "Tu peux choisir plusieurs réponses.":"Vous pouvez choisir plusieurs réponses.",
    "Tu viens d’explorer 180 jours de journal.":"Vous venez d’explorer 180 jours de journal.",
    "🌙 Qu'est-ce qui a marqué ton sommeil ?":"🌙 Qu’est-ce qui a marqué votre sommeil ?",
    "Cet accès de démonstration n’est pas activé pour ce compte.":"Cet accès de démonstration n’est pas activé pour ce compte.",
    "Ce profil de démonstration est en lecture seule.":"Ce profil de démonstration est en lecture seule.",
    "Quitter la démo et revenir à ton journal? Les données fictives seront retirées.":"Quitter la démo et revenir à votre journal ? Les données fictives seront supprimées.",
    "Connecte-toi avec un compte autorisé pour ouvrir les profils de démonstration.":"Connectez-vous avec un compte autorisé pour ouvrir les profils de démonstration.",
    "Autorise la caméra, puis vise le code-barres.":"Autorisez la caméra, puis visez le code-barres.",
    "Entre un numéro de code-barres valide.":"Saisissez un numéro de code-barres valide.",
    "Impossible d’ouvrir le scanner. Entre le numéro sous le code-barres.":"Impossible d’ouvrir le scanner. Saisissez le numéro sous le code-barres.",
    "La caméra n’est pas disponible ici. Entre le numéro manuellement.":"La caméra n’est pas disponible ici. Saisissez le numéro manuellement.",
    "Place le code-barres au centre du cadre.":"Placez le code-barres au centre du cadre.",
    "Recherche impossible pour le moment. Entre le nom manuellement.":"La recherche est momentanément indisponible. Saisissez le nom manuellement.",
    "Produit non trouvé. Tu peux entrer son nom.":"Produit introuvable. Vous pouvez saisir son nom.",
    "Produit trouvé dans tes scans récents.":"Produit trouvé dans vos scans récents.",
    "Tu peux simplifier ou modifier le nom avant de l’ajouter.":"Vous pouvez simplifier ou modifier le nom avant de l’ajouter.",
    "Entre une durée de sommeil entre 0 et 24 heures.":"Saisissez une durée de sommeil comprise entre 0 et 24 heures.",
    "Ta mémoire grandit":"Votre mémoire s’enrichit",
    "Aujourd’hui, j’apprends encore un peu grâce à ton journal.":"Aujourd’hui, j’en apprends encore un peu grâce à votre journal.",
    "Chaque journée m’aide à mieux comprendre tes habitudes.":"Chaque journée m’aide à mieux comprendre vos habitudes.",
    "Chaque nouvelle journée m’aide à distinguer une vraie répétition d’une simple coïncidence.":"Chaque nouvelle journée m’aide à distinguer une véritable répétition d’une simple coïncidence.",
    "Chaque repas ajouté aide le Cerveau à mieux comprendre tes habitudes.":"Chaque repas ajouté aide le Cerveau à mieux comprendre vos habitudes.",
    "Plus ton historique grandit, plus mes observations deviennent précises.":"Plus votre historique s’enrichit, plus mes observations deviennent précises.",
    "Je préfère attendre suffisamment de données plutôt que de te montrer une conclusion fragile.":"Je préfère attendre suffisamment de données plutôt que de vous présenter une conclusion fragile.",
    "Je compare maintenant tes repas avec ton énergie, ton sommeil et ton hydratation.":"Je compare maintenant vos repas avec votre énergie, votre sommeil et votre hydratation.",
    "Ton journal commence à détecter des tendances":"Votre journal commence à détecter des tendances",
    "Ton journal connaît maintenant bien tes habitudes":"Votre journal connaît maintenant bien vos habitudes",
    "Ajoute encore quelques repas pour qu’une habitude claire puisse se dégager.":"Ajoutez encore quelques repas afin qu’une habitude claire puisse se dégager.",
    "Continue normalement; le Cerveau vérifie surtout la stabilité de tes habitudes.":"Continuez normalement ; le Cerveau vérifie surtout la stabilité de vos habitudes.",
    "Continue simplement à noter tes repas; une suggestion plus personnalisée apparaîtra avec le temps.":"Continuez simplement à noter vos repas ; une suggestion plus personnalisée apparaîtra avec le temps.",
    "Tes repas sont déjà variés et structurés.":"Vos repas sont déjà variés et structurés.",
    "Ton alimentation demeure variée et régulière.":"Votre alimentation reste variée et régulière.",
    "Tes routines d’activité et d’hydratation sont constantes.":"Vos habitudes d’activité et d’hydratation sont régulières.",
    "Aucune priorité particulière ne ressort; poursuis simplement ton suivi.":"Aucune priorité particulière ne se dégage ; poursuivez simplement votre suivi.",
    "Cette tendance utilise uniquement les données disponibles dans ton journal.":"Cette tendance utilise uniquement les données disponibles dans votre journal.",
    "Il s’agit d’une association dans le journal, pas d’un diagnostic ni d’une preuve d’intolérance.":"Il s’agit d’une association observée dans le journal, et non d’un diagnostic ou d’une preuve d’intolérance.",
    "(facultatif)":"(facultatif)",
    "Ajout rapide":"Ajout rapide",
    "Ajouter au repas":"Ajouter au repas",
    "Aperçu de la caméra":"Aperçu de la caméra",
    "Aperçu de la démo":"Aperçu de la démo",
    "Bienvenue dans":"Bienvenue dans",
    "Calories":"Calories",
    "Cauchemars":"Cauchemars",
    "Cerveau":"Cerveau",
    "Continuer":"Continuer",
    "Continuer à explorer la démo":"Continuer à explorer la démo",
    "Derniers repas":"Derniers repas",
    "Difficulté à s’endormir":"Difficulté à s’endormir",
    "Durée de l’activité en minutes":"Durée de l’activité en minutes",
    "Effacer les valeurs":"Effacer les valeurs",
    "Entre un nom":"Entre un nom",
    "Entrer le numéro sous le code-barres":"Entrer le numéro sous le code-barres",
    "Estimation approximative basée sur une portion courante. Les recettes et portions réelles peuvent varier.":"Estimation approximative basée sur une portion courante. Les recettes et portions réelles peuvent varier.",
    "Estimation indicative selon l’activité, la durée et l’intensité.":"Estimation indicative selon l’activité, la durée et l’intensité.",
    "Estimation nutritionnelle":"Estimation nutritionnelle",
    "Estimer":"Estimer",
    "Explorer la démo guidée":"Explorer la démo guidée",
    "Explorer librement":"Explorer librement",
    "Fermer la visite":"Fermer la visite",
    "Fibres (g)":"Fibres (g)",
    "Glucides (g)":"Glucides (g)",
    "Icône Énergie":"Icône Énergie",
    "Important":"Important",
    "Intensité de l’activité":"Intensité de l’activité",
    "Journal fictif":"Journal fictif",
    "La durée compte, mais le contexte de la nuit aussi.":"La durée compte, mais le contexte de la nuit aussi.",
    "La démo demeure entièrement locale et n’est jamais envoyée à Supabase.":"La démo demeure entièrement locale et n’est jamais envoyée à Supabase.",
    "Les observations ne prouvent pas un lien de cause à effet, ne posent aucun diagnostic et ne remplacent pas un professionnel de la santé.":"Les observations ne prouvent pas un lien de cause à effet, ne posent aucun diagnostic et ne remplacent pas un professionnel de la santé.",
    "Levé pour uriner":"Levé pour uriner",
    "Lipides (g)":"Lipides (g)",
    "Mes collations":"Mes collations",
    "Nom de l’aliment":"Nom de l’aliment",
    "Nombre d’heures de sommeil":"Nombre d’heures de sommeil",
    "Nutrition facultative":"Nutrition facultative",
    "Observer, jamais diagnostiquer":"Observer, jamais diagnostiquer",
    "Produit reconnu":"Produit reconnu",
    "Protéines (g)":"Protéines (g)",
    "Préparation de la caméra…":"Préparation de la caméra…",
    "Quantité consommée":"Quantité consommée",
    "Recherche de produits : Open Food Facts. Les valeurs nutritionnelles, lorsqu’elles existent, restent approximatives et modifiables.":"Recherche de produits : Open Food Facts. Les valeurs nutritionnelles, lorsqu’elles existent, restent approximatives et modifiables.",
    "Rechercher":"Rechercher",
    "Retour":"Retour",
    "Revoir la visite":"Revoir la visite",
    "Rien de particulier":"Rien de particulier",
    "Ronflements / apnée":"Ronflements / apnée",
    "Réessayer la caméra":"Réessayer la caméra",
    "Réveil très tôt":"Réveil très tôt",
    "Réveils fréquents":"Réveils fréquents",
    "Scanner un produit":"Scanner un produit",
    "Sodium (mg)":"Sodium (mg)",
    "Sucres (g)":"Sucres (g)",
    "Trop chaud / inconfort":"Trop chaud / inconfort",
    "Type de connexion":"Type de connexion",
    "Visite guidée":"Visite guidée",
    "Visite terminée":"Visite terminée",
    "ou":"ou",
    "tendances":"tendances",
    "À propos d’Énergie":"À propos d’Énergie",
    "Énergie a relié des repas, du sommeil, de l’hydratation, de l’activité et des ressentis — tout en restant prudent sur ce que les données peuvent réellement dire.":"Énergie a relié des repas, du sommeil, de l’hydratation, de l’activité et des ressentis — tout en restant prudent sur ce que les données peuvent réellement dire.",
    "Énergie aide à repérer des associations possibles entre les repas, le sommeil, l’hydratation, l’activité et le ressenti.":"Énergie aide à repérer des associations possibles entre les repas, le sommeil, l’hydratation, l’activité et le ressenti.",
    "Étape 1":"Étape 1",
    "✓ Graphiques":"✓ Graphiques",
    "✓ Historique détaillé":"✓ Historique détaillé",
    "✓ Journal quotidien":"✓ Journal quotidien",
    "✓ Tendances expliquées":"✓ Tendances expliquées",
    "＋ Ajouter une collation":"＋ Ajouter une collation",
    "🍱 Restants : copier le souper d'hier":"🍱 Restants : copier le souper d'hier",
    "🍳 Copier le déjeuner d'hier":"🍳 Copier le déjeuner d'hier",
    "💡 Voir la suggestion":"💡 Voir la suggestion",
    "📝 Commentaire":"📝 Commentaire",
    "Aucun déjeuner trouvé hier.":"Aucun déjeuner trouvé hier.",
    "Aucun souper trouvé hier.":"Aucun souper trouvé hier.",
    "Supprimer ce repas?":"Supprimer ce repas?",
    "Aucune collation enregistrée.":"Aucune collation enregistrée.",
    "Recherche du produit…":"Recherche du produit…",
    "Le produit existe, mais son nom est manquant.":"Le produit existe, mais son nom est manquant.",
    "Non noté":"Non noté",
    "Aucun ressenti":"Aucun ressenti",
    "Aucune donnée pour cette journée.":"Aucune donnée pour cette journée.",
    "Pas encore commencé":"Pas encore commencé",
    "Peu de données":"Peu de données",
    "Données limitées":"Données limitées",
    "Ouvrir le Cerveau":"Ouvrir le Cerveau",
    "Mémoire alimentaire":"Mémoire alimentaire",
    "Réparation de la mémoire alimentaire":"Réparation de la mémoire alimentaire",
    "Synchronisation de la mémoire alimentaire":"Synchronisation de la mémoire alimentaire",
    "Copie avant démo non enregistrée":"Copie avant démo non enregistrée",
    "Copie de la mémoire avant démo impossible":"Copie de la mémoire avant démo impossible",
    "Restauration de la mémoire impossible":"Restauration de la mémoire impossible",
    "Mode démo":"Mode démo",
    "Démo locale temporaire":"Démo locale temporaire",
    "Profil ouvert":"Profil ouvert",
    "Démo":"Démo",
    "Observation":"Observation",
    "Symptômes":"Symptômes",
    "Observations négatives":"Observations négatives",
    "Aucun signalement":"Aucun signalement",
    "Activité et détente":"Activité et détente",
    "Hydratation et énergie":"Hydratation et énergie",
    "Une journée de plus compte":"Une journée de plus compte",
    "Les tendances les plus fiables prennent du temps à apparaître.":"Les tendances les plus fiables prennent du temps à apparaître.",
    "Le cerveau reste prudent":"Le cerveau reste prudent",
    "J’apprends":"J’apprends",
    "Je découvre":"Je découvre",
    "Votre journal commence à détecter des tendances":"Votre journal commence à détecter des tendances",
    "Votre journal connaît maintenant bien vos habitudes":"Votre journal connaît maintenant bien vos habitudes",
    "Très forte tendance":"Très forte tendance",
    "Très inhabituel":"Très inhabituel",
    "Aucune association négative répétée ne se distingue jusqu’ici.":"Aucune association négative répétée ne se distingue jusqu’ici.",
    "Cette comparaison ne tient pas compte de toutes les différences entre les journées.":"Cette comparaison ne tient pas compte de toutes les différences entre les journées.",
    "D’autres facteurs peuvent expliquer une partie de cette différence.":"D’autres facteurs peuvent expliquer une partie de cette différence.",
    "Cette association ne prouve pas qu’une durée de sommeil cause directement la différence.":"Cette association ne prouve pas qu’une durée de sommeil cause directement la différence.",
    "Le journal contient beaucoup de données, mais aucune différence suffisamment claire et répétée ne ressort actuellement. Le Cerveau préfère ne pas créer une tendance artificielle.":"Le journal contient beaucoup de données, mais aucune différence suffisamment claire et répétée ne ressort actuellement. Le Cerveau préfère ne pas créer une tendance artificielle.",
    "Les symptômes enregistrés ici apparaîtront automatiquement ici.":"Les symptômes enregistrés ici apparaîtront automatiquement ici.",
    "Les états positifs enregistrés ici apparaîtront automatiquement ici.":"Les états positifs enregistrés ici apparaîtront automatiquement ici."
  });


  // Audit de localisation — Brain, Tableau intelligent, tendances et suppléments.
  Object.assign(en, {
    'Cerveau':'Brain','Tendance':'Trend','Tendances':'Trends','Tendance forte':'Strong trend','Tendance modérée':'Moderate trend',
    'Nouvelle observation mémorisée':'New insight saved','Nouvelle observation mémorisée dans le journal':'New insight saved in your journal',
    'Valeurs approximatives':'Approximate values','Valeurs approximatives, calculées à partir des aliments reconnus.':'Approximate values calculated from recognized foods.',
    'Les 7 derniers jours':'Last 7 days','Comparaison avec les 7 jours précédents.':'Compared with the previous 7 days.',
    'Comparaison avec les 7 jours précédents. Ces variations montrent des associations dans ton journal, pas des liens de cause à effet.':'Compared with the previous 7 days. These changes show associations in your journal, not cause-and-effect relationships.',
    'La semaine est plutôt stable par rapport aux 7 jours précédents.':'The week is fairly stable compared with the previous 7 days.',
    'Les tendances se préciseront avec quelques jours de données.':'The trends will become clearer after a few more days of data.',
    'Données à venir':'More data needed','Continue à remplir ton journal pour faire ressortir cette tendance.':'Keep filling in your journal to reveal this trend.',
    'Stable':'Stable','À venir':'Coming soon','Repas complets':'Complete meals',
    'Suppléments':'Supplements','Coche ce que tu as pris aujourd’hui. Les éléments restants restent décochés.':'Check what you took today. Items you did not take remain unchecked.',
    'Ajoute ceux que tu prends et ils apparaîtront cochés par défaut dans le journal.':'Add the supplements you take and they will appear in your journal.',
    'Aucun supplément ajouté pour le moment.':'No supplements added yet.','Ex. Vitamine D3':'e.g. Vitamin D3',
    'Tableau intelligent':'Smart dashboard','Tableau':'Dashboard','Point fort':'Strength','Habitude observée':'Observed habit','Suggestion principale':'Main suggestion',
    'Éléments signalés':'Reported items','Accompagnement professionnel':'Professional support','Préparer mes rendez-vous':'Prepare for my appointments',
    'Prépare des sujets à apporter lors de tes rendez-vous.':'Prepare topics to bring up at your appointments.',
    'Affiche dans le Tableau une section « À discuter avec votre professionnel »':'Shows a “Discuss with your healthcare professional” section in the Dashboard',
    'Aucune donnée n’est partagée automatiquement. Tu gardes le contrôle de ton journal en tout temps.':'No data is shared automatically. You remain in control of your journal at all times.',
    'À discuter avec votre professionnel':'Discuss with your healthcare professional',
    'Voici des sujets possibles tirés uniquement de votre journal. Choisissez ceux qui vous semblent pertinents.':'Here are possible topics based only on your journal. Choose the ones that feel relevant to you.',
    'Ces observations servent à préparer une conversation. Elles ne constituent ni un diagnostic ni une recommandation médicale.':'These observations are meant to help prepare a conversation. They are neither a diagnosis nor medical advice.',
    'La place des fibres dans vos repas':'The role of fibre in your meals','Les aliments riches en fibres apparaissent peu souvent dans les repas documentés.':'High-fibre foods appear infrequently in the meals you logged.',
    'Les protéines au déjeuner':'Protein at breakfast','Plusieurs déjeuners enregistrés ne mentionnent pas clairement une source de protéines.':'Several logged breakfasts do not clearly mention a source of protein.',
    'L’énergie en après-midi':'Afternoon energy','Une énergie plus faible a été notée à quelques reprises durant l’après-midi.':'Lower energy was noted a few times during the afternoon.',
    'La régularité des repas':'Meal regularity','Plusieurs journées ne contiennent pas les trois repas principaux dans le journal.':'Several days do not include all three main meals in the journal.',
    'Vos priorités actuelles':'Your current priorities','Votre journal peut servir de point de départ pour préciser ce que vous souhaitez améliorer ou mieux comprendre.':'Your journal can be a starting point for clarifying what you would like to improve or understand better.',
    'Fatigue':'Fatigue','Mal de tête':'Headache','Mal de ventre':'Stomach ache','Ballonnements':'Bloating','Nausées':'Nausea','Reflux':'Reflux','Gaz':'Gas',
    'Contexte de cette journée':'Context for this day','Comparé à tes habitudes personnelles':'Compared with your personal habits','Repas précédents':'Previous meals',
    'Aucun repas précédent enregistré cette journée.':'No previous meal was logged for this day.','Non noté':'Not logged','Non notée':'Not logged',
    'Observation personnelle':'Personal insight','Observation nutritionnelle estimée':'Estimated nutrition insight','Pourquoi je vois ceci?':'Why am I seeing this?',
    'Limites importantes':'Important limitations','Sources générales':'General sources','Cette carte repose uniquement sur tes données personnelles.':'This card is based only on your personal data.',
    'Cette observation utilise les données disponibles dans l’application.':'This insight uses the data available in the app.',
    'Cette observation est automatisée et informative. Elle ne constitue ni un diagnostic, ni une preuve de causalité, ni un remplacement d’un avis professionnel.':'This insight is automated and informational. It is not a diagnosis, proof of causation, or a substitute for professional advice.',
    'Avec les données recueillies':'Based on the data collected','Je commence à voir certaines tendances dans ton journal.':'I am starting to see some patterns in your journal.',
    'Chaque repas ajouté aidera Énergie à faire ressortir tes habitudes positives.':'Every meal you add will help Énergie highlight your positive habits.',
    'Ajoute encore quelques repas pour qu’une habitude claire puisse se dégager.':'Add a few more meals so a clear habit can emerge.',
    'Continue simplement à noter tes repas; une suggestion plus personnalisée apparaîtra avec le temps.':'Keep logging your meals; a more personalized suggestion will appear over time.',
    'Estimation nutritionnelle':'Nutrition estimate','Protéines':'Protein','Glucides':'Carbohydrates','Lipides':'Fat','Fibres':'Fibre','Sucres':'Sugars','Sodium':'Sodium',
    'Ambiance saisonnière':'Seasonal theme','Icônes saisonnières':'Seasonal icons','Affiche une petite icône près de la date dans le Journal':'Shows a small icon beside the date in the Journal',
    'De petites décorations changent selon la date consultée, les saisons et certains moments de l’année.':'Small decorations change based on the selected date, the seasons, and certain times of year.',
    'Tu gardes le contrôle sur ce qui apparaît dans les observations.':'You control what appears in Insights.',
    'Affiche par défaut les calories, protéines, glucides, lipides, fibres, sucres et sodium disponibles. Tout reste modifiable et approximatif.':'Shows available calories, protein, carbohydrates, fat, fibre, sugars, and sodium by default. Everything remains editable and approximate.',
    'Revoir les limites et l’utilisation prévue de l’application':'Review the app’s limitations and intended use',
    'Choisis si et quand l’application te rappelle de noter ton ressenti après un repas.':'Choose whether and when the app reminds you to log how you feel after a meal.',
    'Désactive ceci pour ne recevoir aucun rappel':'Turn this off to receive no reminders',
    'Sur le Web, les rappels système dépendent des permissions du navigateur et peuvent nécessiter que l’app soit ouverte. Les ressentis dus restent toujours visibles dans le Journal.':'On the web, system reminders depend on browser permissions and may require the app to be open. Due check-ins always remain visible in the Journal.'
  });
  Object.assign(frFR, {
    'Nouvelle observation mémorisée dans le journal':'Nouvelle observation enregistrée dans votre journal',
    'Coche ce que tu as pris aujourd’hui. Les éléments restants restent décochés.':'Cochez ce que vous avez pris aujourd’hui. Les autres éléments restent décochés.',
    'Ajoute ceux que tu prends et ils apparaîtront cochés par défaut dans le journal.':'Ajoutez ceux que vous prenez ; ils apparaîtront ensuite dans votre journal.',
    'Continue à remplir ton journal pour faire ressortir cette tendance.':'Continuez à remplir votre journal pour faire ressortir cette tendance.',
    'Comparaison avec les 7 jours précédents. Ces variations montrent des associations dans ton journal, pas des liens de cause à effet.':'Comparaison avec les 7 jours précédents. Ces variations montrent des associations dans votre journal, et non des liens de cause à effet.',
    'Prépare des sujets à apporter lors de tes rendez-vous.':'Préparez des sujets à aborder lors de vos rendez-vous.',
    'Aucune donnée n’est partagée automatiquement. Tu gardes le contrôle de ton journal en tout temps.':'Aucune donnée n’est partagée automatiquement. Vous gardez le contrôle de votre journal à tout moment.',
    'Comparé à tes habitudes personnelles':'Comparé à vos habitudes personnelles',
    'Cette carte repose uniquement sur tes données personnelles.':'Cette carte repose uniquement sur vos données personnelles.',
    'Chaque repas ajouté aidera Énergie à faire ressortir tes habitudes positives.':'Chaque repas ajouté aidera Énergie à faire ressortir vos habitudes positives.',
    'Ajoute encore quelques repas pour qu’une habitude claire puisse se dégager.':'Ajoutez encore quelques repas afin qu’une habitude claire puisse se dégager.',
    'Continue simplement à noter tes repas; une suggestion plus personnalisée apparaîtra avec le temps.':'Continuez simplement à noter vos repas ; une suggestion plus personnalisée apparaîtra avec le temps.',
    'Tu gardes le contrôle sur ce qui apparaît dans les observations.':'Vous gardez le contrôle sur ce qui apparaît dans les observations.',
    'Choisis si et quand l’application te rappelle de noter ton ressenti après un repas.':'Choisissez si et quand l’application vous rappelle de noter votre ressenti après un repas.',
    'Désactive ceci pour ne recevoir aucun rappel':'Désactivez cette option pour ne recevoir aucun rappel'
  });



  // Audit complet ciblé — Cerveau, bandeau du Journal et estimation nutritionnelle.
  Object.assign(en, {
    'Le cerveau apprend':'The brain is learning',
    'Chaque journée nourrit ton arbre':'Every day helps your tree grow',
    'Continue simplement à noter tes repas et ton ressenti. Je compare progressivement les journées qui se ressemblent.':'Keep logging your meals and how you feel. I gradually compare similar days.',
    'Le cerveau en prend note et vérifiera si cette situation se répète avant de te présenter une tendance.':'The brain is taking note and will check whether this happens again before showing you a pattern.',
    'Le cerveau commence avec toi':'The brain starts with you',
    'Le cerveau reste prudent':'The brain remains cautious',
    'Je préfère attendre suffisamment de données plutôt que de te montrer une conclusion fragile.':'I prefer to wait for enough data rather than show you a weak conclusion.',
    'Le cerveau d’Énergie':'Énergie’s brain',
    'Analyse avancée':'Advanced analysis',
    'La croissance continue avec chaque nouvelle journée.':'Growth continues with each new day.',
    'Observations alimentaires':'Food insights',
    'Ce que tes repas semblent révéler':'What your meals may be revealing',
    'Ces observations comparent uniquement les journées de ton propre historique. Elles décrivent des associations possibles, ne prouvent aucune cause et ne constituent jamais un diagnostic.':'These insights compare only days from your own history. They describe possible associations, do not prove causation, and are never a diagnosis.',
    'Date inconnue':'Unknown date','Aujourd’hui':'Today','Hier':'Yesterday',
    'Je découvre':'Discovering','Je sais':'Well known','Je pense':'Likely','J’apprends':'Learning',
    'Toujours':'Always','Souvent':'Often','Parfois':'Sometimes','Rare':'Rarely',
    'Je reconnais ce repas, mais j’ai encore besoin de détails pour apprendre ses ingrédients habituels.':'I recognize this meal, but I still need more detail to learn its usual ingredients.',
    'Pourquoi le Cerveau pense cela?':'Why does the Brain think this?',
    'Observations personnalisées':'Personalized insights',
    'Le moteur compare ton propre historique avec prudence.':'The engine carefully compares your own history.',
    'Le Cerveau rassemble encore des preuves':'The Brain is still gathering evidence',
    'Il faut plusieurs journées comparables dans chaque groupe avant qu’une association apparaisse. Aucune conclusion ne sera forcée.':'Several comparable days are needed in each group before an association appears. No conclusion will be forced.',
    'Ces observations décrivent des associations dans ton propre journal. Elles ne prouvent aucune cause et ne remplacent jamais un avis médical.':'These insights describe associations in your own journal. They do not prove causation and never replace medical advice.',
    'Ce que le Cerveau connaît de toi':'What the Brain knows about you',
    'Ta mémoire alimentaire personnelle':'Your personal food memory',
    'Le Cerveau connaît maintenant assez bien plusieurs de tes habitudes alimentaires.':'The Brain now knows several of your eating habits quite well.',
    'Le Cerveau commence à relier tes différentes façons de nommer et de composer tes repas.':'The Brain is starting to connect the different ways you name and build your meals.',
    'Chaque repas ajouté aide le Cerveau à mieux comprendre tes habitudes.':'Every meal you add helps the Brain better understand your habits.',
    'Connaissance de tes habitudes':'Knowledge of your habits',
    'Cette jauge augmente avec la répétition, la variété et la précision des repas appris.':'This gauge increases with repetition, variety, and the detail of learned meals.',
    'repas appris':'learned meals','utilisations':'uses','bien connus':'well known',
    'Le Cerveau commence tout juste':'The Brain is just getting started',
    'Ajoute naturellement tes repas. Après quelques répétitions, tes recettes et habitudes apparaîtront ici.':'Log your meals naturally. After a few repetitions, your recipes and habits will appear here.',
    'Repas appris':'Learned meals','Les recettes que le Cerveau reconnaît déjà.':'Recipes the Brain already recognizes.',
    'Aliments fréquents':'Frequent foods','Observés dans tes recettes apprises.':'Seen in your learned recipes.',
    'J’ai besoin de descriptions un peu plus détaillées pour identifier tes aliments fréquents.':'I need slightly more detailed descriptions to identify your frequent foods.',
    'En apprentissage':'Still learning',
    'Les repas affichés ici ont maintenant une base suffisamment solide pour être reconnus avec confiance.':'The meals shown here now have a strong enough foundation to be recognized confidently.',
    'Chronologie':'Timeline',
    'Estimation nutritionnelle de la journée':'Daily nutrition estimate',
    'Estimation nutritionnelle':'Nutrition estimate',
    'Valeurs approximatives, calculées à partir des aliments reconnus.':'Approximate values calculated from recognized foods.',
    'Protéines':'Protein','Glucides':'Carbohydrates','Lipides':'Fat','Fibres':'Fibre','Sucres':'Sugars','Sodium':'Sodium'
  });
  Object.assign(frFR, {
    'Le cerveau apprend':'Le cerveau apprend',
    'Chaque journée nourrit ton arbre':'Chaque journée nourrit votre arbre',
    'Continue simplement à noter tes repas et ton ressenti. Je compare progressivement les journées qui se ressemblent.':'Continuez simplement à noter vos repas et votre ressenti. Je compare progressivement les journées qui se ressemblent.',
    'Le cerveau en prend note et vérifiera si cette situation se répète avant de te présenter une tendance.':'Le cerveau en prend note et vérifiera si cette situation se répète avant de vous présenter une tendance.',
    'Ce que le Cerveau connaît de toi':'Ce que le Cerveau connaît de vous',
    'Ta mémoire alimentaire personnelle':'Votre mémoire alimentaire personnelle',
    'Le Cerveau connaît maintenant assez bien plusieurs de tes habitudes alimentaires.':'Le Cerveau connaît maintenant assez bien plusieurs de vos habitudes alimentaires.',
    'Le Cerveau commence à relier tes différentes façons de nommer et de composer tes repas.':'Le Cerveau commence à relier vos différentes façons de nommer et de composer vos repas.',
    'Chaque repas ajouté aide le Cerveau à mieux comprendre tes habitudes.':'Chaque repas ajouté aide le Cerveau à mieux comprendre vos habitudes.',
    'Connaissance de tes habitudes':'Connaissance de vos habitudes',
    'Cette jauge augmente avec la répétition, la variété et la précision des repas appris.':'Cette jauge augmente avec la répétition, la variété et la précision des repas appris.',
    'Ajoute naturellement tes repas. Après quelques répétitions, tes recettes et habitudes apparaîtront ici.':'Ajoutez naturellement vos repas. Après quelques répétitions, vos recettes et habitudes apparaîtront ici.',
    'Les recettes que le Cerveau reconnaît déjà.':'Les recettes que le Cerveau reconnaît déjà.',
    'Observés dans tes recettes apprises.':'Observés dans vos recettes apprises.',
    'J’ai besoin de descriptions un peu plus détaillées pour identifier tes aliments fréquents.':'J’ai besoin de descriptions un peu plus détaillées pour identifier vos aliments fréquents.',
    'Pourquoi le Cerveau pense cela?':'Pourquoi le Cerveau pense-t-il cela ?',
    'Le moteur compare ton propre historique avec prudence.':'Le moteur compare votre propre historique avec prudence.',
    'Ces observations décrivent des associations dans ton propre journal. Elles ne prouvent aucune cause et ne remplacent jamais un avis médical.':'Ces observations décrivent des associations dans votre propre journal. Elles ne prouvent aucune cause et ne remplacent jamais un avis médical.',
    'Ce que tes repas semblent révéler':'Ce que vos repas semblent révéler',
    'Ces observations comparent uniquement les journées de ton propre historique. Elles décrivent des associations possibles, ne prouvent aucune cause et ne constituent jamais un diagnostic.':'Ces observations comparent uniquement les journées de votre propre historique. Elles décrivent des associations possibles, ne prouvent aucun lien de causalité et ne constituent jamais un diagnostic.'
  });

  // Meal types stored in the journal keep their Canadian keys. Only labels change.
  Object.assign(frFR, {
    "🍱 Restants : copier le souper d'hier":"🍱 Restes : copier le dîner d’hier",
    "🍳 Copier le déjeuner d'hier":"🍳 Copier le petit-déjeuner d’hier",
    "Restants : copier le souper d'hier":"Restes : copier le dîner d’hier",
    "Aucun déjeuner trouvé hier.":"Aucun petit-déjeuner trouvé hier.",
    "Aucun souper trouvé hier.":"Aucun dîner trouvé hier.",
    "Derniers déjeuners":"Derniers petits-déjeuners",
    "Derniers dîners":"Derniers déjeuners",
    "Derniers soupers":"Derniers dîners",
    "Dernières collations":"Derniers en-cas",
    "Les protéines au déjeuner":"Les protéines au petit-déjeuner",
    "Plusieurs déjeuners enregistrés ne mentionnent pas clairement une source de protéines.":"Plusieurs petits-déjeuners enregistrés ne mentionnent pas clairement une source de protéines.",
    "Un déjeuner apparaît souvent dans les 28 derniers jours, ce qui peut refléter une routine du matin plutôt qu’un comportement inhabituel.":"Un petit-déjeuner apparaît souvent dans les 28 derniers jours, ce qui peut refléter une routine du matin plutôt qu’un comportement inhabituel.",
    "Les légumes apparaissent souvent dans tes soupers récents.":"Les légumes apparaissent souvent dans vos dîners récents.",
    "Les produits laitiers apparaissent encore dans plusieurs déjeuners, cafés et collations.":"Les produits laitiers apparaissent encore dans plusieurs petits-déjeuners, cafés et en-cas.",
    "Tu prends un déjeuner presque tous les jours.":"Vous prenez un petit-déjeuner presque tous les jours.",
    "Les légumes sont présents dans la majorité de tes soupers.":"Les légumes sont présents dans la majorité de vos dîners.",
    "Les Favoris sont idéaux pour tes déjeuners et collations récurrents : tu pourras ensuite ajuster seulement ce qui change.":"Les Favoris sont idéaux pour vos petits-déjeuners et en-cas récurrents : vous pourrez ensuite ajuster seulement ce qui change."
  });
  Object.assign(en, {
    "Derniers déjeuners":"Recent breakfasts", "Derniers dîners":"Recent lunches",
    "Derniers soupers":"Recent dinners", "Dernières collations":"Recent snacks",
    "Dernières boissons":"Recent drinks", "Derniers repas":"Recent meals"
  });
  Object.assign(en, {
    'Sensation de légèreté':'Feeling light',
    'Énergique':'Energetic',
    'Pas ressenti':'Not felt',
    'Observations positives':'Positive observations',
    'Association positive possible':'Possible positive association',
    'Piste positive secondaire':'Secondary positive lead',
    'Renforcements observés':'Observed increases',
    'Plus présent après':'Stronger afterwards',
    'Moins présent après':'Less strong afterwards',
    'Non ressenti après':'Not felt afterwards',
    'Choisir mes ressentis suivis':'Choose feelings to track',
    'Inconforts':'Discomforts',
    'Inconforts à suivre':'Discomforts to track',
    'Autres indications':'Other information',
    'Mes ressentis':'My feelings',
    'Mes inconforts suivis':'My tracked discomforts',
    'Modifier mes inconforts suivis':'Edit tracked discomforts',
    'Liste fixe, toujours disponible. Aucun choix à configurer.':'Fixed list, always available. No setup needed.',
    'Aucun inconfort sélectionné.':'No discomforts selected.',
  });
  const dict=locale==='en'?en:locale==='fr-FR'?frFR:{};
  Object.assign(en, {
    'Calories estimées':'Estimated calories',
    'Ajustées par vous':'Adjusted by you',
    'Estimation automatique · modifiable':'Automatic estimate · editable',
    'Aucune estimation disponible · saisie facultative':'No estimate available · optional entry',
    'Revenir à l’estimation automatique':'Return to the automatic estimate',
    'Entrez des calories positives ou nulles, ou revenez à l’estimation automatique.':'Enter zero or positive calories, or return to the automatic estimate.'
  });

  // ENERGIE_EN_COMPLETION_2026_11_08 — new Solo, recipe and Brain screens.
  Object.assign(en, {
  "Pourquoi Énergie ?": "Why Énergie?",
  "Énergie t’aide à mieux comprendre ton corps et tes habitudes au quotidien, en réunissant au même endroit ton alimentation, tes ressentis et tes observations comme le poids, l’activité physique, le sommeil et la glycémie.": "Énergie helps you better understand your body and daily habits by bringing your meals, feelings, and observations—such as weight, physical activity, sleep, and blood glucose—together in one place.",
  "L’objectif est de t’aider à reconnaître des tendances et des liens possibles entre ces différents éléments.": "The goal is to help you recognize patterns and possible connections between these different aspects of your daily life.",
  "Le suivi des calories est également disponible, selon tes besoins, mais il ne constitue pas l’objectif principal d’Énergie. L’idée est avant tout de simplifier la saisie des repas et le suivi de ton quotidien, sans rendre l’expérience inutilement compliquée.": "Calorie tracking is also available if you need it, but it is not Énergie’s main purpose. Above all, the aim is to make logging meals and tracking your day simple, without unnecessary complexity.",
  "Importer une recette": "Import a recipe",
  "À partir d’un site Web": "From a website",
  "Colle le lien d’une recette d’un site compatible. Énergie récupère les ingrédients et leurs quantités, sans inventer de calories.": "Paste a recipe link from a compatible website. Énergie retrieves the ingredients and their quantities without making up calorie values.",
  "Sites de recettes compatibles": "Compatible recipe websites",
  "📖 Sites de recettes compatibles": "📖 Compatible recipe websites",
  "Aucun site de recettes compatible pour le moment.": "No compatible recipe websites are available right now.",
  "Lien Web de la recette": "Recipe website link",
  "Lire la recette": "Read recipe",
  "Voir la recette originale": "View original recipe",
  "🔗 Voir la recette originale": "🔗 View original recipe",
  "Ma mémoire alimentaire": "My food memory",
  "Apprends à Énergie les noms de tes aliments habituels et retrouve tes repas préférés.": "Teach Énergie the names of your usual foods and find your favorite meals.",
  "Repas favoris": "Favorite meals",
  "Crée un favori directement ici ou retrouve tes repas enregistrés.": "Create a favorite here or find meals you have already saved.",
  "＋ Créer un favori": "＋ Create a favorite",
  "+ Créer un favori": "+ Create a favorite",
  "Nouveau repas favori": "New favorite meal",
  "Nom du favori": "Favorite name",
  "Description du repas": "Meal description",
  "Importer une recette par URL": "Import a recipe from a URL",
  "🔗 Importer une recette par URL": "🔗 Import a recipe from a URL",
  "Calories (facultatif)": "Calories (optional)",
  "Les calories sont facultatives. Aucune estimation automatique n’est imposée.": "Calories are optional. No automatic estimate is required.",
  "Enregistrer le favori": "Save favorite",
  "Rechercher dans mes repas favoris…": "Search my favorite meals…",
  "Rechercher dans mes repas favoris...": "Search my favorite meals...",
  "Trier les repas favoris": "Sort favorite meals",
  "Nom A à Z": "Name A to Z",
  "Nom Z à A": "Name Z to A",
  "Plus utilisés": "Most used",
  "Plus récents": "Most recent",
  "Confidentialité et sauvegarde": "Privacy and backup",
  "Photos et sauvegardes": "Photos and backups",
  "Mes objectifs Énergie": "My Énergie goals",
  "Adapte Énergie à ce que tu souhaites suivre. Tu pourras changer tes choix à tout moment.": "Customize Énergie to what you want to track. You can change your choices at any time.",
  "Modifier mes objectifs": "Edit my goals",
  "En quoi souhaitez-vous qu'Énergie vous aide ?": "How would you like Énergie to help you?",
  "Choisis comment noter tes repas, puis ce que tu souhaites suivre.": "Choose how to log your meals and what you want to track.",
  "Qu'aimerais-tu suivre dans Énergie ? Plusieurs choix sont possibles.": "What would you like to track in Énergie? You can select more than one.",
  "Suivre mes calories": "Track my calories",
  "Avec la méthode de saisie de mon choix": "Using my preferred entry method",
  "Comment veux-tu renseigner tes calories ?": "How would you like to enter your calories?",
  "Je veux entrer les calories moi-même": "I want to enter calories myself",
  "Je veux utiliser l’IA pour estimer les calories": "I want to use AI to estimate calories",
  "Me proposer l’estimation par IA à chaque nouveau repas": "Offer an AI estimate for each new meal",
  "J’autorise l’envoi de la description de mes repas à Google Gemini lorsque je demande une estimation.": "I allow my meal descriptions to be sent to Google Gemini when I request an estimate.",
  "Ne pas inclure de renseignements médicaux personnels. Autorisation révocable dans le Profil.": "Do not include personal medical information. You can revoke permission in your Profile.",
  "Les calories restent modifiables manuellement. Aucune recherche n’est lancée sans appuyer sur le bouton.": "You can always edit calories manually. No search starts until you press the button.",
  "Comprendre mes raisons de manger": "Understand why I eat",
  "Faim, envies et émotions": "Hunger, cravings and emotions",
  "Observer mes ressentis": "Track how I feel",
  "Digestion, énergie et humeur": "Digestion, energy and mood",
  "Suivre mon poids": "Track my weight",
  "Retrouver mes mesures dans Observations": "Find my measurements in Observations",
  "Suivre ma glycémie": "Track my blood glucose",
  "Suivre mon activité physique": "Track my physical activity",
  "Pas et activités quotidiennes": "Steps and daily activities",
  "Les choix de poids, sommeil, hydratation et ressentis indiquent tes centres d'intérêt ; ils ne suppriment aucune donnée et ne modifient pas les autorisations de ton appareil.": "Your choices for weight, sleep, hydration and feelings reflect what interests you. They do not delete any data or change your device permissions.",
  "Tu peux modifier tes choix en tout temps au sommet du Profil.": "You can change your choices anytime at the top of your Profile.",
  "Enregistrer mes préférences": "Save my preferences",
  "Fermer le questionnaire": "Close questionnaire",
  "Plus tard": "Later",
  "Photos des repas": "Meal photos",
  "Jusqu’à 3 photos peuvent être ajoutées à un repas. Une photo ajoutée est conservée automatiquement; tu peux la retirer manuellement du repas si tu ne souhaites plus la garder.": "You can add up to 3 photos to a meal. Added photos are saved automatically, and you can remove them from the meal at any time.",
  "L’analyse par l’IA reste facultative et n’est lancée que lorsque tu choisis « Analyser avec l’IA ».": "AI analysis is optional and only starts when you choose “Analyze with AI”.",
  "Photo de profil": "Profile photo",
  "Tu décides si ta photo apparaît dans ton journal Énergie.": "You decide whether your photo appears in your Énergie journal.",
  "Désactivé par défaut. Sinon, seules tes initiales sont affichées.": "Off by default. Otherwise, only your initials are shown.",
  "Calories proposées · modifiables": "Suggested calories · editable",
  "Calories (facultatives)": "Calories (optional)",
  "Estimer avec l’IA": "Estimate with AI",
  "Voir la suggestion": "View suggestion",
  "💡 Voir la suggestion": "💡 View suggestion",
  "Ressentis après": "Feelings after",
  "Après le repas": "After the meal",
  "Pour une recherche de calories utile, décris exactement ce que tu as mangé : plat, sauce, accompagnements et portion (si connue).": "For a useful calorie search, describe exactly what you ate: dish, sauce, sides and portion (if known)."
});

  // ENERGIE_EN_RECIPES_2026_11_08 — imported recipe details and dynamic labels.
  Object.assign(en, {
    "Saisie libre": "Free entry",
    "Portions consommées": "Servings eaten",
    "Texte proposé (modifiable)": "Suggested text (editable)",
    "Aucune donnée disponible": "No data available",
    "Utiliser dans mon repas": "Use in my meal",
    "Utiliser dans mon favori": "Use in my favorite",
    "Calories (facultatif)": "Calories (optional)",
    "Suivre mon sommeil": "Track my sleep",
    "Suivre mon hydratation": "Track my hydration",
    "Rechercher dans mes repas favoris…": "Search my favorite meals…",
    "Photos des repas": "Meal photos",
    "Photo de profil": "Profile photo",
    "Nom A à Z": "Name A to Z",
    "Enregistrer cet aliment": "Save this food",
    "Repas favoris": "Favorite meals",
    "La recherche a échoué. Réessaie.": "The search failed. Please try again.",
    "Lire la recette": "Read recipe"
  });

  // ENERGIE_EN_AUDIT_2026_11_08 — labels from English profile and meal UI screenshots.
  Object.assign(en, {
  "Démonstrations": "Demos",
  "Profils et scénarios fictifs": "Fictional profiles and scenarios",
  "Repas et saisie": "Meals and logging",
  "Favoris et préférences de mes repas": "Meal favorites and preferences",
  "Suivi des calories": "Calorie tracking",
  "Estimation IA sur demande, avec possibilité de corriger les calories manuellement.": "On-demand AI estimates, with the option to manually correct calories.",
  "Calories saisies manuellement, sans recherche Google ni estimation IA.": "Calories entered manually, without Google Search or AI estimates.",
  "Ces préférences se modifient dans « Modifier mes objectifs ».": "You can change these preferences under “Edit my goals”.",
  "Recherche et estimation IA": "AI search and estimation",
  "Autoriser l’envoi des descriptions à Google Gemini": "Allow meal descriptions to be sent to Google Gemini",
  "Seulement lorsque tu appuies sur « Estimer avec l’IA ». Évite les renseignements médicaux personnels. Autorisation modifiable à tout moment.": "Only when you tap “Estimate with AI”. Avoid including personal medical information. You can change this permission at any time.",
  "Choisis comment les repas complétés s’affichent dans le Journal en mode sommaire.": "Choose how completed meals appear in the Journal's summary view.",
  "Active ou désactive les notifications sur ton appareil mobile.": "Turn notifications on or off on your mobile device.",
  "Nombre de gouttes affichées – 1 goutte d’eau = 500 ml d’eau": "Number of water drops shown – 1 drop = 500 ml of water",
  "Choisis les inconforts que tu souhaites voir lors de tes saisies.": "Choose which discomforts you want to see while logging.",
  "Saisie des repas": "Meal logging",
  "Décris librement tes repas. Si tu as choisi de suivre les calories, tu peux les saisir manuellement ou demander une estimation selon ta préférence.": "Describe your meals in your own words. If you track calories, you can enter them manually or request an estimate.",
  "Suggestions de favoris": "Favorite suggestions",
  "Proposer d’enregistrer mes nouveaux repas dans les favoris pour simplifier les prochaines saisies.": "Offer to save my new meals as favorites to make future logging easier.",
  "Effacer la saisie": "Clear entry",
  "+ boisson": "+ drink",
  "Calories (facultatives)": "Calories (optional)",
  "Estimer avec l’IA": "Estimate with AI",
  "✨ Estimer avec l’IA": "✨ Estimate with AI",
  "Mes objectifs Énergie": "My Énergie goals",
  "Modifier mes objectifs": "Edit my goals",
  "En quoi souhaitez-vous qu'Énergie vous aide ?": "How would you like Énergie to help you?",
  "Pourquoi Énergie ?": "Why Énergie?",
  "Repas favoris": "Favorite meals",
  "Journal sommaire": "Journal summary",
  "Objectif d'eau": "Water goal",
  "Photos des repas": "Meal photos",
  "Photo de profil": "Profile photo",
  "Inconforts à suivre": "Discomforts to track",
  "Suivre mes calories": "Track my calories",
  "Choisis comment noter tes repas, puis ce que tu souhaites suivre.": "Choose how to log your meals and what you want to track."
});

  // Favorite meal beverage fields.
  Object.assign(en, {
    "Boisson (facultatif)": "Drink (optional)",
    "Aucune boisson": "No drink"
  });

  // My Day: expandable meal and incomplete calorie totals.
  Object.assign(en, {
    "Afficher le repas complet": "Show full meal",
    "Réduire le repas": "Collapse meal",
    "Calories non renseignées": "Calories not entered",
    "cumul": "running total",
    "cumul partiel": "partial total"
  });

  // History summary labels.
  Object.assign(en, {
  "repas principaux": "main meals",
  "repas et collations": "meals and snacks",
  "fatigue moyenne": "average fatigue",
  "jours suivis": "days tracked",
  "favoris": "favorites",
  "sommeil moyen": "average sleep",
  "verres notés": "glasses logged",
  "Résumé de la journée": "Daily summary",
  "Ce résumé repose uniquement sur les données que tu as enregistrées.": "This summary is based only on the data you recorded.",
  "Cette journée contribue progressivement à mieux décrire tes habitudes.": "This day helps build a clearer picture of your habits over time."
});

  // Quick snacks and meal-completion badges.
  Object.assign(en, {
    "Calories (saisie manuelle facultative)": "Calories (optional manual entry)",
    "Repas noté": "Meal logged",
    "Repas enregistré": "Meal saved",
    "Ressenti après à venir": "After-meal feeling to come",
    "Scanner": "Scan",
    "Photo": "Photo",
    "Ex. 150": "e.g. 150"
  });

  // Updated Solo account deletion wording.
  Object.assign(en, { "Après ta confirmation, la suppression efface ton compte Énergie, les données qui lui sont associées, ses photos et les données associées. La copie locale sur cet appareil est effacée lorsque le serveur confirme la suppression. Cette action est irréversible : tu ne pourras pas récupérer ton compte ou ton journal dans Énergie. Exporte ton journal avant de continuer si tu souhaites en garder une copie.": "After you confirm, deletion removes your Énergie account, its associated data and photos. The local copy on this device is cleared once the server confirms deletion. This action is irreversible: you will not be able to recover your account or journal in Énergie. Export your journal before continuing if you want to keep a copy." });

  // Blood glucose, activity, meal reasons and autosave notices.
  Object.assign(en, {
  "Après": "After",
  "Ajouter une mesure supplémentaire": "Add another measurement",
  "Aucune activité notée": "No activity logged",
  "Ouvrir les activités": "Open activities",
  "Ajouter une": "Add an",
  "Facultatif · plusieurs réponses possibles": "Optional · multiple answers allowed",
  "Il n’y a pas de bonne ou de mauvaise réponse. Choisis simplement ce qui correspond à ce moment.": "There is no right or wrong answer. Just choose what fits this moment.",
  "J’avais faim": "I was hungry",
  "C’était l’heure de manger": "It was time to eat",
  "Je m’ennuyais": "I was bored",
  "Par gourmandise": "For pleasure",
  "Autre raison": "Other reason",
  "énergie, activité, émotion, moment social, etc.": "energy, activity, emotions, social occasion, etc.",
  "Sauvegarde automatique active": "Autosave is on",
  "Brouillon restauré ✓": "Draft restored ✓",
  "Synchronisation…": "Syncing…",
  "Sauvegardé ✓": "Saved ✓",
  "Sauvegarde à reprendre": "Save needs retry",
  "Calories (saisie manuelle facultative)": "Calories (optional manual entry)"
});

  // ENERGIE_EN_COMPLETION_2026_10_19 — specific labels that the initial dictionary missed.
  Object.assign(en, {
    "Ressentis": "Feelings",
    "Pas aujourd'hui": "Not today",
    "Pas aujourd’hui": "Not today",
    "Que veux-tu noter?": "What would you like to log?",
    "Que veux-tu noter ?": "What would you like to log?",
    "Calories de la journée": "Daily calories",
    "Calories de la journée et cible calorique": "Daily calories and target",
    "Activité saisie": "Activity logged",
    "Boisson": "Drink",
    "Boissons et hydratation": "Drinks and hydration",
    "Ajouter une boisson": "Add a drink",
    "Ajouter la boisson": "Add drink",
    "Add la boisson": "Add drink",
    "+ Boisson": "+ Drink",
    "Quantité (ml)": "Amount (ml)",
    "Les boissons sont conservées avec leur heure afin de pouvoir comparer plus tard les habitudes et le sommeil. Une association observée ne prouve pas une cause.": "Drinks are saved with their time so you can compare habits and sleep later. An observed association does not prove causation.",
    "Filter": "Filter",
    "Filtrer": "Filter",
    "repas et collations": "meals and snacks",
    "Ce qu’Énergie apprend sur toi": "What Énergie is learning about you",
    "Avec les données recueillies, Énergie fait ressortir des habitudes possibles, sans diagnostic et sans prétendre expliquer les causes.": "Using your logged data, Énergie highlights possible patterns without diagnosing or claiming to explain their causes.",
    "Tableau intelligent": "Smart dashboard",
    "EXPLORER MON HISTORIQUE": "EXPLORE MY HISTORY",
    "Explorer mon historique": "Explore my history",
    "Mon espace personnel": "My personal space",
    "Espace professionnel": "Professional space",
    "Espace professionnel · Bêta": "Professional space · Beta",
    "Choisir un client": "Choose a client",
    "Mes clients": "My clients",
    "Choisis un client pour ouvrir son suivi.": "Choose a client to open their record.",
    "Plan de suivi personnalisé": "Personalized tracking plan",
    "Suivi professionnel": "Professional follow-up",
    "Profil et préférences": "Profile and preferences",
    "À propos de moi": "About me",
    "À propos": "About",
    "Marche": "Walking",
    "Course": "Running",
    "Vélo": "Cycling",
    "Musculation": "Strength training",
    "Yoga": "Yoga",
    "Natation": "Swimming",
    "Aquabike": "Aqua cycling",
    "Aquagym": "Water aerobics",
    "Randonnée": "Hiking",
    "Pilates": "Pilates",
    "Danse": "Dancing",
    "Elliptique": "Elliptical",
    "Rameur": "Rowing",
    "Tennis": "Tennis",
    "Badminton": "Badminton",
    "Soccer": "Soccer",
    "Hockey": "Hockey",
    "Pickleball": "Pickleball",
    "Volleyball": "Volleyball",
    "Ski de fond": "Cross-country skiing",
    "Patinage": "Skating",
    "Escaliers": "Stairs",
    "HIIT": "HIIT",
    "Étirements": "Stretching",
    "Autre": "Other",
    "Eau": "Water",
    "Eau pétillante": "Sparkling water",
    "Café": "Coffee",
    "Café latté": "Latte",
    "Cappuccino": "Cappuccino",
    "Thé": "Tea",
    "Tisane": "Herbal tea",
    "Chocolat chaud": "Hot chocolate",
    "Jus de fruits": "Fruit juice",
    "Smoothie": "Smoothie",
    "Lait": "Milk",
    "Boisson gazeuse": "Soft drink",
    "Boisson énergisante": "Energy drink",
    "Bière": "Beer",
    "Vin": "Wine",
    "Spiritueux": "Spirits",
    "Pas": "Steps",
    "Hydratation": "Hydration",
    "Sommeil": "Sleep",
    "Activité": "Activity",
    "Poids": "Weight",
    "Historique": "History",
    "Observations": "Insights",
    "Mon journal": "My journal",
    "Journal": "Journal",
    "Calories disponibles pour 2 des 3 entrées saisies · total partiel.": "Calories available for 2 of 3 logged entries · partial total.",
  });
  // Remaining sport names in the activity picker (values remain in French in storage).
  Object.assign(en, {
  "Golf": "Golf",
  "Kickboxing": "Kickboxing",
  "Plongée sous-marine": "Scuba diving",
  "Racquetball": "Racquetball",
  "Rugby": "Rugby",
  "Snowboard": "Snowboarding",
  "Softball": "Softball",
  "Sports aquatiques": "Water sports",
  "Sports de disque": "Disc sports",
  "Sports de neige": "Snow sports",
  "Sports de pagaie": "Paddle sports",
  "Sports de surf": "Surf sports",
  "Squash": "Squash",
  "Step": "Step aerobics",
  "Tai-chi": "Tai chi",
  "Tennis de table": "Table tennis",
  "Triathlon": "Triathlon",
  "Voile": "Sailing",
  "Water-polo": "Water polo"
});
  // English UI audit — drinks, steps, activities, snacks and professional workspace.
  Object.assign(en, {
    "Type de boisson": "Beverage type",
    "Activité quotidienne": "Daily activity",
    "Nombre de pas": "Step count",
    "Objectif de cette journée": "Today's goal",
    "Pas effectués": "Steps taken",
    "Pour l’instant, inscris le total indiqué par ton téléphone ou ta montre. Plus tard, Apple Santé pourra le remplir automatiquement.": "For now, enter the total shown on your phone or watch. Apple Health may fill it in automatically later.",
    "Enregistrer les pas": "Save steps",
    "Pas aujourd'hui": "No steps today",
    "Pas aujourd’hui": "No steps today",
    "Not Today": "No steps today",
    "Not today": "No steps today",
    "Rechercher un sport…": "Search for a sport…",
    "Rechercher une activité": "Search for an activity",
    "Type d’activité": "Activity type",
    "Durée de l’activité en minutes": "Activity duration in minutes",
    "Estimation indicative selon l’activité, la durée et l’intensité.": "An estimate based on the activity, duration and intensity.",
    "Ajouter rapidement": "Quick add",
    "Add rapidement": "Quick add",
    "Ajouter la collation": "Add snack",
    "Add la collation": "Add snack",
    "Aujourd’hui": "Today",
    "Ex. pomme et quelques amandes": "e.g. an apple and a few almonds",
    "La photo est ajoutée sans analyse. L’IA est facultative.": "The photo is added without analysis. AI is optional.",
    "Tout retirer": "Remove all",
    "ou reprendre une collation": "or choose a previous snack",
    "Collations récentes": "Recent snacks",
    "Sélectionne une collation que tu reprends souvent": "Choose a snack you often have",
    "Ajouter cette collation": "Add this snack",
    "plus d’options": "more options",
    "＋ Ajouter avec les ressentis et les détails": "＋ Add with feelings and details",
    "Ajouter avec les ressentis et les détails": "Add with feelings and details",
    "Mes collations": "My snacks",
    "Marche Modérée": "Moderate walking",
    "Marche · Modérée": "Moderate walking",
    "Marche modérée": "Moderate walking",
    "Tir à l’arc": "Archery",
    "Athlétisme": "Track and field",
    "Barre": "Barre",
    "Baseball": "Baseball",
    "Basketball": "Basketball",
    "Bowling": "Bowling",
    "Boxe": "Boxing",
    "Cardio mixte": "Mixed cardio",
    "Corde à sauter": "Jump rope",
    "Corps et esprit": "Mind-body exercise",
    "Cricket": "Cricket",
    "Cross-training": "Cross-training",
    "Curling": "Curling",
    "Danse cardio": "Cardio dance",
    "Danse sociale": "Social dancing",
    "Escalade": "Climbing",
    "Escrime": "Fencing",
    "Fitness aquatique": "Aqua fitness",
    "Football américain": "American football",
    "Football australien": "Australian rules football",
    "Gymnastique": "Gymnastics",
    "Handball": "Handball",
    "Jeu vidéo actif": "Active video games",
    "Lacrosse": "Lacrosse",
    "Lutte": "Wrestling",
    "Arts martiaux": "Martial arts",
    "Musculation fonctionnelle": "Functional strength training",
    "Pêche": "Fishing",
    "Cardio": "Cardio",
    "Ski alpin": "Downhill skiing",
    "Ski de randonnée": "Ski touring",
    "Planche à neige": "Snowboarding",
    "Vélo stationnaire": "Stationary cycling",
    "Course sur tapis": "Treadmill running",
    "Marche sur tapis": "Treadmill walking",
    "Marche rapide": "Brisk walking",
    "Espace professionnel · Bêta": "Professional workspace · Beta",
    "Espace professionnel · Démo": "Professional workspace · Demo",
    "Bêta privée": "Private beta",
    "Bêta": "Beta",
    "Mode professionnel": "Professional mode",
    "Lier mon suivi à un professionnel": "Link my records to a professional",
    "Ton compte peut passer du journal personnel à l’espace professionnel sans changer de connexion.": "You can switch between your personal journal and professional workspace without signing in again.",
    "Choisis un client pour ouvrir son suivi.": "Choose a client to open their record.",
    "Aucun client n’est encore lié à ton compte.": "No clients are linked to your account yet.",
    "Clients, invitations et scénarios de démonstration": "Clients, invitations and demo scenarios",
    "Mon profil personnel": "My personal profile",
    "Avec mes clients": "With my clients",
    "Utiliser Énergie dans mes suivis professionnels.": "Use Énergie with my clients.",
    "Sélectionne le client à consulter.": "Select the client you want to view.",
    "Les notes privées et partagées sont visibles dans cet espace professionnel.": "Private and shared notes are visible in this professional workspace.",
    "Retirer le lien": "Unlink",
    "Envoyer une invitation": "Send invitation",
    "Inviter un client": "Invite a client",
    "Code d’invitation": "Invitation code",
    "En attente": "Pending",
    "Lien actif": "Active link",
    "Mes clients": "My clients",
  });
  // Web localization refinements for Journal and professional profile.
  Object.assign(en, {
    "Vérifie toujours la description proposée.": "Always verify the suggested description.",
    "Aucune collation notée": "No snacks logged",
    "Aucune collation enregistrée.": "No snacks saved yet.",
    "Enregistrer comme activité favorite": "Save as a favorite activity",
    "Terminer": "Done",
    "Sauvegardé": "Saved",
    "Sauvegardé ✓": "Saved ✓",
    "Sauvegarde à reprendre": "Save failed. Try again.",
    "Marche": "Walking",
    "Modérée": "Moderate",
    "Aujourd’hui, mes pas": "Today's steps",
    "Mes pas aujourd’hui": "Today's steps",
    "Pas aujourd’hui": "No steps today",
    "Nombre de pas aujourd’hui": "Today's steps",
    "Nom": "Name",
    "Ma photo de profil": "My profile photo",
    "Edit ma photo": "Edit my photo",
    "Modifier ma photo": "Edit my photo",
    "Tu utilises Énergie depuis": "You've been using Énergie since",
    "Espaces": "Spaces",
    "Mon espace personnel": "My personal space",
    "Espace professionnel": "Professional workspace",
    "Connexion Apple": "Apple sign-in",
    "Ton identifiant Apple est associé à ce compte Énergie.": "Your Apple ID is linked to this Énergie account.",
    "client lié": "linked client",
    "clients liés": "linked clients",
    "invitation en attente": "pending invitation",
    "invitations en attente": "pending invitations",
    "Envoyer une nouvelle invitation par courriel": "Send a new invitation by email",
    "Consulter mes clients": "View my clients",
    "Ouvrir un dossier": "Open a client record",
    "Laboratoire Énergie": "Énergie lab",
    "LABORATOIRE ÉNERGIE": "ÉNERGIE LAB",
    "Scénarios dynamiques": "Dynamic scenarios",
    "60 jours fictifs pour explorer les Observations": "60 simulated days to explore Insights",
    "Scénario surprise": "Surprise scenario",
    "Produits laitiers → inconfort digestif": "Dairy → digestive discomfort",
    "Soya → inconfort digestif": "Soy → digestive discomfort",
    "Aliments avec gluten → inconfort digestif": "Gluten-containing foods → digestive discomfort",
    "Alimentation": "Food",
    "Tester": "Try",
    "scénarios": "scenarios",
    "scénario": "scenario",
    "Mode professionnel": "Professional mode",
    "Bêta privée": "Private beta",
    "Bêta réservée aux comptes explicitement autorisés dans Supabase.": "",
    "Ma photo": "My photo",
    "Supprimer ma photo": "Delete my photo",
    "Éditer ma photo": "Edit my photo",
  });
  // Remaining laboratory and dynamic controls.
  Object.assign(en, {
  "Dernière fois": "Last time",
  "Enregistrer comme activité favorite": "Save as a favorite activity",
  "⭐ Enregistrer comme activité favorite": "⭐ Save as a favorite activity",
  "Scénario surprise": "Surprise scenario",
  "🎲 Scénario surprise": "🎲 Surprise scenario",
  "Légumineuses → ballonnements": "Legumes → bloating",
  "Aliments frits → lourdeur digestive": "Fried foods → digestive heaviness",
  "Aliments épicés → inconfort": "Spicy foods → discomfort",
  "Fibres + hydratation → amélioration progressive": "Fiber + hydration → gradual improvement",
  "Caféine tardive → sommeil moins favorable": "Late caffeine → poorer sleep",
  "Nuit courte → fatigue le lendemain": "Short sleep → next-day fatigue",
  "Journées actives → meilleur ressenti": "Active days → better wellbeing",
  "Aliments avec gluten → inconfort": "Gluten-containing foods → discomfort",
  "Évolution": "Progress",
  "Activité": "Activity",
  "Dernière fois ·": "Last time ·",
  "Envoyer une nouvelle invitation par courriel": "Send a new invitation by email"
});
  // Personal profile and summary localization.
  Object.assign(en, {
  "Tout est facultatif. Si tu actives la balance énergétique, l’âge, le sexe, la taille et le poids servent seulement à estimer la dépense quotidienne — jamais à fixer un objectif.": "Everything is optional. If you enable energy balance, age, sex, height and weight are used only to estimate daily energy expenditure — never to set a target.",
  "Âge": "Age",
  "Âge en années": "Age in years",
  "Sexe": "Sex",
  "Taille": "Height",
  "Taille en centimètres": "Height in centimeters",
  "Je souhaite le renseigner": "I want to provide this",
  "Non renseigné": "Not provided",
  "Je préfère ne pas répondre": "I prefer not to answer",
  "Masculin": "Male",
  "Féminin": "Female",
  "Autre": "Other",
  "Dernière mesure": "Latest measurement",
  "Date de la mesure": "Measurement date",
  "Aucune mesure enregistrée.": "No measurements recorded.",
  "Ex. 42": "e.g. 42",
  "Ex. 175": "e.g. 175",
  "Ajouter": "Add",
  "Dernière fois": "Last time"
});
  // Physiological context localization.
  Object.assign(en, {
  "Contexte physiologique": "Physiological context",
  "Cycle, grossesse ou ménopause · facultatif": "Cycle, pregnancy or menopause · optional",
  "Ces renseignements sensibles restent facultatifs. Ils sont enregistrés avec ton profil, mais ne modifient pas encore les analyses.": "This sensitive information is optional. It is saved with your profile but does not currently affect the analyses.",
  "Contexte à prendre en compte": "Context to consider",
  "Cycle menstruel": "Menstrual cycle",
  "Grossesse": "Pregnancy",
  "Ménopause": "Menopause",
  "Non activé": "Not enabled",
  "Aucun": "None",
  "Début des dernières menstruations": "First day of last menstrual period",
  "Cette date servira éventuellement à comparer des périodes semblables, sans attribuer automatiquement un ressenti au cycle.": "This date may eventually help compare similar periods without automatically attributing feelings to the menstrual cycle.",
  "Date prévue d’accouchement": "Estimated due date",
  "(facultative)": "(optional)",
  "Cette information servira éventuellement à situer le contexte. Énergie ne remplace pas le suivi médical.": "This information may eventually provide additional context. Énergie does not replace medical care.",
  "La ménopause est notée comme contexte personnel. Ce choix ne déclenche aucun diagnostic ni aucune modification automatique des observations.": "Menopause is recorded as personal context. This choice does not trigger a diagnosis or automatically change your insights.",
  "Aucun contexte physiologique n’est utilisé.": "No physiological context is in use.",
  "🔒 Énergie ne tente jamais de déduire une grossesse, un cycle ou une ménopause à partir des repas et ressentis.": "🔒 Énergie never attempts to infer pregnancy, a menstrual cycle or menopause from meals or feelings.",
  "Énergie ne tente jamais de déduire une grossesse, un cycle ou une ménopause à partir des repas et ressentis.": "Énergie never attempts to infer pregnancy, a menstrual cycle or menopause from meals or feelings."
});
  // Web profile settings: help, pilot, meal entry, calorie targets, steps, privacy.
  Object.assign(en, {
  "Découvrir Énergie": "Discover Énergie",
  "Information notice": "Information notice",
  "Message d’information": "Information notice",
  "Revoir les limites et l’utilisation prévue de l’application": "Review the app’s limitations and intended use",
  "Afficher": "Show",
  "Un petit tour des principales fonctions de l’application.": "A quick tour of the app’s main features.",
  "Voir le guide": "View the guide",
  "Mode pilote": "Pilot mode",
  "Active un lien discret dans Énergie pour transmettre rapidement une suggestion, un bogue ou un autre commentaire pendant le projet pilote.": "Enable a discreet link in Énergie to quickly send a suggestion, bug report or other feedback during the pilot.",
  "Activer le mode pilote": "Enable pilot mode",
  "Le contexte technique est ajouté automatiquement, jamais le contenu de ton journal.": "Technical context is added automatically, never the contents of your journal.",
  "Énergie sur vos autres appareils": "Énergie on your other devices",
  "Partage le lien de la version Web d’Énergie.": "Share the link to Énergie’s Web version.",
  "Copier le lien": "Copy link",
  "Partager": "Share",
  "Repas et saisie": "Meals & entry",
  "FCÉN, Ciqual, favoris et façon de noter mes repas": "CNF, Ciqual, favorites and meal logging methods",
  "Favoris, méthodes de saisie et options des repas": "Favorites, entry methods and meal options",
  "Calories et objectifs": "Calories & targets",
  "Affichage, estimations et cible calorique": "Display, estimates and calorie target",
  "Suivi quotidien": "Daily tracking",
  "Hydratation, pas, Santé, ressentis et suppléments": "Hydration, steps, Health, feelings and supplements",
  "Confidentialité et partage": "Privacy & sharing",
  "Photos, accès professionnel et sauvegarde": "Photos, professional access and backup",
  "Guide, informations et scénarios de démonstration": "Guide, information and demo scenarios",
  "Affichage des calories": "Calorie display",
  "Masquer toutes les calories": "Hide all calories",
  "Masque les calories, les cibles et les graphiques dans le Journal, les repas et les activités. Les valeurs enregistrées sont conservées.": "Hide calories, targets and charts in Journal, meals and activities. Saved values are kept.",
  "Optionnel · utile surtout pour suivre une tendance de déficit ou de surplus calorique.": "Optional · especially useful for following a calorie deficit or surplus trend.",
  "Afficher mon déficit calorique estimé": "Show my estimated calorie deficit",
  "Ajoute un graphique sous « Calories par jour » dans Observations": "Adds a chart below Daily calories in Insights",
  "Afficher ma cible calorique": "Show my calorie target",
  "Transforme « Calories de la journée » en jauge visuelle et l’affiche aussi pendant la saisie des repas": "Turns Daily calories into a visual gauge, also displayed when logging meals",
  "Comment veux-tu définir ta cible?": "How would you like to set your target?",
  "Choisis simplement l’option qui te convient. Tu pourras la changer en tout temps.": "Choose the option that works for you. You can change it anytime.",
  "Méthode de cible calorique": "Calorie target method",
  "Calcul Énergie": "Énergie estimate",
  "Selon ton profil, tes activités et le déficit choisi.": "Based on your profile, activities and selected deficit.",
  "Cible fixe": "Fixed target",
  "Une valeur précise, par exemple celle donnée par ta nutritionniste.": "A specific value, such as one provided by your dietitian.",
  "Déficit quotidien visé": "Target daily deficit",
  "Utilisé seulement lorsque la cible est calculée par Énergie": "Only used when Énergie calculates the target",
  "Cible calorique quotidienne": "Daily calorie target",
  "Ex. : valeur recommandée par ta nutritionniste": "e.g. a value recommended by your dietitian",
  "Comment ça fonctionne": "How it works",
  "Calculée par Énergie :": "Calculated by Énergie:",
  "la jauge utilise directement la valeur saisie et ne change pas avec les activités.": "the gauge uses the entered value and does not change with activities.",
  "Suivi des pas": "Step tracking",
  "Affiche les pas dans le Journal et leur progression dans Observations.": "Show steps in Journal and their progress in Insights.",
  "Suivre mes pas": "Track my steps",
  "Tu peux masquer ce suivi sans supprimer ton historique": "You can hide step tracking without deleting your history",
  "Objectif quotidien": "Daily goal",
  "Utilisé pour les nouvelles journées seulement": "Only used for new days",
  "Saisie guidée FCÉN / Ciqual": "Guided CNF / Ciqual entry",
  "Choisis si le lien de saisie guidée apparaît dans le repas. Le FCÉN est proposé en français Canada et en anglais; Ciqual en français France. Les deux bases restent utilisées pour la reconnaissance des aliments.": "Choose whether guided entry appears when logging meals. CNF is offered in Canadian French and English; Ciqual in French for France. Both databases remain available for food recognition.",
  "Afficher la saisie guidée FCÉN": "Show guided CNF entry",
  "Afficher la saisie guidée Ciqual": "Show guided Ciqual entry",
  "Rendre la saisie guidée obligatoire": "Require guided entry",
  "Lorsque le lien est affiché, ajoute les aliments avec la saisie guidée plutôt qu’en tapant une description libre.": "When enabled, add foods using guided entry instead of typing a free-form description.",
  "Raisons de manger": "Reasons for eating",
  "La question « Qu’est-ce qui t’a amené à manger? » est facultative. Tu peux la masquer pour alléger la saisie des repas.": "The question “What led you to eat?” is optional. You can hide it to simplify meal logging.",
  "Afficher « Qu’est-ce qui t’a amené à manger? »": "Show “What led you to eat?”",
  "Si elle est masquée, la carte correspondante n’apparaît pas non plus dans Observations": "If hidden, the corresponding card will also be hidden in Insights",
  "Photos des repas": "Meal photos",
  "Aucune donnée n’est partagée automatiquement. Tu gardes le contrôle de ton journal en tout temps.": "No data is shared automatically. You remain in control of your journal at all times.",
  "Sauvegarde": "Backup",
  "Sauvegarde en ligne": "Online backup",
  "Partager mes photos avec mon professionnel": "Share my photos with my professional",
  "Mode de saisie": "Entry method",
  "Mes favoris": "My favorites",
  "Pas": "Steps"
});
  // Feedback dialog, profile privacy, calories and daily tracking.
  Object.assign(en, {
  "Partager un commentaire": "Send feedback",
  "Choisis ce qui correspond le mieux. Le contexte technique est ajouté automatiquement, sans le contenu de ton journal.": "Choose the option that fits best. Technical context is included automatically, never your journal contents.",
  "Soumettre une suggestion": "Submit a suggestion",
  "Signaler un bogue": "Report a bug",
  "Votre commentaire": "Your feedback",
  "Décris ce que tu as remarqué, ce que tu essayais de faire ou ce qui pourrait être amélioré…": "Describe what you noticed, what you were trying to do, or what could be improved…",
  "Pièce jointe": "Attachment",
  "(facultatif · max. 10 Mo)": "(optional · max. 10 MB)",
  "Avant d’ajouter une capture ou un document, vérifie qu’il ne contient pas d’information personnelle que tu ne souhaites pas transmettre.": "Before attaching a screenshot or document, make sure it contains no personal information you don't wish to share.",
  "Contexte transmis automatiquement": "Automatically included context",
  "Envoyer": "Send",
  "Suggestion / bogue": "Suggestion / bug",
  "Signaler une suggestion, un bogue ou un autre commentaire": "Send a suggestion, bug report or other feedback",
  "Suivi des pas": "Step tracking",
  "pas": "steps",
  "Les ressentis sont la base des observations d’Énergie. Les noter après les repas aide à comparer ce qui change réellement dans le temps.": "Feelings are central to Énergie’s insights. Recording them after meals helps compare changes over time.",
  "Ressentis positifs": "Positive feelings",
  "Inconforts à suivre": "Discomforts to track",
  "Calculée par Énergie :": "Calculated by Énergie:",
  "dépense ≈ métabolisme de repos (Mifflin-St Jeor) × 1,2 + activités; le 🎯 représente le déficit choisi.": "expenditure ≈ resting metabolism (Mifflin-St Jeor) × 1.2 + activities; 🎯 indicates your chosen deficit.",
  "Cible fixe :": "Fixed target:",
  "Le graphique « Déficit / surplus calorique » dans Observations conserve toujours son calcul actuel, peu importe la méthode choisie pour la jauge.": "The “Calorie deficit / surplus” chart in Insights keeps its current calculation regardless of the gauge method.",
  "Photo de profil": "Profile photo",
  "Tu décides où ta photo apparaît. Les deux autorisations sont indépendantes.": "You decide where your photo appears. The two permissions are independent.",
  "Afficher ma photo": "Show my photo",
  "Dans l’en-tête de mon journal Énergie.": "In my Énergie journal header.",
  "Autoriser mes professionnels à voir ma photo": "Allow my professionals to see my photo",
  "Dans leur liste de clients et le bandeau de ton dossier, uniquement si le partage est actif.": "In their client list and your record header, only when sharing is enabled.",
  "Désactivés par défaut. Sinon, seules tes initiales sont affichées.": "Off by default. Otherwise, only your initials are shown.",
  "Jusqu’à 3 photos peuvent être ajoutées à un repas. Une photo ajoutée est conservée automatiquement; tu peux la retirer manuellement du repas si tu ne souhaites plus la garder.": "You can add up to 3 photos to a meal. Photos are saved automatically and can be removed from the meal at any time.",
  "Autorisation distincte, utilisée lorsqu’un professionnel sera lié à ton compte.": "Separate permission, used when a professional is linked to your account.",
  "L’analyse par l’IA reste facultative et n’est lancée que lorsque tu choisis « Analyser avec l’IA ».": "AI analysis is optional and only starts when you choose “Analyze with AI”.",
  "Données et sauvegarde": "Data & backup",
  "Options avancées": "Advanced options",
  "Copie locale": "Local copy",
  "Ces outils ne sont pas nécessaires au fonctionnement normal d’Énergie. Ils servent surtout à conserver ou transférer manuellement une copie complète du journal.": "These tools are not needed for normal Énergie use. They help you manually save or transfer a complete copy of your journal."
});
  // Final Web settings localization before iOS sync.
  Object.assign(en, {
  "Journal sommaire": "Journal summary",
  "Choisis comment les repas complétés s’affichent dans le Journal en mode sommaire.": "Choose how completed meals appear in the Journal's Summary view.",
  "Masquer les repas complétés": "Hide completed meals",
  "Un repas disparaît du sommaire lorsqu’il contient le repas, le ressenti avant et le ressenti après. La carte Collation reste toujours visible.": "A meal disappears from Summary once it has a meal entry and both before- and after-meal feelings. The Snack card always remains visible.",
  "Suivi des pas": "Step tracking",
  "Ambiance saisonnière": "Seasonal theme",
  "Photo de profil": "Profile photo"
});
  // Meals and entry localization.
  Object.assign(en, {
  "Calories estimées, sans objectif": "Estimated calories, no target",
  "Seul le total calorique est affiché en haut du Journal, avec sa tendance dans Observations. Les autres chiffres nutritionnels restent masqués.": "Only total calories appear at the top of Journal, with the trend in Insights. Other nutrition figures remain hidden.",
  "Éléments reconnus": "Recognized items",
  "Cette petite carte résume ce qu’Énergie reconnaît dans la description du repas. Tu peux la masquer pour alléger la saisie sans désactiver l’analyse du repas ni les estimations nutritionnelles.": "This card summarizes what Énergie recognizes in a meal description. You can hide it without disabling meal analysis or nutrition estimates.",
  "Afficher « Éléments reconnus »": "Show “Recognized items”",
  "Affiche la carte sous la description du repas": "Show the card below the meal description",
  "Source des données nutritionnelles": "Nutrition data sources",
  "Énergie reconnaît les aliments avec deux bases officielles. Tu peux afficher ou masquer leur lien de saisie guidée dans les réglages FCÉN / Ciqual. L’ordre de recherche dépend de la langue :": "Énergie recognizes food using two official databases. Guided-entry links can be shown or hidden in CNF / Ciqual settings. Search order depends on language:",
  "source prioritaire pour le français du Canada.": "primary source for Canadian French and English.",
  "source prioritaire pour le français de France.": "primary source for French (France).",
  "source de secours lorsqu’aucune correspondance suffisamment fiable n’est trouvée dans le FCÉN.": "fallback when no sufficiently reliable match is found in CNF.",
  "source de secours lorsqu’aucune correspondance suffisamment fiable n’est trouvée dans Ciqual.": "fallback when no sufficiently reliable match is found in Ciqual.",
  "Les valeurs de référence sont ensuite adaptées aux quantités réellement renseignées ou estimées dans le repas.": "Reference values are adjusted to quantities entered or estimated in the meal.",
  "Pour les produits scannés, les données de l’étiquette peuvent provenir d’Open Food Facts lorsqu’elles sont disponibles. Les recettes, les marques et les méthodes de préparation peuvent faire varier les valeurs réelles.": "For scanned products, label data may come from Open Food Facts where available. Actual values vary with recipe, brand and preparation.",
  "Planification des repas": "Meal planning",
  "Optionnel · utile si tu souhaites préparer ton journal à l’avance.": "Optional · useful for planning your journal ahead.",
  "Permettre la saisie de repas à l’avance": "Allow meals to be logged in advance",
  "Autorise la navigation et la saisie jusqu’à 2 jours dans le futur. Cette limite est fixe à 2 jours.": "Allows navigating and logging meals up to 2 days ahead. The limit is fixed at 2 days.",
  "Les repas planifiés restent enregistrés, mais ne participent pas aux Observations ni à l’apprentissage d’Énergie avant la date prévue.": "Planned meals remain saved but do not contribute to Insights or Énergie's learning until their scheduled date.",
  "Raisons de manger": "Reasons for eating"
});
  // Optional manual glucose tracking.
  Object.assign(en, {
  "Suivi de la glycémie": "Blood glucose tracking",
  "Mesures manuelles en mmol/L. Aucune interprétation médicale automatique.": "Manual readings in mmol/L. No automatic medical interpretation.",
  "Activer le suivi de la glycémie": "Enable blood glucose tracking",
  "Saisie libre": "Free entry",
  "Heures fixes": "Scheduled times",
  "Mesures par jour": "Readings per day",
  "Mesure": "Reading",
  "Heures enregistrées pour de futurs rappels. Les notifications automatiques ne sont pas encore activées.": "Times are saved for future reminders. Automatic notifications are not enabled yet.",
  "Glycémie": "Blood glucose",
  "Valeur (mmol/L)": "Value (mmol/L)",
  "Heure": "Time",
  "Contexte": "Context",
  "À jeun": "Fasting",
  "Avant un repas": "Before a meal",
  "Après un repas": "After a meal",
  "Au coucher": "At bedtime",
  "Autre": "Other",
  "Enregistrer la mesure": "Save reading",
  "Retirer": "Remove",
  "Entre une mesure valide en mmol/L.": "Enter a valid reading in mmol/L."
});
  Object.assign(en, {
  "Délai après le début du repas": "Delay after meal start",
  "Repas concernés": "Meals to include",
  "Le délai est calculé à partir de l’heure de début du repas enregistrée dans le Journal. Les notifications automatiques ne sont pas encore activées.": "The delay is calculated from the meal start time recorded in Journal. Automatic notifications are not enabled yet."
});
  const translate=s=>dict[s]||s;
  window.ENERGIE_I18N={locale,t:translateString,translateDOM:root=>translateDOM(root)};
  window.t=translateString;
  const nativeAlert=window.alert.bind(window),nativeConfirm=window.confirm.bind(window),nativePrompt=window.prompt.bind(window);
  window.alert=message=>nativeAlert(translateString(String(message)));
  window.confirm=message=>nativeConfirm(translateString(String(message)));
  window.prompt=(message,defaultValue)=>nativePrompt(translateString(String(message)),defaultValue);

  const NativeDTF=Intl.DateTimeFormat;
  Intl.DateTimeFormat=function(loc,opts){return new NativeDTF(loc==='fr-CA'?locale:loc,opts)};
  Intl.DateTimeFormat.prototype=NativeDTF.prototype;
  const nativeDate=Date.prototype.toLocaleDateString;
  Date.prototype.toLocaleDateString=function(loc,opts){return nativeDate.call(this,loc==='fr-CA'?locale:loc,opts)};

  // Observations: cards, expanded explanations, glucose and weight insights.
  Object.assign(en, {
  "Explorer mon historique": "Explore my history",
  "Je remarque que…": "I've noticed that…",
  "Recherche libre": "Free exploration",
  "Ouvre une question. Énergie compare les repas, le sommeil, l’hydratation, l’activité, les pas et leurs combinaisons pour faire ressortir les pistes les plus pertinentes.": "Choose a question. Énergie compares meals, sleep, hydration, activity, steps and their combinations to highlight potentially relevant patterns.",
  "Du": "From",
  "Au": "To",
  "Toute la période": "All dates",
  "Effacer la date de début": "Clear start date",
  "Effacer la date de fin": "Clear end date",
  "Effacer la date": "Clear date",
  "Je me sens bien lorsque…": "I feel good when…",
  "Je me sens moins bien lorsque…": "I feel worse when…",
  "Touchez pour explorer": "Tap to explore",
  "Aucune piste assez solide pour l’instant": "Not enough evidence of a pattern yet",
  "Pas encore assez de répétitions": "Not enough repeated observations yet",
  "Énergie a besoin d’au moins quelques journées comparables avant de faire ressortir ce type de piste. Continue simplement ton journal.": "Énergie needs a few comparable days before it can highlight this kind of pattern. Keep logging your days.",
  "Analyse exploratoire sur un maximum de 180 jours. Les associations affichées ne prouvent pas un lien de cause à effet.": "Exploratory analysis of up to 180 days. The associations shown do not establish causation.",
  "Exploration temporairement indisponible": "Exploration temporarily unavailable",
  "Je n’arrive pas à analyser cette partie du journal": "I couldn't analyze this part of your journal",
  "La carte reste disponible. Aucune donnée n’a été modifiée; refermez-la puis réessayez.": "This card is still available. No data was changed. Close it and try again.",
  "Tendance forte": "Strong pattern",
  "Tendance intéressante": "Interesting pattern",
  "Piste à explorer": "Worth exploring",
  "Un meilleur ressenti": "Feeling better",
  "Un ressenti moins favorable": "Feeling worse",
  "Pourquoi Énergie me montre ceci ?": "Why is Énergie showing this?",
  "Énergie affiche cette piste parce qu’elle revient plusieurs fois et que l’écart avec les autres journées dépasse son seuil exploratoire. C’est une association dans ton historique, pas une preuve de cause à effet.": "Énergie highlights this pattern because it recurs and differs enough from other days to meet its exploratory threshold. It is an association in your history, not proof of cause and effect.",
  "Explorer les changements de mon poids": "Explore changes in my weight",
  "Énergie affiche une analyse lorsqu’une tendance atteint environ 3 lb et compare ce qui était enregistré pendant cette période avec la période précédente. Ce sont des associations observées, pas des causes.": "Énergie analyzes weight changes of about 3 lb or more and compares the records from that period with the preceding period. These are associations, not causes.",
  "Mon poids a diminué": "My weight decreased",
  "Mon poids a augmenté": "My weight increased",
  "Aucune variation d’au moins 3 lb détectée": "No change of at least 3 lb detected",
  "Variation nette détectée · voir les changements observés pendant cette période": "Notable change detected · see what else changed during this period",
  "Pas encore de période assez nette": "No sufficiently clear period yet",
  "Énergie attend une variation d’au moins 3 lb entre deux mesures espacées de quelques jours avant de proposer une explication.": "Énergie waits for at least a 3 lb change between measurements several days apart before offering an analysis.",
  "Ce qui a changé autour de cette période": "What changed during this period",
  "Aucun changement suffisamment net ne ressort des données enregistrées pour cette période.": "No sufficiently clear change stands out in the data recorded for this period.",
  "Comparativement à la période précédente": "Compared with the previous period",
  "Voir l’explication détaillée": "View detailed explanation",
  "Calories estimées moyennes": "Average estimated calories",
  "Pas moyens": "Average steps",
  "Hydratation moyenne": "Average hydration",
  "Sommeil moyen": "Average sleep",
  "Activité moyenne": "Average activity",
  "Voir les mesures de poids de cette période": "View weight measurements for this period",
  "Une variation de poids peut aussi refléter l’hydratation, le contenu digestif et d’autres fluctuations à court terme. Énergie montre des changements observés au même moment; elle ne peut pas déterminer leur cause.": "Weight changes can also reflect hydration, digestive contents and other short-term fluctuations. Énergie shows changes observed around the same time but cannot determine their cause.",
  "Observations auxquelles porter une attention": "Observations worth monitoring",
  "Tendances suffisamment répétées pour mériter une surveillance": "Repeated patterns worth keeping an eye on",
  "Des tendances à suivre dans le temps.": "Patterns to monitor over time.",
  "Elles reposent sur des différences retrouvées dans plusieurs repas comparables. Elles méritent une attention, mais ne prouvent aucune cause et ne constituent jamais un diagnostic.": "They reflect differences found across several comparable meals. They deserve attention but neither prove a cause nor constitute a diagnosis.",
  "Toutes les observations": "All observations",
  "Toutes les saisies, isolées ou répétées": "All entries, whether isolated or repeated",
  "Des faits consignés, pas encore des tendances.": "Recorded events, not necessarily patterns yet.",
  "Cette section rassemble tous les ressentis enregistrés après tes repas. Un événement peut donc apparaître ici dès sa première saisie, sans que cela signifie qu’il se répète.": "This section brings together all feelings logged after meals. An event can appear after its first entry without being a recurring pattern.",
  "Ouvre cette section pour charger l’historique complet.": "Open this section to load the full history.",
  "Je rassemble tes observations…": "Gathering your observations…",
  "Autres observations possibles": "Other possible observations",
  "Pistes moins fortes ou qui chevauchent une tendance principale": "Weaker patterns or patterns overlapping a main finding",
  "Des pistes secondaires, conservées avec transparence.": "Secondary findings shown for transparency.",
  "Elles satisfont les critères minimaux, mais sont moins prioritaires ou concernent presque les mêmes repas qu’une observation principale.": "They meet the minimum criteria but are less significant or involve many of the same meals as a main observation.",
  "Moins forte que les observations principales": "Weaker than the main observations",
  "une tendance principale": "a main pattern",
  "Piste à continuer d’observer; elle ne prouve aucune cause.": "A pattern worth monitoring; it does not establish causation.",
  "Voir les preuves": "View supporting evidence",
  "Comparés": "Compared",
  "repas avec avant + après": "meals with before-and-after entries",
  "Écart observé": "Observed difference",
  "dans ton propre journal": "in your own journal",
  "Confiance": "Confidence",
  "selon la répétition": "based on repetition",
  "Aggravations observées": "Worsening observed",
  "Avec la catégorie": "With this category",
  "Autres repas": "Other meals",
  "Cette piste utilise uniquement les données disponibles dans ton journal.": "This finding uses only the data available in your journal.",
  "Comment c’est calculé": "How this is calculated",
  "Avec": "With",
  "Sans": "Without",
  "Nouvelle tendance détectée": "New pattern detected",
  "Aucune association assez nette pour le moment": "No sufficiently clear association yet",
  "Les premières tendances se préparent": "Early patterns are taking shape",
  "Le journal contient beaucoup de données, mais aucune différence suffisamment claire et répétée ne ressort actuellement. Le Cerveau préfère ne pas créer une tendance artificielle.": "Your journal has plenty of data, but no sufficiently clear and repeated difference stands out yet. Énergie avoids showing a misleading pattern.",
  "Continue simplement à remplir ton journal. Le cerveau d’Énergie compare déjà tes journées, mais préfère attendre avant de montrer une observation trop fragile.": "Keep logging your days. Énergie is already comparing them but waits before showing uncertain findings.",
  "Évolution de la glycémie": "Blood glucose trends",
  "Type de mesure": "Measurement type",
  "À jeun": "Fasting",
  "Heures fixes": "Scheduled times",
  "Après les repas": "After meals",
  "Autres": "Other",
  "Aucune mesure enregistrée dans les 30 derniers jours.": "No measurements recorded in the last 30 days.",
  "Chaque point représente une mesure enregistrée. Les contextes (à jeun, heures fixes et après les repas) peuvent varier. Clique sur une barre pour consulter la mesure et son repas associé, sans interprétation médicale ni données inventées.": "Each point represents a recorded measurement. Contexts (fasting, scheduled times and after meals) may vary. Select a bar to view the measurement and any linked meal, without medical interpretation or fabricated data.",
  "Aujourd’hui": "Today",
  "Déj.": "Breakfast",
  "Dîn.": "Lunch",
  "Soup.": "Dinner",
  "Coll.": "Snack",
  "Aucun repas associé": "No linked meal",
  "Voir le repas": "View meal",
  "Ce qu’Énergie apprend sur toi": "What Énergie learns about you",
  "Avec les données recueillies, Énergie fait ressortir des habitudes possibles, sans diagnostic et sans prétendre expliquer leurs causes.": "Based on your entries, Énergie highlights possible patterns without making diagnoses or claiming to explain their causes."
});
  // Additional Observations sections and expanded panels.
  Object.assign(en, {
  "À discuter avec votre professionnel": "Discuss with your healthcare professional",
  "Voici des sujets possibles tirés uniquement de votre journal. Choisissez ceux qui vous semblent pertinents.": "Here are possible discussion topics drawn only from your journal. Choose those relevant to you.",
  "Ces observations servent à préparer une conversation. Elles ne constituent ni un diagnostic ni une recommandation médicale.": "These observations can help prepare for a discussion. They are neither a diagnosis nor medical advice.",
  "Voir les détails de l’analyse": "View analysis details",
  "Voici les chiffres derrière cette observation. Ils sont conservés pour que tu puisses comprendre précisément ce qu’Énergie a comparé.": "Here are the numbers behind this observation, so you can see exactly what Énergie compared.",
  "Le cerveau d’Énergie": "Énergie's Brain",
  "Analyse avancée": "Advanced analysis",
  "La croissance continue avec chaque nouvelle journée.": "Learning continues with every new day.",
  "Aucune évolution de ressenti liée à un repas pendant cette période.": "No meal-related changes in feelings during this period.",
  "Éléments observés :": "Observed items:",
  "Ressenti avant": "Feeling before",
  "Ressenti après": "Feeling after",
  "Délai repas → ressenti après": "Time from meal to after-meal feeling",
  "Aucun ressenti hors repas n’a été consigné durant cette période.": "No feelings outside meals were recorded during this period.",
  "Durée :": "Duration:",
  "Repas associés manuellement": "Manually linked meals",
  "Aucun repas associé manuellement.": "No manually linked meals.",
  "Détail de chaque évolution": "Details of each change",
  "Heures du repas et des ressentis, délai et repas complet": "Meal and feeling times, elapsed time and full meal details",
  "Ressentis observés hors repas": "Feelings recorded outside meals",
  "Observations saisies séparément et repas associés manuellement": "Separately recorded observations and manually linked meals",
  "🍽️ Repas qui alimentent cette observation": "🍽️ Meals behind this observation",
  "Élément observé :": "Observed item:",
  "Les éléments surlignés sont présents dans les repas associés; cela ne prouve pas qu’ils causent le ressenti.": "Highlighted items are present in linked meals; this does not prove they caused the feeling.",
  "Aucun ressenti particulier n’a été signalé après un repas durant cette période.": "No particular feelings were reported after meals during this period.",
  "Aucune tendance suffisamment répétée ne ressort dans cette période.": "No sufficiently repeated pattern stands out during this period.",
  "Aucune raison de manger n’a été consignée durant cette période.": "No reasons for eating were recorded during this period.",
  "Aucun exemple à afficher pour cette période.": "No examples to show for this period.",
  "Mon portrait Énergie": "My Énergie snapshot",
  "journées documentées": "days logged",
  "ressentis signalés après": "feelings reported afterward",
  "Évolution des ressentis": "Changes in feelings",
  "Ce qui a été consigné avant et après les repas": "What was recorded before and after meals",
  "Observations auxquelles porter attention": "Observations worth monitoring",
  "Seulement les situations suffisamment répétées": "Only sufficiently repeated patterns",
  "Ce qui m’amène à manger": "Why I eat",
  "Exemples récents": "Recent examples",
  "Pour faciliter la discussion": "To support discussion",
  "À propos de ce portrait": "About this snapshot",
  "Nouveau · résumé de consultation": "New · appointment summary",
  "Transforme tes repas et tes ressentis en un résumé clair à montrer à un professionnel.": "Turn your meals and feelings into a clear summary to share with a professional.",
  "↕️ Évolutions": "↕️ Changes",
  "👁️ Observations": "👁️ Observations",
  "Préparer ma consultation": "Prepare for my appointment",
  "Choisis la période à résumer": "Choose a period to summarize",
  "Les tendances sont identiques à l’onglet Observations; la période filtre seulement les repas présentés.": "The patterns are the same as in Observations; the selected period only filters the meals shown.",
  "🌿 Observations positives": "🌿 Positive observations",
  "Les ressentis agréables peuvent aussi évoluer après un repas. Ces associations issues de ton journal ne prouvent pas qu’un aliment en est la cause.": "Positive feelings can also change after meals. Associations from your journal do not prove that a food caused them.",
  "Les valeurs comparent l’évolution moyenne après − avant, avec et sans la catégorie.": "Values compare the average change from before to after, with and without this category.",
  "À interpréter avec prudence": "Interpret with caution",
  "Comment cette observation est calculée": "How this observation is calculated",
  "Le moteur préfère ne rien afficher lorsque les données sont insuffisantes ou que la différence est trop faible.": "The system avoids showing a result when data is insufficient or the difference is too small.",
  "Cette liste montre des repas associés à la tendance; elle ne prouve pas qu’un aliment est la cause du ressenti.": "This list shows meals associated with the pattern; it does not prove a food caused the feeling.",
  "Aucun repas précis n’est disponible pour cette observation.": "No specific meals are available for this observation.",
  "Analyse à cette date": "Analysis as of this date",
  "Cerveau et observations": "Brain and observations",
  "J’ouvre tes observations…": "Opening your observations…",
  "Les informations déjà calculées apparaîtront dans un instant.": "Previously calculated information will appear shortly.",
  "Énergie rassemble tes ressentis et tes tendances.": "Énergie is gathering your feelings and patterns.",
  "Les valeurs du mode aperçu sont fictives et servent uniquement à prévisualiser la présentation.": "Preview mode uses fictional values solely to demonstrate the layout.",
  "Ton graphique commencera avec ta première journée.": "Your chart will start with your first day.",
  "Ajoute ton nombre de pas dans le Journal pour suivre ta progression vers ton objectif.": "Log your steps in the Journal to track progress toward your goal.",
  "Chaque point correspond à une journée. Si l’objectif change, la ligne pointillée évolue à partir de cette date sans modifier les journées précédentes.": "Each point represents a day. If your goal changes, the dotted line adjusts from that date without changing previous days.",
  "🔎 Observations personnalisées": "🔎 Personalized observations",
  "Le moteur compare ton propre historique avec prudence.": "The system carefully compares your own history.",
  "Il faut plusieurs journées comparables dans chaque groupe avant qu’une association apparaisse. Aucune conclusion ne sera forcée.": "Several comparable days are needed in each group before an association appears. No conclusions will be forced.",
  "Ces observations décrivent des associations dans ton propre journal. Elles ne prouvent aucune cause et ne remplacent jamais un avis médical.": "These observations describe associations in your own journal. They do not establish causes or replace medical advice.",
  "💭 Ce qui t’amène à manger": "💭 Why I eat",
  "Aucune raison consignée pour le moment": "No reasons recorded yet",
  "Cette question demeure facultative. Les réponses apparaîtront ici sans être qualifiées de bonnes ou de mauvaises.": "This question is optional. Answers appear here without being judged as good or bad.",
  "repas et collations avec au moins une raison": "meals and snacks with at least one reason",
  "Le graphique du poids est masqué et aucune nouvelle mesure n’est demandée. Les mesures déjà enregistrées sont conservées.": "The weight chart is hidden and no new measurements are requested. Previously recorded values remain saved.",
  "À compléter": "To complete",
  "Données personnelles insuffisantes pour estimer la dépense.": "Not enough personal data to estimate energy expenditure.",
  "Mes tendances chiffrées": "My trends in numbers",
  "Tu as choisi de ne pas renseigner ton poids. Tu peux modifier ce choix dans le Profil.": "You chose not to provide your weight. You can change this in your Profile.",
  "Les calories sont des estimations et dépendent de la qualité du journal.": "Calories are estimates and depend on the quality of journal entries.",
  "Tableau intelligent": "Smart dashboard"
});
  // Observations: calorie, energy balance and weight chart labels.
  Object.assign(en, {
  "Explorer les changements de mon poids": "Explore changes in my weight",
  "Déficit / surplus calorique": "Calorie deficit / surplus",
  "Calories par jour": "Calories per day",
  "Voir les valeurs": "Show values",
  "Valeur": "Value",
  "Repas estimés": "Meals estimated",
  "partiel": "partial",
  "Évolution des mesures de poids": "Weight measurement trend",
  "Balance énergétique estimée par jour": "Estimated daily energy balance",
  "Calories estimées des repas saisis par jour": "Estimated calories from logged meals per day",
  "Estimations des repas saisis, pas un objectif. Les jours sans estimation restent vides; les barres en pointillé indiquent une estimation partielle. Un journal incomplet peut sous-estimer le total.": "Estimates from logged meals, not a target. Days without an estimate remain blank; dotted bars indicate a partial estimate. An incomplete journal may underestimate the total.",
  "Valeur négative = déficit estimé; valeur positive = surplus estimé. Dépense ≈ métabolisme de repos (Mifflin-St Jeor) × 1,2 + activités enregistrées. Les journées sans Déjeuner, Dîner et Souper complets, ou avec une estimation calorique partielle, sont ignorées. Il s’agit d’un ordre de grandeur, pas d’une mesure exacte.": "A negative value represents an estimated deficit; a positive value represents an estimated surplus. Expenditure ≈ resting metabolic rate (Mifflin–St Jeor) × 1.2 + logged activities. Days without complete breakfast, lunch and dinner entries, or with partial calorie estimates, are excluded. These are approximate estimates, not exact measurements.",
  "mes données uniquement": "my data only",
  "données du profil fictif": "demo profile data",
  "30 jours": "30 days",
  "Non renseigné": "Not provided",
  "Mesures enregistrées dans le Profil": "Measurements saved in Profile",
  "Repas et collations enregistrés": "Logged meals and snacks",
  "Aucune journée calculable sur cette période": "No days can be calculated for this period",
  "Complète l’âge, le sexe, la taille et au moins une mesure de poids dans Profil.": "Complete age, sex, height and at least one weight measurement in Profile.",
  "estimation partielle": "partial estimate",
  "Une première mesure : il en faut au moins deux pour voir une évolution.": "One measurement recorded; at least two are needed to show a trend.",
  "Ton choix est respecté.": "Your choice is respected."
});
  Object.assign(en, {
  "Tendance plus solide": "Stronger pattern",
  "Tendance répétée": "Repeated pattern",
  "Début de piste": "Emerging pattern",
  "Ressentis positifs": "Positive feelings",
  "🌿 Ressentis positifs": "🌿 Positive feelings",
  "🌦️ Inconforts": "🌦️ Discomforts",
  "FAITS CONSIGNÉS": "RECORDED EVENTS",
  "Faits consignés": "Recorded events",
  "Je me sens bien": "I feel good",
  "Rassasié": "Satisfied",
  "Énergique": "Energetic",
  "Sensation de légèreté": "Feeling light",
  "Fatigue, manque d'énergie ou envie de dormir": "Tiredness, low energy or sleepiness",
  "Fatigue, manque d’énergie ou envie de dormir": "Tiredness, low energy or sleepiness",
  "Mal de tête ou migraine": "Headache or migraine",
  "Brouillard mental ou concentration difficile": "Brain fog or difficulty concentrating",
  "Nausées ou vomissements": "Nausea or vomiting",
  "Douleurs ou crampes abdominales": "Abdominal pain or cramps",
  "Ballonnements": "Bloating",
  "Irritabilité ou humeur basse": "Irritability or low mood",
  "Diarrhée ou selles urgentes": "Diarrhea or urgent bowel movements",
  "Reflux ou brûlures d'estomac": "Reflux or heartburn",
  "Reflux ou brûlures d’estomac": "Reflux or heartburn",
  "Stress ou anxiété": "Stress or anxiety",
  "Fringale ou envie de sucre": "Food cravings or sugar cravings",
  "Démangeaisons ou rougeurs": "Itching or redness",
  "Pas par jour": "Steps per day",
  "Pas quotidiens": "Daily steps",
  "Objectif du jour": "Daily goal",
  "PROGRESSION": "PROGRESS",
  "Progression": "Progress",
  "Pendant cette période : activité ↑ · pas ↑": "During this period: activity ↑ · steps ↑",
  "Dernière mesure de la période": "Latest measurement in this period",
  "Fermented foods et mal de tête ou migraine": "Fermented foods and headache or migraine",
  "fermented foods": "fermented foods",
  "Explore changes in my weight": "Explore changes in my weight"
});
  Object.assign(en, {"Je remarque que…":"I've noticed that…","Mal de tête ou migraine":"Headache or migraine"});
  // English localization: compound labels and autosave notifications.
  // These variants occur when dynamic UI updates or separately translated
  // meal names produce strings that are only partially localized.
  Object.assign(en, {
    "Précise la raison": "Please specify the reason",
    "(énergie, activité, émotion, moment social, etc.)": "(energy, activity, emotions, social occasion, etc.)",
    "Ex. pour avoir de l’énergie, après une activité…": "e.g., for energy, after an activity…",
    "Ex. pour avoir de l'énergie, après une activité...": "e.g., for energy, after an activity…",
    "Après breakfast": "After breakfast",
    "Après lunch": "After lunch",
    "Après dinner": "After dinner",
    "Après snack": "After snack",
    "Après déjeuner": "After breakfast",
    "Après dîner": "After lunch",
    "Après souper": "After dinner",
    "Add une": "Add an",
    "Add une Activity": "Add an activity",
    "Ajouter une activité": "Add an activity",
    "Ajouter une Activité": "Add an activity",
    "Ajouter une mesure supplémentaire": "Add another measurement",
    "Brouillon restauré": "Draft restored",
    "Brouillon restauré ✓": "Draft restored ✓",
    "Brouillon restauré ✔": "Draft restored ✔",
    "Sauvegarde automatique active": "Autosave is on",
    "Sauvegarde automatique activée": "Autosave is on",
    "Après le déjeuner": "After breakfast",
    "Après le dîner": "After lunch",
    "Après le souper": "After dinner",
    "Autre raison (énergie, activité, émotion, moment social, etc.)": "Other reason (energy, activity, emotions, social occasion, etc.)"
  });
  // English completion: feelings form, reasons count, optional notes.
  Object.assign(en, {
    "Sélectionne ce que tu ressens maintenant et indique l’intensité de chaque élément.": "Select how you feel right now and rate the intensity of each feeling.",
    "Sélectionne ce que tu ressens maintenant et indique l'intensité de chaque élément.": "Select how you feel right now and rate the intensity of each feeling.",
    "Rechercher un ressenti…": "Search for a feeling…",
    "Rechercher un ressenti...": "Search for a feeling…",
    "Positifs : 0 = pas ressenti · 1 = faible · 5 = très présent.": "Positive feelings: 0 = not felt · 1 = mild · 5 = very strong.",
    "Positifs : 0 = pas ressenti · 1 = faible · 5 = très présent": "Positive feelings: 0 = not felt · 1 = mild · 5 = very strong",
    "Un détail à retenir sur ce repas…": "A detail to remember about this meal…",
    "Un détail à retenir sur ce repas...": "A detail to remember about this meal…",
    "Autre chose à signaler": "Anything else to note",
    "Autres indications": "Other information",
    "Précise la raison": "Please specify the reason",
    "1 raison sélectionnée": "1 reason selected",
    "0 raison sélectionnée": "0 reasons selected",
    "0 raisons sélectionnées": "0 reasons selected"
  });
  // Post-meal feelings: instructions and headings.
  Object.assign(en, {
    "Qu’as-tu ressenti après?": "How did you feel afterwards?",
    "Qu'as-tu ressenti après?": "How did you feel afterwards?",
    "Chaque élément sélectionné possède sa propre intensité.": "Each selected feeling has its own intensity.",
    "Autres indications": "Other information",
    "ℹ️ Autres indications": "ℹ️ Other information",
    "ℹ Autres indications": "ℹ Other information"
  });
  // Shared intensity selector in before- and after-meal feeling groups.
  Object.assign(en, {
    "Choisis l’intensité": "Choose the intensity",
    "Choisis l'intensité": "Choose the intensity",
    "Choisis l’intensité :": "Choose the intensity:",
    "Choisis l'intensité :": "Choose the intensity:",
    "Choisis une intensité": "Choose an intensity"
  });
  // Disabled after-meal card status.
  Object.assign(en, {
    "Disponible après avoir enregistré le repas.": "Available after saving the meal.",
    "Disponible après avoir enregistré le repas": "Available after saving the meal",
    "Disponible après avoir enregistré ton repas.": "Available after saving your meal."
  });
  // English UI sweep, 2026-11-09: journal, observations, history and reminders.
  Object.assign(en, {
    "Ressenti après attendu": "After-meal feeling pending",
    "Facultatif · affiché dans les favoris": "Optional · shown in favorites",
    "Repris du ressenti avant": "Copied from before-meal feelings",
    "Les mêmes éléments et intensités sont préremplis. Modifie-les, retire-les ou ajoute d’autres ressentis selon ton état actuel.": "The same feelings and intensity ratings have been prefilled. Edit, remove or add feelings to reflect how you feel now.",
    "UNE INFORMATION UTILE DE PLUS": "ONE MORE USEFUL INSIGHT",
    "Cette observation positive nourrit aussi l’analyse et aide le cerveau à reconnaître les journées où tu te sens mieux.": "This positive observation also informs the analysis and helps Énergie recognize the days when you feel better.",
    "Arbre mature": "Mature tree",
    "Boissons inscrites": "Logged drinks",
    "Type, heure et quantité": "Type, time and amount",
    "RESSENTI HORS REPAS": "FEELINGS OUTSIDE MEALS",
    "Observations globales": "General observations",
    "Pour noter un ressenti positif ou un inconfort hors repas, sans l’attribuer automatiquement au dernier repas.": "Log a positive feeling or discomfort outside meals without automatically linking it to your last meal.",
    "Aucune observation globale cette journée.": "No general observations logged today.",
    "Filtres": "Filters",
    "Rappels de glycémie après les repas": "Blood glucose reminders after meals",
    "Le délai est calculé à partir de l’heure de début du repas enregistrée dans le Journal. Active les rappels pour recevoir une notification après le délai choisi.": "The delay is calculated from the meal start time logged in your Journal. Enable reminders to receive a notification after the selected delay.",
    "Chaque point représente une mesure enregistrée. Les mesures d’une même journée sont reliées par une ligne pleine; un pointillé discret relie le dernier point d’une journée au premier point de la suivante. Clique sur un point pour consulter la mesure et son repas associé, sans interprétation médicale ni données inventées.": "Each point represents a recorded reading. Readings from the same day are connected by a solid line; a faint dashed line links the last point of one day to the first point of the next. Select a point to view its reading and associated meal, without medical interpretation or fabricated data.",
    "starches repéré": "starches detected",
    "eggs repéré": "eggs detected",
    "féculents repérés": "starches detected",
    "œufs repérés": "eggs detected",
    "Une information utile de plus": "One more useful insight",
    "Ressenti après": "Feeling after",
    "Nom du favori": "Favorite name"
  });
  // English follow-up: coverage stats and favorite editor.
  Object.assign(en, {
    "ressentis après": "after-meal feelings",
    "Ressentis après": "After-meal feelings",
    "Utiliser ce favori pour": "Use this favorite for",
    "Ex. Mon déjeuner habituel": "e.g., My usual breakfast",
    "Ex. 2 rôties, 1 banane, café…": "e.g., 2 slices of toast, 1 banana, coffee…",
    "Ex. 2 rôties, 1 banane, café...": "e.g., 2 slices of toast, 1 banana, coffee…",
    "Ex. Déjeuner rapide": "e.g., Quick breakfast",
    "repas ou collation avec calories estimées": "meal or snack with estimated calories"
  });
  // Profile / native app English sweep (November 2026).
  Object.assign(en, {
    "Retrouve ton journal dans la version Web d’Énergie.": "Access your journal in Énergie's web version.",
    "Ouvrir la version Web": "Open the web version",
    "Sur mobile, les rappels peuvent apparaître même lorsque Énergie n’est pas ouverte, si les notifications sont autorisées.": "On mobile, reminders can appear even when Énergie isn't open, if notifications are enabled.",
    "Importe automatiquement le sommeil, les pas, les activités et le poids de Santé. Rattrape aussi les journées passées sans données, sur six mois et tout ton historique Énergie. Les valeurs déjà saisies dans le passé sont conservées.": "Automatically import sleep, steps, activities and weight from Apple Health. You can also fill in missing data from the past six months and your Énergie history. Previously entered values are preserved.",
    "Apple Health connecté": "Apple Health connected",
    "Connecter Apple Health": "Connect Apple Health",
    "Dernière synchronisation :": "Last sync:",
    "Poids mesuré": "Measured weight",
    "Ex. 165,5": "e.g., 165.5",
    "Ex. 75,2": "e.g., 75.2",
    "Options avancées": "Advanced options",
    "copie(s) locale(s)": "local copies",
    "Ces outils ne sont pas nécessaires au fonctionnement normal d’Énergie. Ils servent surtout à conserver ou transférer manuellement une copie complète du journal.": "These tools aren't needed for everyday use of Énergie. They let you manually save or transfer a complete copy of your journal."
  });
  // Keep the Apple integration localized: Apple Santé in French, Apple Health in English.
  Object.assign(en, {
    "Apple Santé": "Apple Health",
    "Apple Santé connecté": "Apple Health connected",
    "Connecter Apple Santé": "Connect Apple Health"
  });
  // English labels for quick add, beverages, sleep and Solo goals.
  Object.assign(en, {
    "À noter une fois aujourd’hui": "Log once today",
    "Durée, qualité ou commentaire": "Duration, quality or notes",
    "Contient de la caféine": "Contains caffeine",
    "Décoche pour un café ou un thé décaféiné": "Uncheck for decaf coffee or tea",
    "Heure du coucher": "Bedtime",
    "Heure du réveil": "Wake-up time",
    "Observer mon sommeil": "Track my sleep",
    "Durée et habitudes de sommeil": "Sleep duration and habits"
  });
  function translateString(s){
    let out=translate(s);
    if(locale==='en' && out===s){
      // Preserve numerical values while normalizing spaces generated by templates.
      const normalized=s.replace(/[\u00a0\u202f]/g,' ').replace(/\s+/g,' ').trim();
      const count=normalized.match(/^(\d+) repas ou collations? avec calories estimées?\.?$/i);
      if(count) return count[1]+(count[1]==='1'?' meal or snack with estimated calories.':' meals or snacks with estimated calories.');
      const feelings=normalized.match(/^(\d+\/\d+|\d+) ressentis après$/i);
      if(feelings) return feelings[1]+' after-meal feelings';
      if(normalized!==s && dict[normalized]) return dict[normalized];
    }
    // Some dynamically rendered headings include a variation-selector emoji
    // and nonbreaking spaces in the same text node.
    if(locale==='en' && out===s && /Autres\\s+indications/u.test(s)){
      return s.replace(/Autres\\s+indications/u, 'Other information');
    }
    // Text nodes can contain emojis or icons before the translatable text.
    if(locale==='en' && out===s){
      const prefixed=s.match(/^([^\p{L}\p{N}]+)(.+)$/u);
      if(prefixed){ const translated=translateString(prefixed[2]); if(translated!==prefixed[2]) return prefixed[1]+translated; }
      const numbered=s.match(/^(.*?)(\s*\(\d+\))$/u);
      if(numbered){
        if(dict[numbered[1]]) return dict[numbered[1]]+numbered[2];
        const decorated=numbered[1].match(/^([^\p{L}\p{N}]+)(.+)$/u);
        if(decorated && dict[decorated[2]]) return decorated[1]+dict[decorated[2]]+numbered[2];
      }
    }
    // Never feed a mapped French meal name back into another meal mapping.
    if(locale==='fr-FR') {
      if(out!==s) return out;
      const mealWord=x=>translate(x.charAt(0).toUpperCase()+x.slice(1).toLowerCase()).toLowerCase();
      const rules=[
        [/^Après (déjeuner|dîner|souper|collation|boisson) · (.+)$/i,(_,meal,detail)=>`Après ${mealWord(meal)} · ${detail}`],
        [/^Comment te sens-tu après ton (déjeuner|dîner|souper|collation|boisson) \?$/i,(_,meal)=>`Comment vous sentez-vous après votre ${mealWord(meal)} ?`],
        [/^(Ajouter|Modifier) (Déjeuner|Dîner|Souper|Collation|Boisson)$/i,(_,action,meal)=>`${action} ${mealWord(meal)}`],
        [/^Hier, tu as noté (.+) après (déjeuner|dîner|souper|collation|boisson)$/i,(_,feeling,meal)=>`Hier, vous avez noté ${feeling} après ${mealWord(meal)}`],
        [/^Observation basée sur (\d+) soupers des 28 derniers jours\.$/,(_,n)=>`Observation basée sur ${n} dîners des 28 derniers jours.`],
        [/^(\d+) collation(s?) notée(s?)$/,(_,n)=>`${n} en-cas noté${n==='1'?'':'s'}`]
      ];
      for(const [pattern,replacement] of rules) if(pattern.test(s)) return s.replace(pattern,replacement);
    }
    if(locale==='en'){
      // Native profile labels containing live dates and backup counts.
      let profileMatch;
      if((profileMatch=s.match(/^Options avancées\s*·\s*(\d+)\s*copie\(s\)\s*locale\(s\)$/i))){
        const n=Number(profileMatch[1]);
        return 'Advanced options · '+n+' local backup '+(n===1?'copy':'copies');
      }
      if((profileMatch=s.match(/^Dernière synchronisation\s*:\s*(.+)$/))){
        return 'Last sync: '+profileMatch[1];
      }
      // Dynamic text in Journal / Insights. Preserve user data and timestamps.
      let m;
      if((m=s.match(/^Mesure de glycémie disponible depuis (.+)$/))) return 'Blood glucose reading available since '+m[1];
      if((m=s.match(/^Mesure de glycémie disponible à partir de (.+)$/))) return 'Blood glucose reading available from '+m[1];
      if(/^((?:🌳 )?)Arbre mature · \d+ journées?$/.test(s)) return s.replace('Arbre mature','Mature tree').replace('journées','days').replace('journée','day');
      if(/^starches repéré \+ eggs repéré$/.test(s)) return 'starches detected + eggs detected';
      if((m=s.match(/^Hier, tu as noté « (.+) » après (déjeuner|dîner|souper|collation)(\.)?$/i))){
        const mealNames={déjeuner:'breakfast',dîner:'lunch',souper:'dinner',collation:'a snack'};
        return 'Yesterday, you logged “'+translateString(m[1])+'” after '+mealNames[m[2].toLowerCase()]+'.';
      }
      if((m=s.match(/^Yesterday, you logged [«“](.+)[»”] after (déjeuner|dîner|souper|collation)\.?$/i))){
        const mealNames={déjeuner:'breakfast',dîner:'lunch',souper:'dinner',collation:'a snack'};
        return 'Yesterday, you logged “'+translateString(m[1])+'” after '+mealNames[m[2].toLowerCase()]+'.';
      }
      if((m=s.match(/^(.+) repéré(?:s|es)? \+ (.+) repéré(?:s|es)?$/i))){
        return translateString(m[1]+' repéré')+' + '+translateString(m[2]+' repéré');
      }
      // Daily calorie coverage counter, including singular and plural meal/snack forms.
      const estimatedCount=s.match(/^(\d+) repas ou collations? avec calories estimées?\.$/);
      if(estimatedCount) return estimatedCount[1] + (estimatedCount[1]==='1' ? ' meal or snack with estimated calories.' : ' meals or snacks with estimated calories.');
      const estimatedCountVariant=s.match(/^(\d+) repas ou collations? avec calories estimées?$/);
      if(estimatedCountVariant) return estimatedCountVariant[1] + (estimatedCountVariant[1]==='1' ? ' meal or snack with estimated calories' : ' meals or snacks with estimated calories');
      // A live reason counter changes according to the selections.
      const reasons=s.match(/^(\d+) raisons? sélectionnées?$/);
      if(reasons) return reasons[1] + (reasons[1]==='1' ? ' reason selected' : ' reasons selected');
      // Dynamic guided-entry basket counters and nutrient totals.
      if (/^(\d+) aliments? · (.+) kcal$/.test(s)) return s.replace(/^(\d+) aliments? · (.+) kcal$/, (_,n,kcal) => n + (n === "1" ? " food" : " foods") + " · " + kcal + " kcal");
      if (/^(\d+) aliments?$/.test(s)) return s.replace(/^(\d+) aliments?$/, (_,n) => n + (n === "1" ? " food" : " foods"));
      // Nutrition and glucose strings include values that cannot be dictionary keys.
      if (/^Mesure enregistrée : (.+) mmol\/L$/.test(s)) return s.replace(/^Mesure enregistrée : /, "Recorded measurement: ");
      if (/^Votre mesure de glycémie pourra être indiquée à partir de (.+)\.$/.test(s)) return s.replace(/^Votre mesure de glycémie pourra être indiquée à partir de /, "You can record your blood glucose from ");
      if (/^Dépense estimée ≈ (.+) kcal$/.test(s)) return s.replace(/^Dépense estimée/, "Estimated expenditure");
      if (/^≈ (.+) kcal avant le repère déficit · (.+)$/.test(s)) return s.replace("avant le repère déficit", "before the deficit target");
      if (/^(.+) kcal avant le repère déficit$/.test(s)) return s.replace("avant le repère déficit", "before the deficit target");
      // Quick snack counts generated when multiple snacks are grouped.
      const snackCount=s.match(/^(\d+) collations · (enregistrées|complétées|avant à compléter|après à compléter|suivi en cours)$/);
      if(snackCount){
        const status={
          "enregistrées":"saved",
          "complétées":"completed",
          "avant à compléter":"before-meal feelings missing",
          "après à compléter":"after-meal feelings missing",
          "suivi en cours":"tracking in progress"
        }[snackCount[2]];
        return snackCount[1]+' snacks · '+status;
      }
      // History subtitles and live counts (not static dictionary entries).
      let h;
      if ((h=s.match(/^(\d+) entrées$/))) return h[1] + ' entries';
      if ((h=s.match(/^(\d+) après$/))) return h[1] + ' after';
      if ((h=s.match(/^(\d+) collation(s)?$/))) return h[1] + (h[1]==='1' ? ' snack' : ' snacks');
      if ((h=s.match(/^Cette semaine contient (\d+) repas répartis sur (\d+) jours\. La régularité du suivi améliore le contexte des observations\.$/))) return 'This week includes ' + h[1] + ' meals across ' + h[2] + ' days. Consistent logging adds context to your observations.';
      if ((h=s.match(/^(\d+) repas possède(?:nt)? une comparaison entre les ressentis avant et après\.$/))) return h[1] + (h[1]==='1' ? ' meal has' : ' meals have') + ' a comparison of feelings before and after eating.';
      if ((h=s.match(/^Les trois repas principaux sont documentés(?:, avec (\d+) collations? en complément)?\. Ce suivi régulier donnera davantage de contexte aux tendances futures\.$/))) return 'All three main meals are logged' + (h[1] ? ', along with ' + h[1] + (h[1]==='1' ? ' snack' : ' snacks') : '') + '. Consistent logging will add context to future patterns.';
      // Dynamic activity rows, counts and profile dates. Preserve stored activity keys.
      if (/^(Marche|Course|Vélo|Musculation|Yoga|Natation|Randonnée|Pilates|Danse|Elliptique|Rameur|Autre) · (\d+) min$/.test(s)) {
        return s.replace(/^(.+) · (\d+) min$/, (_,activity,mins) => `${translate(activity)} · ${mins} min`);
      }
      if (/^(Faible|Modérée|Élevée) · (.+)$/.test(s)) {
        return s.replace(/^(.+?) · (.+)$/, (_,intensity,time) => `${translate(intensity)} · ${time}`);
      }
      if (/^\d+ clients? liés? · Ouvrir un dossier$/.test(s)) {
        return s.replace(/^(\d+) clients? liés? · Ouvrir un dossier$/, (_,count) => `${count} linked client${count==='1'?'':'s'} · Open a client record`);
      }
      if (/^\d+ scénarios$/.test(s)) return s.replace(/^(\d+) scénarios$/, '$1 scenarios');
      if (/^Tu utilises Énergie depuis (.+)$/.test(s)) return s.replace(/^Tu utilises Énergie depuis (.+)$/, (_,date) => `You've been using Énergie since ${date}`);
      if (/^Dernière fois · /.test(s)) return s.replace(/^Dernière fois · /, 'Last time · ');
      if (/^Dernière mesure : /.test(s)) return s.replace(/^Dernière mesure : (.+) à (.+) · (\d+) mesures? sur 30 jours$/, (_,date,time,n) => `Latest measurement: ${date} at ${time} · ${n} measurement${n==='1'?'':'s'} over 30 days`).replace(/^Dernière mesure : /, 'Latest measurement: ');
      // Contextual messages produced with live numbers remain translatable.
      if (out === s) {
        let match;
        if ((match = s.match(/^Calories disponibles pour (\d+) des (\d+) entrées saisies · total partiel\.$/))) return `Calories available for ${match[1]} of ${match[2]} logged entries · partial total.`;
        if ((match = s.match(/^≈ (.+) kcal avant le repère déficit · total partiel · 🎯 (.+)$/))) return `≈ ${match[1]} kcal before the deficit marker · partial total · 🎯 ${match[2]}`;
        if ((match = s.match(/^(\d+) entrées · repas et collations$/))) return `${match[1]} entries · meals and snacks`;
        if ((match = s.match(/^Tu as documenté (\d+) journées ce mois-ci\. Ce volume permet de dégager des tendances plus représentatives, sans établir de lien de cause à effet\.$/))) return `You logged ${match[1]} days this month. This amount of data helps identify more representative patterns without establishing causation.`;
      }
      const mealWord=x=>translate(x.charAt(0).toUpperCase()+x.slice(1)).toLowerCase();
      out=out
        .replace(/^(\d+)\/(\d+) repas principal(?:aux)?$/,(_,a,b)=>`${a}/${b} main meals`)
        .replace(/^(\d+) entrée(s?) aujourd’hui$/,(_,n)=>`${n} entr${n==='1'?'y':'ies'} today`)
        .replace(/^(\d+) réponse(s?) en attente$/,(_,n)=>`${n} pending response${n==='1'?'':'s'}`)
        .replace(/^Après (déjeuner|dîner|souper|collation|boisson) · (.+)$/i,(_,m,time)=>`After ${mealWord(m)} · ${time}`)
        .replace(/^Dernier ressenti : /,'Latest feeling: ')
        .replace(/^Ajouter (Déjeuner|Dîner|Souper|Collation|Boisson)$/i,(_,m)=>`Add ${translate(m)}`)
        .replace(/^Modifier (Déjeuner|Dîner|Souper|Collation|Boisson)$/i,(_,m)=>`Edit ${translate(m)}`)
        .replace(/^(\d+) heure(s?)$/,(_,n)=>`${n} hour${n==='1'?'':'s'}`)
        .replace(/^(\d+) à synchroniser$/,(_,n)=>`${n} to sync`)
        .replace(/^(\d+) repas$/,(_,n)=>`${n} meal${n==='1'?'':'s'}`)
        .replace(/^(\d+) journée(s?)$/,(_,n)=>`${n} day${n==='1'?'':'s'}`)
        .replace(/^(\d+) mois$/,(_,n)=>`${n} month${n==='1'?'':'s'}`)
        .replace(/^(\d+) jour(s?) de suivi$/,(_,n)=>`${n} day${n==='1'?'':'s'} tracked`)
        .replace(/^Depuis le (.+)$/,'Since $1')
        .replace(/^(\d+) collation(s?) notée(s?)$/,(_,n)=>`${n} snack${n==='1'?'':'s'} logged`)
        .replace(/^Ressenti (\d+) sur 5$/, 'Feeling $1 out of 5')
        .replace(/^Comment te sens-tu après ton (.+) \?$/,(_,meal)=>`How do you feel after your ${mealWord(meal)}?`)
        .replace(/^Supprimer « (.+) » des favoris\?$/,(_,name)=>`Remove “${name}” from favorites?`)
        .replace(/^Semaine du (.+) au (.+)$/,(_,a,b)=>`Week of ${a} to ${b}`)
        .replace(/^(\d+) carte(s?)$/,(_,n)=>`${n} card${n==='1'?'':'s'}`)
        .replace(/^(\d+) copie\(s\) locale\(s\) de sécurité\.$/,(_,n)=>`${n} local backup cop${n==='1'?'y':'ies'}.`)
        .replace(/^Basé sur (\d+) repas enregistrés ce jour de la semaine\.$/,(_,n)=>`Based on ${n} meals logged on this day of the week.`)
        .replace(/^Basé sur (\d+) repas enregistrés\.$/,(_,n)=>`Based on ${n} logged meals.`)
        .replace(/^Tu as enregistré (\d+) repas\. Ce suivi régulier donnera davantage de contexte aux tendances futures\.$/,(_,n)=>`You logged ${n} meals. Continued tracking will add more context to future patterns.`)
        .replace(/^Tu enregistres tes repas vers (.+) en moyenne\.$/,(_,time)=>`You usually log meals around ${time}.`)
        .replace(/^Le (.+), ton énergie avant les repas est en moyenne de (.+)\/5 dans les données disponibles\.$/,(_,day,val)=>`On ${day}, your average energy before meals is ${val}/5 in the available data.`)
        .replace(/^L’énergie notée avant les repas est plutôt faible pour cette journée, selon les données enregistrées\.$/,'Energy before meals was relatively low on this day, based on your entries.')
        .replace(/^L’énergie notée avant les repas est plutôt élevée pour cette journée\. Cela ne permet pas d’en déterminer la cause\.$/,'Energy before meals was relatively high on this day. This does not identify a cause.')
        .replace(/^(\d+) repas au total$/,(_,n)=>`${n} total meal${n==='1'?'':'s'}`)
        .replace(/^(\d+) entrée(?:s)? aujourd’hui$/,(_,n)=>`${n} entr${n==='1'?'y':'ies'} today`)
        .replace(/^(\d+) réponse(?:s)? en attente$/,(_,n)=>`${n} pending response${n==='1'?'':'s'}`)
        .replace(/^(\d+) copie\(s\) locale\(s\) de sécurité\.$/,(_,n)=>`${n} local backup cop${n==='1'?'y':'ies'}.`)
        .replace(/^Utilisé (\d+) fois$/,(_,n)=>`Used ${n} time${n==='1'?'':'s'}`)
        .replace(/^Confiance (.+)$/i,(_,level)=>`Confidence ${translateString(level).toLowerCase()}`)
        .replace(/^Énergie avant (.+)\/5$/,(_,v)=>`Energy before ${v}/5`)
        .replace(/^Après (.+) · (.+)$/,(_,meal,date)=>`After ${translateString(meal)} · ${date}`)
        .replace(/^Depuis le (.+)$/i,(_,date)=>`Since ${date}`)
        .replace(/^(\d+) jour(?:s)? de suivi$/,(_,n)=>`${n} day${n==='1'?'':'s'} tracked`)
        .replace(/^(\d+) journée(?:s)?$/,(_,n)=>`${n} day${n==='1'?'':'s'}`)
        .replace(/^(\d+) mois$/,(_,n)=>`${n} month${n==='1'?'':'s'}`)
        .replace(/^(\d+) repas$/,(_,n)=>`${n} meal${n==='1'?'':'s'}`)
        .replace(/^Supprimer (.+)$/,(_,x)=>`Delete ${translateString(x)}`)
        .replace(/^Avant tes repas « (.+) », ton énergie enregistrée est en moyenne de (.+)\/5\. Cela décrit ton historique sans expliquer la cause\.$/,(_,meal,val)=>`Before ${translateString(meal).toLowerCase()} meals, your logged energy averages ${val}/5. This describes your history without explaining the cause.`)
        .replace(/^Le type de repas le plus souvent enregistré est « (.+) »\. Cette information est descriptive seulement\.$/,(_,meal)=>`The most frequently logged meal type is “${translateString(meal)}”. This information is descriptive only.`)
        .replace(/^Ajouter (.+)$/,(_,x)=>`Add ${translateString(x)}`)
        .replace(/^Modifier (.+)$/,(_,x)=>`Edit ${translateString(x)}`)
        .replace(/^Hier, tu as noté (.+) après (.+)$/i,(_,feeling,meal)=>`Yesterday, you logged ${translateString(feeling)} after ${translateString(meal)}.`)
        .replace(/^Hier, tu as noté « (.+) » après (.+)$/i,(_,feeling,meal)=>`Yesterday, you logged “${translateString(feeling)}” after ${translateString(meal)}.`)
        .replace(/^Il y a (\d+) jours$/,(_,n)=>`${n} days ago`)
        .replace(/^Utilisé (\d+) fois · (.+)$/,(_,n,date)=>`Used ${n} time${n==='1'?'':'s'} · ${translateString(date)}`)
        .replace(/^Confiance (\d+) %$/,(_,n)=>`Confidence ${n}%`)
        .replace(/^Associations détectées dans (\d+) journées récentes\.$/,(_,n)=>`Associations detected across ${n} recent days.`)
        .replace(/^(\d+) autres repas continuent d’être appris en arrière-plan\.$/,(_,n)=>`${n} other meals are still being learned in the background.`)
        .replace(/^(\d+) apparition(?:s)?$/,(_,n)=>`${n} occurrence${n==='1'?'':'s'}`)
        .replace(/^Je suis encore en train de préciser (\d+) repas appris\. Quelques nouvelles utilisations m’aideront à distinguer ce qui est toujours présent de ce qui varie\.$/,(_,n)=>`I am still refining ${n} learned meals. A few more uses will help me distinguish what is always present from what varies.`)
        .replace(/^Le Cerveau a commencé à apprendre (.+)\.$/,(_,meal)=>`The Brain started learning ${meal}.`)
        .replace(/^(\d+) journée(?:s)? analysée(?:s)?$/,(_,n)=>`${n} analyzed day${n==='1'?'':'s'}`)
        .replace(/^(\d+) restante(?:s)?$/,(_,n)=>`${n} remaining`)
        .replace(/^La semaine va dans une direction positive(?:, surtout pour (.+))?\.$/,(_,items)=>items?`The week is trending in a positive direction, especially for ${items}.`:'The week is trending in a positive direction.')
        .replace(/^Quelques éléments sont en baisse(?:, notamment (.+))?\.$/,(_,items)=>items?`A few areas are down, including ${items}.`:'A few areas are down.')
        .replace(/^Avec les données recueillies, (.+) apparaissent régulièrement dans tes repas\.$/,(_,x)=>`Based on the data collected, ${x} regularly appear in your meals.`)
        .replace(/^Avec les données recueillies jusqu’à présent, (.+) sont moins souvent repérées dans tes descriptions de repas\.$/,(_,x)=>`Based on the data collected so far, ${x} appear less often in your meal descriptions.`)
        .replace(/^Pour les prochains repas, tu pourrais simplement penser à intégrer davantage (.+), lorsque cela te convient\.$/,(_,x)=>`For upcoming meals, you could consider adding more ${x}, whenever that works for you.`)
        .replace(/^Estimation par mots-clés dans (\d+) repas des 7 derniers jours\. Les quantités et valeurs nutritives ne sont pas connues\.$/,(_,n)=>`Keyword-based estimate from ${n} meals over the last 7 days. Quantities and nutrient values are unknown.`)
        .replace(/^(\d+) fois$/,(_,n)=>`${n} time${n==='1'?'':'s'}`)
        .replace(/^(\d+) non pris$/,(_,n)=>`${n} not taken`)
        .replace(/^(\d+)\/(\d+) pris$/,(_,a,b)=>`${a}/${b} taken`)
        .replace(/^Ressenti (\d+)\/5$/,(_,n)=>`Feeling ${n}/5`);
    } else if(locale==='fr-FR'){
      out=out.replace(/^Ton parcours$/,'Votre parcours')
        .replace(/^Observe tes habitudes sans jugement$/,'Observez vos habitudes')
        .replace(/^Depuis le (.+)$/,'Depuis le $1')
        .replace(/^(\d+) journée(s?)$/,(_,n)=>`${n} jour${n==='1'?'':'s'}`);
    }
    if(locale==='en' && out===s){
      let match;
      if((match=s.match(/^Moyenne estimée sur (\d+) jours?$/))) return 'Estimated average over '+match[1]+' day'+(match[1]==='1'?'':'s');
      if((match=s.match(/^Moyenne sur (\d+) jours? avec estimation$/))) return 'Average over '+match[1]+' day'+(match[1]==='1'?'':'s')+' with estimates';
      if((match=s.match(/^30 jours · (.+)$/))) return '30 days · '+translateString(match[1]);
      if((match=s.match(/^Évolution des mesures de poids \((.+)\)$/))) return 'Weight measurement trend ('+match[1]+')';
      if((match=s.match(/^Calories estimées des repas saisis par jour \((.+)\)$/))) return 'Estimated calories from logged meals per day ('+match[1]+')';
      if((match=s.match(/^Balance énergétique estimée par jour \((.+)\)$/))) return 'Estimated daily energy balance ('+match[1]+')';
      if((match=s.match(/^(.+) · partiel$/))) return match[1]+' · partial';
      if((match=s.match(/^(\d+) pistes? trouvées?$/))) return match[1]+' patterns found';
      if((match=s.match(/^Dernière mesure : (.+) à (.+) · (\d+) mesures? sur 30 jours$/))) return 'Latest measurement: '+match[1]+' at '+match[2]+' · '+match[3]+' measurements over 30 days';
      if((match=s.match(/^Voir les repas concernés \((\d+)\)$/))) return 'View related meals ('+match[1]+')';
      if((match=s.match(/^écart \+(\d+) pts$/))) return 'difference +'+match[1]+' pts';
      if((match=s.match(/^Comparaison avec (.+)$/))) return 'Comparison with '+match[1];
      if((match=s.match(/^(Diminution|Augmentation) de (.+) sur (\d+) jours\.$/))) return (match[1]==='Diminution'?'Decrease':'Increase')+' of '+match[2]+' over '+match[3]+' days.';
      if((match=s.match(/^Chevauche largement « (.+) »$/))) return 'Largely overlaps with “'+translateString(match[1])+'”';
      if((match=s.match(/^🔄 Montre-moi autre chose \((\d+)\)$/))) return '🔄 Show something else ('+match[1]+')';
    }
    return out;
  }
  // Remember the output per node/attribute: observer callbacks and subsequent
  // render passes must not translate Déjeuner (French lunch) into breakfast.
  const translatedText=new WeakMap(), translatedAttributes=new WeakMap();
  const ignored='script,style,textarea,input,[contenteditable="true"],[translate="no"],[data-i18n-skip]';
  function translateTextNode(node){
    const parent=node.parentElement;
    if(!parent || parent.closest(ignored)) return;
    const keyed=parent.closest('[data-i18n-key]');
    if(keyed){translateKeyedElement(keyed);return;}
    const raw=node.nodeValue;
    if(translatedText.get(node)===raw) return;
    const trim=raw.trim(), result=trim?raw.replace(trim,translateString(trim)):raw;
    translatedText.set(node,result);
    if(result!==raw) node.nodeValue=result;
  }
  function translateKeyedElement(el){
    if(!el.hasAttribute('data-i18n-key') || el.closest(ignored)) return;
    const value=translateString(el.getAttribute('data-i18n-key'));
    if(el.textContent!==value) el.textContent=value;
  }
  function translateAttributes(el){
    if(el.closest('[translate="no"],[data-i18n-skip]')) return;
    const saved=translatedAttributes.get(el)||{};
    for(const name of ['placeholder','aria-label','title']){
      if(!el.hasAttribute(name)){delete saved[name];continue;}
      const raw=el.getAttribute(name);
      if(saved[name]===raw) continue;
      const result=translateString(raw);
      saved[name]=result;
      if(result!==raw) el.setAttribute(name,result);
    }
    translatedAttributes.set(el,saved);
  }
  function translateDOM(root=document){
    if(root.nodeType===3){translateTextNode(root);return;}
    const elements=[...(root.nodeType===1?[root]:[]),...(root.querySelectorAll?.('[data-i18n-key],[placeholder],[aria-label],[title]')||[])];
    elements.forEach(el=>{if(el.hasAttribute('data-i18n-key'))translateKeyedElement(el);translateAttributes(el);});
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
    nodes.forEach(translateTextNode);
    ensureLanguageSelector();
  }
  function ensureLanguageSelector(){
    const app=document.querySelector('#app');if(!app||!document.querySelector('#waterGoal')||document.querySelector('#languageSettingCard'))return;
    const card=document.createElement('section');card.className='card';card.id='languageSettingCard';
    card.innerHTML=`<div class="settings-row"><div><h3>${translate('Langue')}</h3><p class="muted small">${translate('Langue de l’application')}</p></div><select id="languageSelect" aria-label="${translate('Langue de l’application')}"><option value="fr-CA">${translate('Français (Canada)')}</option><option value="fr-FR">${translate('Français (France)')}</option><option value="en">English</option></select></div>`;
    const stack=app.querySelector('.stack');if(!stack)return;
    const prefsBody=stack.querySelector('[data-profile-accordion="appearance"] .profile-accordion-body');
    if(prefsBody) prefsBody.appendChild(card);
    else {
      const target=[...stack.children].find(x=>x.textContent.includes('Objectif')||x.textContent.includes('Water goal'));
      if (target) target.after(card); else stack.appendChild(card);
    }
    const sel=card.querySelector('select');sel.value=locale;sel.addEventListener('change',()=>{localStorage.setItem('energieLocale',sel.value);const url=new URL(window.location.href);url.searchParams.set('_lang',Date.now().toString());window.location.replace(url.toString())});
  }
  const obs=new MutationObserver(ms=>ms.forEach(m=>{
    if(m.type==='characterData')translateTextNode(m.target);
    else if(m.type==='attributes'){
      if(m.attributeName==='data-i18n-key')translateKeyedElement(m.target);
      else translateAttributes(m.target);
    }
    m.addedNodes.forEach(n=>{if(n.nodeType===1||n.nodeType===3)translateDOM(n);});
  }));
  function startTranslation(){translateDOM(document);obs.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label','title','data-i18n-key']});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',startTranslation,{once:true});
  else startTranslation();
})();
