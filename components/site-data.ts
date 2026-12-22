export type Program = {
  slug: string
  title: string
  summary: string
  overview: string
  challenges: string[]
  objectives: string[]
  activities: string[]
  beneficiaries: string
  outcome: string
  image: string
  imageAlt: string
}

export const organization = {
  vision: 'A Rwanda in which every person experiencing mental health challenges receives compassionate care, enjoys dignity and participates fully in family and community life.',
  mission: 'To improve the mental health, social inclusion and socioeconomic wellbeing of vulnerable individuals and families through community based support, health education, mental health care facilitation, family reintegration, rehabilitation and sustainable livelihood initiatives.',
  about: 'AGASEKE Community is an emerging Rwandan nonprofit initiative dedicated to recovery, dignity, inclusion and socioeconomic empowerment for people experiencing mental health challenges, especially children, adolescents, young adults and vulnerable families. Inspired by the traditional Agaseke basket, we bring families, communities, healthcare professionals and partners together.',
  meeting: {
    date: '13 December 2026',
    location: 'Musanze, Rwanda',
    title: 'Listening to families in Musanze',
    summary: 'Our first community consultation brought together five families affected by mental health challenges, AGASEKE Community members and the Village Chief in Burera Village. Families shared the barriers they face in accessing care, education, employment and community life.',
    priorities: [
      { title: 'Access to care', description: 'Medical expenses and transport costs make it difficult to attend appointments and continue treatment.' },
      { title: 'Education & livelihoods', description: 'Interrupted schooling, unemployment and limited income create a need for vocational training and economic opportunities.' },
      { title: 'Inclusion & awareness', description: 'Stigma, isolation and misconceptions highlight the need for respectful, culturally sensitive mental health education.' },
      { title: 'Family & community support', description: 'Families need caregiver support, psychosocial assistance and stronger connections with community leaders and healthcare providers.' },
    ],
    nextSteps: 'We plan to assess vulnerable households, explore medical and transport support, connect families to education and livelihood opportunities, and strengthen awareness, caregiver support and local partnerships.',
  },
}

export const programs: Program[] = [
  {
    slug: 'mental-health-care',
    title: 'Mental health care & continuity',
    summary: 'Improve access to qualified mental healthcare and reduce financial and transport barriers.',
    overview: 'We aim to help vulnerable people access appropriate mental healthcare, referrals and follow-up through licensed health facilities and professionals.',
    challenges: ['Medical and consultation costs', 'Transport barriers', 'Interrupted treatment and follow-up'],
    objectives: ['Facilitate access to appropriate mental healthcare', 'Support treatment adherence and continuity of care'],
    activities: ['Assess vulnerable households and explore medical support partnerships', 'Explore transport assistance and referral coordination', 'Support follow-up with qualified healthcare providers'],
    beneficiaries: 'People experiencing mental health challenges, particularly those facing poverty or barriers to care.',
    outcome: 'Improved access to care and fewer avoidable interruptions in treatment.',
    image: '/community-support.png', imageAlt: 'Community members speaking together outdoors',
  },
  {
    slug: 'family-support',
    title: 'Psychosocial support & family strengthening',
    summary: 'Strengthen caregivers, family reintegration and protection from neglect or abandonment.',
    overview: 'We aim to help families care for and reintegrate relatives experiencing mental health challenges with dignity, respect and psychosocial support.',
    challenges: ['Caregiver stress and limited support', 'Family rejection, neglect and social isolation'],
    objectives: ['Strengthen family capacity to provide support', 'Promote dignity, safety and family reintegration'],
    activities: ['Explore family education and psychosocial support', 'Connect caregivers with appropriate support and protection services', 'Encourage safe family and community participation'],
    beneficiaries: 'Families, caregivers, people living with psychosocial disabilities and vulnerable individuals.',
    outcome: 'Better-informed caregivers and stronger, safer family support.',
    image: '/community-gathering.png', imageAlt: 'A small community group in conversation',
  },
  {
    slug: 'social-inclusion',
    title: 'Awareness, stigma reduction & inclusion',
    summary: 'Promote mental health understanding and challenge discrimination and social exclusion.',
    overview: 'We aim to promote accurate mental health information and create communities that respect people experiencing mental health challenges.',
    challenges: ['Stigma, discrimination and social isolation', 'Limited awareness and misconceptions'],
    objectives: ['Improve mental health awareness', 'Promote dignity, rights and meaningful participation'],
    activities: ['Organise community awareness and social inclusion activities', 'Develop culturally appropriate mental health education', 'Engage families, schools and community leaders'],
    beneficiaries: 'People experiencing mental health challenges, families and the wider community.',
    outcome: 'More informed, accepting and inclusive communities.',
    image: '/community-gathering.png', imageAlt: 'Community members gathered in a welcoming space',
  },
  {
    slug: 'rehabilitation-livelihoods',
    title: 'Education, vocational training & economic empowerment',
    summary: 'Support rehabilitation, educational reintegration, skills development and sustainable livelihoods.',
    overview: 'We aim to create pathways to learning, vocational training and income-generating opportunities for vulnerable individuals and families.',
    challenges: ['Interrupted schooling and limited training opportunities', 'Unemployment and household financial insecurity'],
    objectives: ['Support rehabilitation and educational participation', 'Promote vocational skills and sustainable livelihoods'],
    activities: ['Explore appropriate education and vocational training referrals', 'Develop livelihood and economic empowerment initiatives', 'Work with educational and employment partners'],
    beneficiaries: 'Children, adolescents, young adults and vulnerable families affected by mental health challenges.',
    outcome: 'Greater participation in education, skills development and dignified work.',
    image: '/agaseke-weaving.png', imageAlt: 'Basket craft detail representing skill and shared work',
  },
  {
    slug: 'organizational-accountability',
    title: 'Community mobilisation & partnerships',
    summary: 'Build collaborative, sustainable support systems with local leaders, healthcare providers and development partners.',
    overview: 'We aim to bring together families, local authorities, health facilities, civil society and development partners to respond to community needs responsibly.',
    challenges: ['Limited coordination of services and community support', 'Need for evidence, accountability and sustainable partnerships'],
    objectives: ['Strengthen partnerships and community participation', 'Promote transparent, evidence-informed action'],
    activities: ['Collaborate with local leadership and healthcare institutions', 'Mobilise community resources and development partners', 'Develop research, monitoring, evaluation and advocacy'],
    beneficiaries: 'Vulnerable people, families, community leaders, service providers and partner organisations.',
    outcome: 'A stronger, coordinated support network guided by community needs.',
    image: '/agaseke-weaving.png', imageAlt: 'Woven basket pattern representing shared responsibility',
  },
]

export const targets = [
  { value: '5,000', label: 'vulnerable people receiving documented support' },
  { value: '3,500', label: 'children, adolescents and young adults' },
  { value: '4,000', label: 'completed clinical referrals or treatment linkages' },
  { value: '2,000', label: 'caregivers receiving structured support' },
  { value: '50,000', label: 'community members reached through awareness' },
  { value: '1,000', label: 'participants entering rehabilitation or livelihoods' },
]

export const phases = [
  { year: '2027', title: 'Establishment & pilot', text: 'Legal establishment, essential staffing, referral pathways and initial beneficiary support.' },
  { year: '2028', title: 'Consolidation & expansion', text: 'Strengthen pilot districts, partnerships, caregiver support and livelihood placements.' },
  { year: '2029', title: 'Regional growth', text: 'Extend partnerships, rehabilitation opportunities and outcome measurement.' },
  { year: '2030', title: 'Broader national reach', text: 'Progressively extend referral networks and evaluate effectiveness.' },
  { year: '2031', title: 'Sustainability', text: 'Consolidate selected networks, evaluate outcomes and plan the next strategy.' },
]

export const navTranslations = {
  en: { home: 'Home', about: 'About us', programs: 'Programmes', impact: 'Our impact', resources: 'Resources', gallery: 'Gallery', involved: 'Get involved', contact: 'Contact', donate: 'Donate', notice: 'Proposed organization · Registration approval pending' },
  rw: { home: 'Ahabanza', about: 'Tumenye', programs: 'Gahunda zacu', impact: 'Ibyagezweho', resources: 'Ibikoresho', gallery: 'Amafoto', involved: 'Fatanya natwe', contact: 'Twandikire', donate: 'Tanga inkunga', notice: 'Umuryango uteganyijwe · Witegereje kwemezwa n’amategeko' },
  fr: { home: 'Accueil', about: 'À propos', programs: 'Nos programmes', impact: 'Notre impact', resources: 'Ressources', gallery: 'Galerie', involved: 'S’engager', contact: 'Contact', donate: 'Faire un don', notice: 'Organisation proposée · En attente d’approbation officielle' },
}

export const keyTranslations = {
  en: {
    kicker: 'MENTAL HEALTH. DIGNITY. COMMUNITY.', headline: 'Together We Heal, Grow and Belong.', intro: 'We work toward a Rwanda where people experiencing mental health challenges receive compassionate care, live with dignity and take part in family and community life.',     getInvolved: 'Get involved', support: 'Support our mission', discover: 'Explore our programmes', who: 'Weaving a stronger safety net', whoText: 'The Agaseke basket is made stronger by every strand. We bring families, qualified care, communities and opportunity together so no one faces mental health challenges alone.', learn: 'Learn more', programsTitle: 'Our five priority programmes', programsIntro: 'Our priorities connect mental healthcare, family support, social inclusion, education and livelihoods with community partnerships.', proposed: 'Proposed 2027–2031 targets', targetsNote: 'Planning ambitions, not achieved results. Targets remain subject to needs assessment, funding and partner capacity.', approach: 'A recovery journey woven together', faith: 'Compassion in action', faithText: 'Inspired by Christian compassion and the teachings of Jesus Christ, we serve every person with dignity. Assistance is available regardless of faith or belief.', stories: 'Ideas, learning & updates', storiesIntro: 'Community updates and learning based on the needs expressed by families.', involvedTitle: 'Get involved', volunteer: 'Become a volunteer', partner: 'Explore partnership', donate: 'Support our mission', noOne: 'No one should face mental health challenges alone.', cta: 'Help expand access to care, strengthen families and create opportunities for inclusion and sustainable livelihoods.', contactUs: 'Get in touch', proposedLabel: 'PROPOSED · NOT ACHIEVED', care: 'Care', protection: 'Protection', inclusion: 'Inclusion', empowerment: 'Empowerment', clinicalNotice: 'Clinical assessment, diagnosis, prescribing and treatment remain the responsibility of qualified, authorized healthcare professionals.', formNotice: 'Online enquiries are not yet available. This form does not send or store your information.', readMore: 'Explore programme', overview: 'Programme overview', challenges: 'Challenges addressed', objectives: 'Objectives', activities: 'Planned activities', beneficiaries: 'Intended beneficiaries', outcomes: 'Expected outcomes', resources: 'Related resources', supportProgram: 'Support this programme', enquiry: 'Contact about partnership', registration: 'Registration status', proposalStatus: 'National NGO registration dossier prepared for the Rwanda Governance Board (RGB). Registration approval has not been confirmed.', adminPreview: 'Content studio preview', adminNotice: 'This is an unauthenticated, non-persistent preview. Do not enter personal data. CMS editing and publishing are not enabled until a secure backend is connected.', availableSoon: 'Community consultation update', subscribe: 'Newsletter sign-up is not active in this preview.', },
  rw: {
    kicker: 'UBUZIMA BWO MU MUTWE. AGACIRO. UMURYANGO.', headline: 'Dukire, dutere imbere kandi twibanire hamwe.', intro: 'Twubaka u Rwanda rwita kuri bose kandi rutagira uwo ruheza, aho abantu bafite ibibazo by’ubuzima bwo mu mutwe babona ubuvuzi, uburinzi n’amahirwe yo gutera imbere.',     getInvolved: 'Fatanya natwe', support: 'Shyigikira intego yacu', discover: 'Menya gahunda zacu', who: 'Dukomeza urusobe rw’ubufasha', whoText: 'Agaseke gakomera uko buri rushyi rwongerwamo. Duhuza imiryango, ubuvuzi bw’ababifitiye ubumenyi, abaturage n’amahirwe kugira ngo hatagira uhangana n’ibibazo by’ubuzima bwo mu mutwe wenyine.', learn: 'Menya byinshi', programsTitle: 'Ubufasha bufatanye. Inshingano dusangiye.', programsIntro: 'Gahunda zirindwi zishyize imbere icyubahiro, gukira no kubana neza.', proposed: 'Intego ziteganyijwe za 2027–2031', targetsNote: 'Ni intego zo guteganya, si ibyagezweho. Zizaterwa n’isuzuma ry’ibikenewe, inkunga n’ubushobozi bw’abafatanyabikorwa.', approach: 'Urugendo rwo gukira ruhujwe', faith: 'Impuhwe zishyirwa mu bikorwa', faithText: 'Duhumekwa n’impuhwe za gikristo n’inyigisho za Yesu Kristo, tugaha buri wese agaciro. Ubufasha buratangwa hatitawe ku myemerere.', stories: 'Ubumenyi n’amakuru mashya', storiesIntro: 'Tuzajya dusangiza amakuru yagenzuwe uko umuryango uzagenda ukura. Nta buhamya cyangwa nkuru z’abagenerwabikorwa bizatangazwa bitabanje kugenzurwa no kwemererwa.', involvedTitle: 'Nawe ufite umwanya hano', volunteer: 'Ba umukorerabushake', partner: 'Fatanya natwe', donate: 'Shyigikira intego yacu', noOne: 'Nta muntu ukwiye guhangana n’ibibazo by’ubuzima bwo mu mutwe wenyine.', cta: 'Dufatanyije twubake urusobe rukomeye rw’ubufasha, icyubahiro n’amahirwe mu Rwanda.', contactUs: 'Twandikire', proposedLabel: 'BITEGANYIJWE · SI IBYAGEZWEHO', care: 'Ubuvuzi', protection: 'Uburinzi', inclusion: 'Kudaheza', empowerment: 'Ubushobozi', clinicalNotice: 'Isuzuma, isuzuma ry’indwara, gutanga imiti n’ubuvuzi bikorwa n’abaganga babifitiye uburenganzira n’ubumenyi.', formNotice: 'Iyi demo ntitanga cyangwa ngo ibike ubutumwa. Hakenewe serivisi yizewe mbere yo kwakira amakuru bwite.', readMore: 'Menya iyi gahunda', overview: 'Incamake ya gahunda', challenges: 'Ibibazo igamije gukemura', objectives: 'Intego', activities: 'Ibikorwa biteganyijwe', beneficiaries: 'Abagenerwabikorwa bagenewe', outcomes: 'Ibyitezwe', resources: 'Ibikoresho bifitanye isano', supportProgram: 'Shyigikira iyi gahunda', enquiry: 'Twandikire ku bufatanye', registration: 'Imiterere y’iyandikwa', proposalStatus: 'Umuryango uteganyijwe nk’udaharanira inyungu ku rwego rw’igihugu, utegereje kwemezwa n’inzego zibishinzwe mu Rwanda.', adminPreview: 'Imbonerahamwe y’ubuyobozi', adminNotice: 'Iyi ni demo idafite uburyo bwo kwinjira cyangwa kubika amakuru. Ntushyiremo amakuru bwite. Guhindura no gutangaza bizakorwa gusa nyuma yo guhuza ububiko bwizewe.', availableSoon: 'Nta nkuru, raporo cyangwa abafatanyabikorwa byemejwe biratangazwa.', subscribe: 'Kwiyandikisha ku makuru mashya ntibirakora muri iyi demo.', },
  fr: {
    kicker: 'SANTÉ MENTALE. DIGNITÉ. COMMUNAUTÉ.', headline: 'Ensemble, guérissons, grandissons et appartenons.', intro: 'Construire un Rwanda compatissant et inclusif où toute personne vivant avec un trouble mental accède aux soins, à la protection et aux possibilités de s’épanouir.',     getInvolved: 'S’engager', support: 'Soutenir notre mission', discover: 'Découvrir nos programmes', who: 'Tisser un filet de soutien plus solide', whoText: 'Chaque fil renforce le panier Agaseke. Nous réunissons les familles, les professionnels qualifiés, les communautés et les opportunités afin que personne ne traverse seul les difficultés de santé mentale.', learn: 'En savoir plus', programsTitle: 'Des soins liés. Une responsabilité partagée.', programsIntro: 'Sept programmes pratiques fondés sur la dignité, le rétablissement et l’appartenance.', proposed: 'Objectifs proposés pour 2027–2031', targetsNote: 'Des ambitions de planification, et non des résultats atteints. Elles dépendent de l’évaluation des besoins, du financement et des capacités des partenaires.', approach: 'Un parcours de rétablissement tissé ensemble', faith: 'La compassion en action', faithText: 'Inspirés par la compassion chrétienne et les enseignements de Jésus-Christ, nous servons chacun avec dignité. L’aide est accessible sans distinction de foi ou de croyance.', stories: 'Idées, apprentissages et nouvelles', storiesIntro: 'Nous partagerons des informations vérifiées à mesure que l’organisation se développe. Aucun témoignage ni résultat ne sera publié sans vérification et consentement.', involvedTitle: 'Votre place est ici', volunteer: 'Devenir bénévole', partner: 'Devenir partenaire', donate: 'Soutenir notre mission', noOne: 'Personne ne devrait affronter seul les difficultés de santé mentale.', cta: 'Ensemble, construisons un réseau plus fort de soins, de dignité et de possibilités au Rwanda.', contactUs: 'Nous contacter', proposedLabel: 'PROPOSÉ · NON RÉALISÉ', care: 'Soins', protection: 'Protection', inclusion: 'Inclusion', empowerment: 'Autonomisation', clinicalNotice: 'L’évaluation clinique, le diagnostic, la prescription et le traitement relèvent de professionnels de santé qualifiés et autorisés.', formNotice: 'Cette prévisualisation n’envoie ni ne stocke les formulaires. Une connexion sécurisée est nécessaire avant de collecter des données personnelles.', readMore: 'Découvrir le programme', overview: 'Aperçu du programme', challenges: 'Défis abordés', objectives: 'Objectifs', activities: 'Activités prévues', beneficiaries: 'Bénéficiaires visés', outcomes: 'Résultats attendus', resources: 'Ressources associées', supportProgram: 'Soutenir ce programme', enquiry: 'Contact partenariat', registration: 'Statut d’enregistrement', proposalStatus: 'Organisation nationale à but non lucratif proposée, sous réserve d’enregistrement et d’approbation par les autorités rwandaises compétentes.', adminPreview: 'Aperçu de l’espace de contenu', adminNotice: 'Ceci est un aperçu sans authentification ni persistance. Ne saisissez pas de données personnelles. La gestion et la publication nécessitent une connexion sécurisée.', availableSoon: 'Aucun témoignage, rapport ou partenaire public vérifié n’est encore publié.', subscribe: 'L’inscription à la newsletter est inactive dans cet aperçu.', },
}
