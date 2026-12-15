import type { Lang } from './i18n/index.js';

export interface ChapterDefinition {
	slug: string;
	number: string;
	fileName: string;
	title: Record<Lang, string>;
	shortTitle: Record<Lang, string>;
	summary: Record<Lang, string>;
	category: Record<Lang, string>;
}

const FOUNDATIONS = { en: 'Foundations', de: 'Grundlagen' };
const SCIENCE = { en: 'Science & Evidence', de: 'Wissenschaft & Evidenz' };
const PRACTICE = { en: 'Practice & Safety', de: 'Praxis & Sicherheit' };
const EXERCISES = { en: 'Exercise Library', de: 'Übungsbibliothek' };
const ROUTINES = { en: 'Routines & Sources', de: 'Routinen & Quellen' };

/** Every chapter, in reading order. The markdown lives in `web/content/<lang>/<fileName>`. */
export const CHAPTER_DEFINITIONS: ChapterDefinition[] = [
	{
		slug: '01-what-is-lax-vox',
		number: '01',
		fileName: '01_What_Is_Lax_Vox.md',
		title: {
			en: 'What Is Lax Vox? Origins & Philosophy',
			de: 'Was ist Lax Vox? Ursprung & Philosophie'
		},
		shortTitle: { en: 'What Is Lax Vox?', de: 'Was ist Lax Vox?' },
		summary: {
			en: 'The name, the "form follows function" idea, multichannel biofeedback, and the path from Finnish glass resonance tubes to the modern silicone tube.',
			de: 'Der Name, das Prinzip „Form folgt Funktion“, multisensorisches Biofeedback und der Weg vom finnischen Glas-Resonanzrohr zum modernen Silikonschlauch.'
		},
		category: FOUNDATIONS
	},
	{
		slug: '02-equipment-tube-care',
		number: '02',
		fileName: '02_Equipment_and_Tube_Care.md',
		title: {
			en: 'Equipment, Materials & Tube Care',
			de: 'Ausrüstung, Material & Schlauchpflege'
		},
		shortTitle: { en: 'Equipment & Tube Care', de: 'Ausrüstung & Pflege' },
		summary: {
			en: 'Tube length, diameter and material, the right water bottle, why hardware-store tubing is a bad idea, and how to clean, sterilize and replace your tube.',
			de: 'Schlauchlänge, Durchmesser und Material, die passende Wasserflasche, warum Baumarkt-Schläuche ungeeignet sind, und wie du den Schlauch reinigst, sterilisierst und ersetzt.'
		},
		category: FOUNDATIONS
	},
	{
		slug: '03-how-it-works',
		number: '03',
		fileName: '03_How_It_Works.md',
		title: {
			en: 'How It Works: Backpressure, Bubbles & Acoustics',
			de: 'So wirkt es: Gegendruck, Blasen & Akustik'
		},
		shortTitle: { en: 'How It Works', de: 'So wirkt es' },
		summary: {
			en: 'Hydrostatic backpressure, the bubble "vibratory massage", lower vocal fold impact stress, and the domino effect of a lower larynx and wider pharynx.',
			de: 'Hydrostatischer Gegendruck, die „Vibrationsmassage“ der Blasen, geringere Aufprallkräfte auf die Stimmlippen und der Domino-Effekt von tieferem Kehlkopf und weiterem Rachen.'
		},
		category: SCIENCE
	},
	{
		slug: '04-water-depth',
		number: '04',
		fileName: '04_Water_Depth.md',
		title: {
			en: 'Water Depth: Shallow vs. Deep Bubbling',
			de: 'Eintauchtiefe: flaches vs. tiefes Blubbern'
		},
		shortTitle: { en: 'Water Depth', de: 'Eintauchtiefe' },
		summary: {
			en: 'Why 1–5 cm relaxes and 10–18 cm loads the vocal folds, the depth table from surface to clinical deep bubbling, and how to find your sweet spot.',
			de: 'Warum 1–5 cm entspannen und 10–18 cm die Stimmlippen belasten, die Tiefentabelle von der Oberfläche bis zum klinischen Tiefblubbern und wie du deinen Sweet Spot findest.'
		},
		category: SCIENCE
	},
	{
		slug: '05-sovt-comparison',
		number: '05',
		fileName: '05_SOVT_Comparison.md',
		title: {
			en: 'Lax Vox vs. Straws, Glass Tubes, Masks & Trills',
			de: 'Lax Vox vs. Strohhalm, Glasrohr, Maske & Lippenflattern'
		},
		shortTitle: { en: 'Lax Vox vs. Other SOVT', de: 'Lax Vox vs. andere SOVT' },
		summary: {
			en: 'Threshold-pressure tubes vs. flow-dependent straws, why diameter matters more than length, and when a narrow straw, mask or lip trill is the better tool.',
			de: 'Schwellendruck-Schlauch vs. flussabhängiger Strohhalm, warum der Durchmesser mehr zählt als die Länge, und wann Strohhalm, Maske oder Lippenflattern besser passen.'
		},
		category: SCIENCE
	},
	{
		slug: '06-research-evidence',
		number: '06',
		fileName: '06_Research_and_Evidence.md',
		title: {
			en: 'What the Research Shows',
			de: 'Was die Forschung zeigt'
		},
		shortTitle: { en: 'Research & Evidence', de: 'Forschung & Evidenz' },
		summary: {
			en: 'Findings for singers, teachers and voice disorders — what is replicated, what is mixed, and which claims (stuttering, snoring) remain anecdotal.',
			de: 'Ergebnisse für Singende, Lehrkräfte und Stimmstörungen – was belegt ist, was uneinheitlich ist und welche Behauptungen (Stottern, Schnarchen) anekdotisch bleiben.'
		},
		category: SCIENCE
	},
	{
		slug: '07-setup-five-steps',
		number: '07',
		fileName: '07_Setup_and_Five_Step_Protocol.md',
		title: {
			en: 'Setup & the Five-Step Protocol',
			de: 'Aufbau & das Fünf-Schritte-Protokoll'
		},
		shortTitle: { en: 'Setup & Five Steps', de: 'Aufbau & fünf Schritte' },
		summary: {
			en: 'Filling the bottle, holding the tube, the "kiss" lip seal, and the canonical Sihvo & Denizoglu protocol from posture to everyday speech.',
			de: 'Flasche füllen, Schlauch halten, der „Kuss“-Lippenschluss und das klassische Protokoll nach Sihvo & Denizoglu von der Haltung bis zur Alltagssprache.'
		},
		category: PRACTICE
	},
	{
		slug: '08-dosage-session-length',
		number: '08',
		fileName: '08_Dosage_and_Session_Length.md',
		title: {
			en: 'Dosage, Session Length & the Fatigue Threshold',
			de: 'Dosierung, Übungsdauer & Ermüdungsschwelle'
		},
		shortTitle: { en: 'Dosage & Duration', de: 'Dosierung & Dauer' },
		summary: {
			en: 'Little and often: 2–5 minutes, 3–5 times a day, 1-minute micro-resets for heavy speakers, and why 7–10+ minute sessions backfire.',
			de: 'Wenig und oft: 2–5 Minuten, 3–5-mal täglich, 1-Minuten-Resets für Vielsprechende und warum Einheiten über 7–10 Minuten nach hinten losgehen.'
		},
		category: PRACTICE
	},
	{
		slug: '09-troubleshooting',
		number: '09',
		fileName: '09_Troubleshooting.md',
		title: {
			en: 'Troubleshooting Common Mistakes',
			de: 'Typische Fehler & Lösungen'
		},
		shortTitle: { en: 'Troubleshooting', de: 'Fehler & Lösungen' },
		summary: {
			en: 'No bubbles, no tone, puffed cheeks, jaw tension, throat strain or dizziness — the likely cause and the immediate fix for each.',
			de: 'Keine Blasen, kein Ton, aufgeblähte Wangen, Kieferspannung, Halsdruck oder Schwindel – die wahrscheinliche Ursache und die sofortige Korrektur.'
		},
		category: PRACTICE
	},
	{
		slug: '10-safety-contraindications',
		number: '10',
		fileName: '10_Safety_and_Contraindications.md',
		title: {
			en: 'Safety, Contraindications & When to See a Doctor',
			de: 'Sicherheit, Kontraindikationen & wann zum Arzt'
		},
		shortTitle: { en: 'Safety & Red Flags', de: 'Sicherheit & Warnzeichen' },
		summary: {
			en: 'When to pause, respiratory (PEP) precautions, the 4-week hoarseness rule and red flags, and aerosol hygiene in studios and choirs.',
			de: 'Wann du pausieren solltest, Vorsichtsmaßnahmen wie bei PEP-Geräten, die 4-Wochen-Regel bei Heiserkeit mit Warnzeichen und Aerosol-Hygiene in Studio und Chor.'
		},
		category: PRACTICE
	},
	{
		slug: '11-exercises-foundation',
		number: '11',
		fileName: '11_Exercises_Foundation.md',
		title: {
			en: 'Exercises 1–6: Foundation & Breath Calibration',
			de: 'Übungen 1–6: Fundament & Atemkalibrierung'
		},
		shortTitle: { en: 'Ex. 1–6: Foundation', de: 'Üb. 1–6: Fundament' },
		summary: {
			en: 'Dry-tube airflow check, voiceless bubbles, the primal /hoo/ sustain, depth sweep, rhythmic pulses, and the /pu/ anti-nasal drill.',
			de: 'Trockener Luftstrom-Check, stimmlose Blasen, das Ur-/hu/, Tiefen-Sweep, rhythmische Impulse und die /pu/-Übung gegen Nasalität.'
		},
		category: EXERCISES
	},
	{
		slug: '12-exercises-pitch-range',
		number: '12',
		fileName: '12_Exercises_Pitch_and_Range.md',
		title: {
			en: 'Exercises 7–13: Pitch, Range & Register Blending',
			de: 'Übungen 7–13: Tonhöhe, Umfang & Registerausgleich'
		},
		shortTitle: { en: 'Ex. 7–13: Pitch & Range', de: 'Üb. 7–13: Tonhöhe & Umfang' },
		summary: {
			en: 'Sigh glides, sirens, register leaps, five-tone scales, high-range airflow, simple melodies and repertoire phrases through the tube.',
			de: 'Seufzer-Glissandi, Sirenen, Registersprünge, Fünfton-Skalen, Höhe mit freiem Luftstrom, einfache Melodien und Repertoire-Phrasen durch den Schlauch.'
		},
		category: EXERCISES
	},
	{
		slug: '13-exercises-dynamics',
		number: '13',
		fileName: '13_Exercises_Dynamics_and_Conditioning.md',
		title: {
			en: 'Exercises 14–18: Dynamics, Stamina & Conditioning',
			de: 'Übungen 14–18: Dynamik, Ausdauer & Kräftigung'
		},
		shortTitle: { en: 'Ex. 14–18: Dynamics', de: 'Üb. 14–18: Dynamik' },
		summary: {
			en: 'Crescendo ladder, messa di voce, Morse-code patterns, the depth pyramid, and supervised tube-pushing bursts for weak voices.',
			de: 'Crescendo-Leiter, Messa di Voce, Morsecode-Muster, die Tiefenpyramide und betreute Stoßübungen für schwache Stimmen.'
		},
		category: EXERCISES
	},
	{
		slug: '14-exercises-carryover',
		number: '14',
		fileName: '14_Exercises_Carryover.md',
		title: {
			en: 'Exercises 19–22: Carryover into Speech & Singing',
			de: 'Übungen 19–22: Transfer in Sprechen & Singen'
		},
		shortTitle: { en: 'Ex. 19–22: Carryover', de: 'Üb. 19–22: Transfer' },
		summary: {
			en: 'Weaning off the tube in three steps, tube-off resonance matching, the speech carryover ladder, and tube-to-lyric contrast.',
			de: 'Den Schlauch in drei Schritten abgewöhnen, Resonanz ohne Schlauch abgleichen, die Sprech-Transferleiter und der Wechsel Schlauch–Liedtext.'
		},
		category: EXERCISES
	},
	{
		slug: '15-training-routines',
		number: '15',
		fileName: '15_Training_Routines.md',
		title: {
			en: 'Ready-to-Use Training Routines',
			de: 'Fertige Trainingsroutinen'
		},
		shortTitle: { en: 'Training Routines', de: 'Trainingsroutinen' },
		summary: {
			en: 'Five time-boxed routines: a 3-minute warm-up, cool-down, teacher micro-reset, singer range builder, and a gentle return after a cold.',
			de: 'Fünf zeitlich festgelegte Routinen: 3-Minuten-Warm-up, Cool-down, Mikro-Reset für Lehrkräfte, Umfangstraining für Singende und sanfter Wiedereinstieg nach Infekt.'
		},
		category: ROUTINES
	},
	{
		slug: '16-sources-further-reading',
		number: '16',
		fileName: '16_Sources_and_Further_Reading.md',
		title: {
			en: 'Sources & Further Reading',
			de: 'Quellen & weiterführende Literatur'
		},
		shortTitle: { en: 'Sources', de: 'Quellen' },
		summary: {
			en: 'The studies, clinical guidelines, manuals and patient leaflets this guide is built on, grouped by topic.',
			de: 'Die Studien, klinischen Leitlinien, Handbücher und Patienteninformationen, auf denen dieser Leitfaden aufbaut, nach Thema geordnet.'
		},
		category: ROUTINES
	}
];
