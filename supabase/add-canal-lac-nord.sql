-- Ajoute le projet du canal du Lac Nord dans Supabase (à exécuter une seule fois)
-- Supabase > SQL Editor > New Query
BEGIN;
UPDATE projects SET sort_order = sort_order + 1 WHERE sort_order >= 4;
INSERT INTO projects (
  slug, status, sort_order, title_fr, title_en, description_fr, description_en, cover_image, category, client, location, date, technologies, context_fr, context_en, objectives_fr, objectives_en, missions_fr, missions_en, results_fr, results_en, links, gallery
) VALUES (
  'canal-ceinture-lac-nord-tunis',
  'published',
  4,
  'Étude hydraulique du canal de ceinture du Lac Nord de Tunis',
  'Hydraulic Study of the North Lake of Tunis Belt Canal',
  'Pilotage, côté maîtrise d''ouvrage, de l''étude d''amélioration du canal de ceinture du Lac Nord (5 km, 20 ouvrages) : diagnostic, modélisation HEC-RAS et comparaison de quatre variantes pour protéger la basse ville de Tunis et réduire les déversements dans le lac.',
  'Client-side management of the improvement study for the North Lake belt canal (5 km, 20 structures): condition assessment, HEC-RAS modelling and comparison of four options to protect downtown Tunis from flooding and reduce spills into the lake.',
  '/public/projects/canal-ceinture-lac-nord-tunis/images/cover.jpg',
  'hydraulic',
  'ONAS – Office National de l''Assainissement',
  'Tunis, Tunisie',
  '2017-2021',
  '["HEC-RAS", "Modélisation hydraulique", "Eaux pluviales"]',
  'Créé en 1980, le canal de ceinture du Lac Nord protège la basse ville de Tunis contre les inondations et retient les premières eaux pluviales, les plus polluées, avant leur pompage par la station de Tunis Marine. L''augmentation des débits d''arrivée, l''envasement et la gestion manuelle des ouvrages ont rendu les déversements dans le lac plus fréquents. L''ONAS a donc lancé une étude d''amélioration, confiée au bureau d''ingénieurs-conseils CONCEPT.',
  'Built in 1980, the North Lake belt canal protects downtown Tunis from flooding and holds back the first, most polluted stormwater before it is pumped out by the Tunis Marine station. Rising inflows, siltation and manual operation of the structures had made spills into the lake more frequent. ONAS therefore commissioned an improvement study from the engineering consultant CONCEPT.',
  '["Limiter les déversements vers le Lac Nord à une fréquence annuelle", "Maintenir la protection de la basse ville de Tunis contre les inondations", "Optimiser la gestion des ouvrages hydrauliques et des équipements", "Mieux intégrer le canal dans son environnement urbain"]',
  '["Limit spills into the North Lake to a yearly frequency", "Maintain flood protection for downtown Tunis", "Optimise the operation of hydraulic structures and equipment", "Better integrate the canal into its urban surroundings"]',
  'Chef de projet à l''ONAS, côté maîtrise d''ouvrage : cadrage et coordination de l''étude, revue technique des résultats et validation des livrables. L''étude a couvert le diagnostic du canal et de ses 20 ouvrages, puis l''avant-projet sommaire. La modélisation HEC-RAS, réalisée par le bureau d''études, a simulé des pluies de période de retour 1, 2 et 10 ans, avant et après les aménagements prévus en amont. Termes de référence des études d''exécution (APD et DAO).',
  'Project manager at ONAS, on the client side: study scoping and coordination, technical review of results and approval of deliverables. The study covered the condition assessment of the canal and its 20 structures, followed by the preliminary design. HEC-RAS modelling, carried out by the consultant, simulated 1, 2 and 10-year storms, before and after the works planned upstream. Terms of reference for the detailed design and tender documents.',
  '["Diagnostic : environ 687 000 m³ déversés dans le lac pour une pluie décennale dans l''état actuel", "24 combinaisons d''aménagements simulées, 4 variantes étudiées en détail et chiffrées", "Variante retenue : plus aucun déversement pour la pluie annuelle, réduction de 79 % pour la pluie de 2 ans et de 43 % pour la pluie de 10 ans (résultats de simulation)", "Solution proposée : reprofilage et revêtement du fond en béton, pompage porté de 15 à 30 m³/s, automatisation de la station et du clapet central", "Termes de référence établis en 2020 pour les études d''exécution, avec une capacité de pompage portée à 35 m³/s"]',
  '["Assessment: about 687,000 m³ spilled into the lake during a 10-year storm under current conditions", "24 combinations of improvements simulated, 4 options studied in detail and costed", "Recommended option: no spills in a 1-year storm, 79% reduction in a 2-year storm and 43% in a 10-year storm (simulation results)", "Proposed solution: reprofiling and concrete lining of the canal bed, pumping capacity raised from 15 to 30 m³/s, automation of the station and central gate", "Terms of reference for the detailed design issued in 2020, with pumping capacity raised to 35 m³/s"]',
  '[]',
  '["/public/projects/canal-ceinture-lac-nord-tunis/images/cover.jpg", "/public/projects/canal-ceinture-lac-nord-tunis/images/cap2.jpg", "/public/projects/canal-ceinture-lac-nord-tunis/images/cap3.jpg", "/public/projects/canal-ceinture-lac-nord-tunis/images/cap4.jpg"]'
);
COMMIT;
