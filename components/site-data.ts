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

export const programs: Program[] = [
  {
    slug: 'mental-health-care',
    title: 'Mental health care access',
    summary: 'Connecting people to qualified care and helping families navigate referrals and follow-up.',
    overview: 'AGASEKE Community will help eligible people reach appropriate mental health services through established health facilities and qualified professionals.',
    challenges: ['Limited access to assessment and specialist services', 'Interrupted treatment due to transport and essential costs', 'Difficulty navigating referrals and follow-up'],
    objectives: ['Improve access to assessment, treatment and follow-up', 'Reduce treatment-related financial barriers', 'Strengthen continuity between community and health services'],
    activities: ['Referral to qualified providers', 'Eligible transport and care-related assistance', 'Appointment follow-up and care coordination', 'Urgent referral to appropriate emergency services'],
    beneficiaries: 'People living with mental health conditions, with priority for children, adolescents and young adults experiencing poverty or family rejection.',
    outcome: 'More consistent connections to qualified care and reduced avoidable interruptions.',
    image: '/community-support.png', imageAlt: 'Community members speaking together outdoors',
  },
  {
    slug: 'family-support',
    title: 'Family support & protection',
    summary: 'Supporting caregivers, strengthening safe family relationships and preventing avoidable abandonment.',
    overview: 'Families and caregivers are essential partners in recovery. The programme will offer practical education, support networks and appropriate referrals.',
    challenges: ['Caregiver stress and limited support', 'Family rejection, neglect or abandonment', 'Safeguarding and reintegration needs'],
    objectives: ['Build caregiver knowledge and confidence', 'Prevent neglect and avoidable family separation', 'Connect people to appropriate social protection'],
    activities: ['Caregiver education and peer groups', 'Individual support planning with consent', 'Safe family reintegration where appropriate', 'Referral to protection and social services'],
    beneficiaries: 'Caregivers, families and people at risk of neglect, abandonment or homelessness.',
    outcome: 'Stronger support networks and safer, more informed family care.',
    image: '/community-gathering.png', imageAlt: 'A small community group in conversation',
  },
  {
    slug: 'financial-protection',
    title: 'Poverty prevention & financial protection',
    summary: 'Reducing practical cost barriers and linking people to social protection and livelihood pathways.',
    overview: 'Financial hardship can make continuity of care difficult. Support will be based on documented need, transparent criteria and available resources.',
    challenges: ['Transport and treatment-related expenses', 'Household financial strain and lost income', 'Limited access to social protection'],
    objectives: ['Reduce eligible care-related financial barriers', 'Connect households with relevant support', 'Promote financial confidence and independence'],
    activities: ['Needs assessment and targeted assistance', 'Health insurance and social protection navigation', 'Financial literacy and budgeting education', 'Savings group and livelihood referrals'],
    beneficiaries: 'People and households facing financial vulnerability related to mental health needs.',
    outcome: 'Fewer preventable cost barriers and stronger connections to available support.',
    image: '/agaseke-weaving.png', imageAlt: 'Hands weaving a traditional basket',
  },
  {
    slug: 'social-inclusion',
    title: 'Anti-stigma & social inclusion',
    summary: 'Building understanding, challenging discrimination and creating space for participation.',
    overview: 'Community awareness and respectful dialogue can reduce isolation and support people to participate in family, school and community life.',
    challenges: ['Stigma and misconceptions', 'Bullying and discrimination', 'Social isolation and reluctance to seek care'],
    objectives: ['Increase mental health understanding', 'Promote dignity and non-discrimination', 'Encourage inclusive community participation'],
    activities: ['Community awareness and dialogue', 'School-based education and anti-bullying', 'Peer-support groups', 'Engagement with community leaders and employers'],
    beneficiaries: 'Community members, schools, families, employers and people affected by mental health conditions.',
    outcome: 'More informed communities and stronger opportunities for belonging.',
    image: '/community-gathering.png', imageAlt: 'Community members gathered in a welcoming space',
  },
  {
    slug: 'rehabilitation-livelihoods',
    title: 'Rehabilitation, education & livelihoods',
    summary: 'Supporting recovery goals through learning, skills development and inclusive economic opportunities.',
    overview: 'Recovery includes meaningful participation and opportunity. The programme will connect people with suitable rehabilitation, education and livelihood partners.',
    challenges: ['Interrupted education and employment', 'Limited rehabilitation opportunities', 'Economic dependence and exclusion'],
    objectives: ['Support educational participation', 'Expand access to skills and rehabilitation', 'Develop sustainable livelihood pathways'],
    activities: ['Individual recovery and rehabilitation planning', 'School re-entry and retention support', 'Vocational training and apprenticeships', 'Supported employment and cooperatives'],
    beneficiaries: 'People ready to pursue rehabilitation, educational or livelihood opportunities, including young people.',
    outcome: 'Greater participation in education, rehabilitation and dignified work.',
    image: '/agaseke-weaving.png', imageAlt: 'Basket craft detail representing skill and shared work',
  },
  {
    slug: 'youth-protection',
    title: 'Children, adolescents & young adults',
    summary: 'Prioritizing young people with age-appropriate care coordination, safeguarding and family support.',
    overview: 'Mental health challenges can affect a young person’s development, education and future opportunities. Support will be age-appropriate and safeguarding-led.',
    challenges: ['Barriers to timely support', 'Risk of school disruption and bullying', 'Family rejection and protection concerns'],
    objectives: ['Promote access to appropriate support', 'Protect wellbeing, education and development', 'Strengthen caregiver and community responses'],
    activities: ['Referral to qualified services', 'School and family coordination', 'Safeguarding and protection referrals', 'Youth participation and peer support'],
    beneficiaries: 'Children, adolescents and young adults, especially those experiencing poverty, family rejection or social disadvantage.',
    outcome: 'Young people are better connected to care, protection and opportunities to thrive.',
    image: '/community-support.png', imageAlt: 'A young adult talking with a community member',
  },
  {
    slug: 'organizational-accountability',
    title: 'Organizational development & accountability',
    summary: 'Building the governance, safeguarding and transparent systems needed for responsible growth.',
    overview: 'AGASEKE Community is proposed and subject to registration approval. Its systems and partnerships will develop in step with legal approval, capacity and funding.',
    challenges: ['Need for sound governance and safeguards', 'Responsible management of funds and information', 'Building evidence and partner accountability'],
    objectives: ['Develop transparent governance and controls', 'Protect the safety and privacy of participants', 'Monitor progress and report responsibly'],
    activities: ['Governance and compliance development', 'Safeguarding and complaints procedures', 'Financial controls and public reporting', 'Monitoring, evaluation and learning'],
    beneficiaries: 'Participants, communities, partners, funders and the organization as it develops.',
    outcome: 'A more accountable, safe and sustainable organization able to grow responsibly.',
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
  en: { home: 'Home', about: 'About us', programs: 'Our programs', impact: 'Our impact', resources: 'Resources', gallery: 'Gallery', involved: 'Get involved', contact: 'Contact', donate: 'Donate', notice: 'Proposed organization · Registration approval pending' },
  rw: { home: 'Ahabanza', about: 'Tumenye', programs: 'Gahunda zacu', impact: 'Ibyagezweho', resources: 'Ibikoresho', gallery: 'Amafoto', involved: 'Fatanya natwe', contact: 'Twandikire', donate: 'Tanga inkunga', notice: 'Umuryango uteganyijwe · Witegereje kwemezwa n’amategeko' },
  fr: { home: 'Accueil', about: 'À propos', programs: 'Nos programmes', impact: 'Notre impact', resources: 'Ressources', gallery: 'Galerie', involved: 'S’engager', contact: 'Contact', donate: 'Faire un don', notice: 'Organisation proposée · En attente d’approbation officielle' },
}

export const keyTranslations = {
  en: {
    kicker: 'MENTAL HEALTH. DIGNITY. COMMUNITY.', headline: 'Together We Heal, Grow and Belong.', intro: 'Building a compassionate and inclusive Rwanda where everyone living with mental health conditions has access to care, protection and opportunities to thrive.',     getInvolved: 'Get involved', support: 'Support our mission', discover: 'Discover our programs', who: 'Weaving a stronger safety net', whoText: 'The Agaseke basket is made stronger by every strand. We bring families, qualified care, communities and opportunity together so no one faces mental health challenges alone.', learn: 'Learn more', programsTitle: 'Connected care. Shared responsibility.', programsIntro: 'Seven practical programmes, woven together around dignity, recovery and belonging.', proposed: 'Proposed 2027–2031 targets', targetsNote: 'Planning ambitions, not achieved results. Targets remain subject to needs assessment, funding and partner capacity.', approach: 'A recovery journey woven together', faith: 'Compassion in action', faithText: 'Inspired by Christian compassion and the teachings of Jesus Christ, we serve every person with dignity. Assistance is available regardless of faith or belief.', stories: 'Ideas, learning & updates', storiesIntro: 'We will share verified programme updates and resources as the organization develops. No beneficiary stories or results are published without verification and consent.', involvedTitle: 'There is a place for you here', volunteer: 'Become a volunteer', partner: 'Explore partnership', donate: 'Support our mission', noOne: 'No one should face mental health challenges alone.', cta: 'Together, we can build a stronger network of care, dignity and opportunity across Rwanda.', contactUs: 'Get in touch', proposedLabel: 'PROPOSED · NOT ACHIEVED', care: 'Care', protection: 'Protection', inclusion: 'Inclusion', empowerment: 'Empowerment', clinicalNotice: 'Clinical assessment, diagnosis, prescribing and treatment remain the responsibility of qualified, authorized healthcare professionals.', formNotice: 'This preview does not send or store submissions. A secure service connection is needed before forms can collect personal information.', readMore: 'Explore programme', overview: 'Programme overview', challenges: 'Challenges addressed', objectives: 'Objectives', activities: 'Planned activities', beneficiaries: 'Intended beneficiaries', outcomes: 'Expected outcomes', resources: 'Related resources', supportProgram: 'Support this programme', enquiry: 'Contact about partnership', registration: 'Registration status', proposalStatus: 'Proposed national non-profit organization, subject to registration and approval by the relevant Rwandan authorities.', adminPreview: 'Content studio preview', adminNotice: 'This is an unauthenticated, non-persistent preview. Do not enter personal data. CMS editing and publishing are not enabled until a secure backend is connected.', availableSoon: 'No verified public stories, reports or partners are published yet.', subscribe: 'Newsletter sign-up is not active in this preview.', },
  rw: {
    kicker: 'UBUZIMA BWO MU MUTWE. AGACIRO. UMURYANGO.', headline: 'Dukire, dutere imbere kandi twibanire hamwe.', intro: 'Twubaka u Rwanda rwita kuri bose kandi rutagira uwo ruheza, aho abantu bafite ibibazo by’ubuzima bwo mu mutwe babona ubuvuzi, uburinzi n’amahirwe yo gutera imbere.',     getInvolved: 'Fatanya natwe', support: 'Shyigikira intego yacu', discover: 'Menya gahunda zacu', who: 'Dukomeza urusobe rw’ubufasha', whoText: 'Agaseke gakomera uko buri rushyi rwongerwamo. Duhuza imiryango, ubuvuzi bw’ababifitiye ubumenyi, abaturage n’amahirwe kugira ngo hatagira uhangana n’ibibazo by’ubuzima bwo mu mutwe wenyine.', learn: 'Menya byinshi', programsTitle: 'Ubufasha bufatanye. Inshingano dusangiye.', programsIntro: 'Gahunda zirindwi zishyize imbere icyubahiro, gukira no kubana neza.', proposed: 'Intego ziteganyijwe za 2027–2031', targetsNote: 'Ni intego zo guteganya, si ibyagezweho. Zizaterwa n’isuzuma ry’ibikenewe, inkunga n’ubushobozi bw’abafatanyabikorwa.', approach: 'Urugendo rwo gukira ruhujwe', faith: 'Impuhwe zishyirwa mu bikorwa', faithText: 'Duhumekwa n’impuhwe za gikristo n’inyigisho za Yesu Kristo, tugaha buri wese agaciro. Ubufasha buratangwa hatitawe ku myemerere.', stories: 'Ubumenyi n’amakuru mashya', storiesIntro: 'Tuzajya dusangiza amakuru yagenzuwe uko umuryango uzagenda ukura. Nta buhamya cyangwa nkuru z’abagenerwabikorwa bizatangazwa bitabanje kugenzurwa no kwemererwa.', involvedTitle: 'Nawe ufite umwanya hano', volunteer: 'Ba umukorerabushake', partner: 'Fatanya natwe', donate: 'Shyigikira intego yacu', noOne: 'Nta muntu ukwiye guhangana n’ibibazo by’ubuzima bwo mu mutwe wenyine.', cta: 'Dufatanyije twubake urusobe rukomeye rw’ubufasha, icyubahiro n’amahirwe mu Rwanda.', contactUs: 'Twandikire', proposedLabel: 'BITEGANYIJWE · SI IBYAGEZWEHO', care: 'Ubuvuzi', protection: 'Uburinzi', inclusion: 'Kudaheza', empowerment: 'Ubushobozi', clinicalNotice: 'Isuzuma, isuzuma ry’indwara, gutanga imiti n’ubuvuzi bikorwa n’abaganga babifitiye uburenganzira n’ubumenyi.', formNotice: 'Iyi demo ntitanga cyangwa ngo ibike ubutumwa. Hakenewe serivisi yizewe mbere yo kwakira amakuru bwite.', readMore: 'Menya iyi gahunda', overview: 'Incamake ya gahunda', challenges: 'Ibibazo igamije gukemura', objectives: 'Intego', activities: 'Ibikorwa biteganyijwe', beneficiaries: 'Abagenerwabikorwa bagenewe', outcomes: 'Ibyitezwe', resources: 'Ibikoresho bifitanye isano', supportProgram: 'Shyigikira iyi gahunda', enquiry: 'Twandikire ku bufatanye', registration: 'Imiterere y’iyandikwa', proposalStatus: 'Umuryango uteganyijwe nk’udaharanira inyungu ku rwego rw’igihugu, utegereje kwemezwa n’inzego zibishinzwe mu Rwanda.', adminPreview: 'Imbonerahamwe y’ubuyobozi', adminNotice: 'Iyi ni demo idafite uburyo bwo kwinjira cyangwa kubika amakuru. Ntushyiremo amakuru bwite. Guhindura no gutangaza bizakorwa gusa nyuma yo guhuza ububiko bwizewe.', availableSoon: 'Nta nkuru, raporo cyangwa abafatanyabikorwa byemejwe biratangazwa.', subscribe: 'Kwiyandikisha ku makuru mashya ntibirakora muri iyi demo.', },
  fr: {
    kicker: 'SANTÉ MENTALE. DIGNITÉ. COMMUNAUTÉ.', headline: 'Ensemble, guérissons, grandissons et appartenons.', intro: 'Construire un Rwanda compatissant et inclusif où toute personne vivant avec un trouble mental accède aux soins, à la protection et aux possibilités de s’épanouir.',     getInvolved: 'S’engager', support: 'Soutenir notre mission', discover: 'Découvrir nos programmes', who: 'Tisser un filet de soutien plus solide', whoText: 'Chaque fil renforce le panier Agaseke. Nous réunissons les familles, les professionnels qualifiés, les communautés et les opportunités afin que personne ne traverse seul les difficultés de santé mentale.', learn: 'En savoir plus', programsTitle: 'Des soins liés. Une responsabilité partagée.', programsIntro: 'Sept programmes pratiques fondés sur la dignité, le rétablissement et l’appartenance.', proposed: 'Objectifs proposés pour 2027–2031', targetsNote: 'Des ambitions de planification, et non des résultats atteints. Elles dépendent de l’évaluation des besoins, du financement et des capacités des partenaires.', approach: 'Un parcours de rétablissement tissé ensemble', faith: 'La compassion en action', faithText: 'Inspirés par la compassion chrétienne et les enseignements de Jésus-Christ, nous servons chacun avec dignité. L’aide est accessible sans distinction de foi ou de croyance.', stories: 'Idées, apprentissages et nouvelles', storiesIntro: 'Nous partagerons des informations vérifiées à mesure que l’organisation se développe. Aucun témoignage ni résultat ne sera publié sans vérification et consentement.', involvedTitle: 'Votre place est ici', volunteer: 'Devenir bénévole', partner: 'Devenir partenaire', donate: 'Soutenir notre mission', noOne: 'Personne ne devrait affronter seul les difficultés de santé mentale.', cta: 'Ensemble, construisons un réseau plus fort de soins, de dignité et de possibilités au Rwanda.', contactUs: 'Nous contacter', proposedLabel: 'PROPOSÉ · NON RÉALISÉ', care: 'Soins', protection: 'Protection', inclusion: 'Inclusion', empowerment: 'Autonomisation', clinicalNotice: 'L’évaluation clinique, le diagnostic, la prescription et le traitement relèvent de professionnels de santé qualifiés et autorisés.', formNotice: 'Cette prévisualisation n’envoie ni ne stocke les formulaires. Une connexion sécurisée est nécessaire avant de collecter des données personnelles.', readMore: 'Découvrir le programme', overview: 'Aperçu du programme', challenges: 'Défis abordés', objectives: 'Objectifs', activities: 'Activités prévues', beneficiaries: 'Bénéficiaires visés', outcomes: 'Résultats attendus', resources: 'Ressources associées', supportProgram: 'Soutenir ce programme', enquiry: 'Contact partenariat', registration: 'Statut d’enregistrement', proposalStatus: 'Organisation nationale à but non lucratif proposée, sous réserve d’enregistrement et d’approbation par les autorités rwandaises compétentes.', adminPreview: 'Aperçu de l’espace de contenu', adminNotice: 'Ceci est un aperçu sans authentification ni persistance. Ne saisissez pas de données personnelles. La gestion et la publication nécessitent une connexion sécurisée.', availableSoon: 'Aucun témoignage, rapport ou partenaire public vérifié n’est encore publié.', subscribe: 'L’inscription à la newsletter est inactive dans cet aperçu.', },
}
