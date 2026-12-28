// Single source of truth for the AI course ("The Guessing Machine") on the company website.
// Used by the React pages (/ai-course, /ai-course/tamil, /ai-course/state/:s, /ai-course/:city),
// by server.js (server-rendered meta + readable HTML for crawlers and AI answer engines), and by
// generate-sitemap.js. Plain JS, no JSX, so Node can import it too.
//
// Keep these facts in step with the course itself (D:\Aadhirai-web\AI Paid Course).

export const COURSE_URL = 'https://learn.aadhiraiinnovations.com'
export const SITE = 'https://www.aadhiraiinnovations.com'
export const COURSE_PATH = '/ai-course'

// Regular price ₹499; Christmas and New Year offer ₹99 until OFFER_ENDS, the same date as the course server
// (OFFER_ENDS in "AI Paid Course"). The pages switch by themselves; rebuild after that date so the
// pre-rendered copies that crawlers read switch too.
const LIST_PRICE = 499
const OFFER_PRICE = 99
export const OFFER_ENDS = '2027-01-07T23:59:59+05:30'
export const offerOn = Date.now() <= Date.parse(OFFER_ENDS)
const PRICE = offerOn ? OFFER_PRICE : LIST_PRICE
export const offerNote = offerOn ? `Christmas and New Year offer: ₹${OFFER_PRICE} instead of ₹${LIST_PRICE}, for a limited time, until 7 January 2027.` : ''
export const offerNoteTa = offerOn ? `கிறிஸ்துமஸ், புத்தாண்டு சலுகை: ₹${LIST_PRICE}-க்குப் பதில் ₹${OFFER_PRICE}. 7 ஜனவரி 2027 வரை மட்டும்.` : ''

export const course = {
  name: 'The Guessing Machine: How AI Works and How to Use It',
  shortName: 'The Guessing Machine',
  provider: 'Aadhirai Innovations',
  priceINR: PRICE,
  listPriceINR: LIST_PRICE,
  accessMonths: 12,
  lessons: 20,
  hours: 4,
  languages: ['English', 'Tamil'],
  trialUrl: `${COURSE_URL}/course.html`,
  buyUrl: `${COURSE_URL}/ai-course#pricing`,
  oneLine:
    'An online AI course for beginners in English, Tamil, Hindi and Chinese: how AI really works and how to use ChatGPT, Gemini and other AI tools well, with live practice, games and a verifiable certificate. ' +
    `₹${PRICE} for one year. ${offerNote}`.trim(),
}

// The idea the whole course is built on, said plainly (answer-first, for search and AI answers).
export const keyFacts = [
  'AI chatbots like ChatGPT and Gemini do not think. They predict the next word, again and again, from patterns in what they have read.',
  'Because AI guesses, it can sound confident and still be wrong. The course teaches a 5-minute routine to check anything AI tells you.',
  'Every good prompt has three parts: Role (who the AI should be), Task (exactly what you need) and Limits (what it must not do, including "do not guess").',
  'You learn by doing: each lesson is a short film, a few key points, a game, live practice with real AI (Google Gemini) and a quick quiz.',
  'Made for people who do not write code: college students, shop and business owners, teachers, office staff, parents and job seekers.',
]

export const modules = [
  { n: 1, title: 'The guessing machine', sum: 'What AI really does when it "answers" you.' },
  { n: 2, title: 'The story of AI', sum: 'From 1950 to today, in simple steps.' },
  { n: 3, title: 'How AI reads', sum: 'Tokens: the pieces AI breaks your words into, and why Tamil uses more of them.' },
  { n: 4, title: 'The meter is always running', sum: 'Why AI apps have token limits, and why "unlimited" cannot last.' },
  { n: 5, title: 'The creativity dial', sum: 'Temperature: why the same question gets different answers.' },
  { n: 6, title: 'Confident and wrong', sum: 'Hallucinations: why AI invents things, and how to catch it.' },
  { n: 7, title: 'Role, Task, Limits', sum: 'The three-part prompt recipe that turns vague requests into clear answers.' },
  { n: 8, title: 'Say more with fewer words', sum: 'Token-saving prompts, and the truth about "caveman" prompting.' },
  { n: 9, title: 'How the professionals prompt', sum: 'The named prompting techniques AI teams actually use.' },
  { n: 10, title: 'What AI remembers', sum: 'The context window, explained as a desk that can only hold so much.' },
  { n: 11, title: 'Check before you trust', sum: 'A five-minute routine for verifying anything AI tells you.' },
  { n: 12, title: 'AI for everyday life', sum: 'Letters, messages, study plans, bills and forms, in English, Tamil or Hindi.' },
  { n: 13, title: 'Build your own assistant', sum: 'System instructions: set the rules once and reuse them every day.' },
  { n: 14, title: 'Make AI work for you', sum: 'Build simple AI agents, automate boring work and make videos, with no code.' },
  { n: 15, title: 'AI that can see', sum: 'Photos, screenshots, bills and handwriting.' },
  { n: 16, title: 'AI at work', sum: 'Find the tasks in your job or business that AI can take off your plate.' },
  { n: 17, title: 'Big brain, small brain', sum: 'LLMs and SLMs (large and small language models), and why we need both.' },
  { n: 18, title: 'The hardware wall', sum: 'What it really takes to build and run an AI model: chips, memory and power.' },
  { n: 19, title: 'Safe, fair and scam-proof', sum: 'Bias, privacy, voice-clone scams, and using AI honestly for studies.' },
  { n: 20, title: 'Your future with AI', sum: 'New jobs and careers, just like when computers and the internet arrived.' }
]

export const steps = [
  { title: 'Watch', text: 'A short film with narration explains the idea.' },
  { title: 'Learn', text: 'Three key points, each with how it works and a real example.' },
  { title: 'Play', text: 'A quick game makes the idea click.' },
  { title: 'Try with AI', text: 'Practise with real AI right inside the lesson. No ChatGPT account needed.' },
  { title: 'Quiz', text: 'Five questions to check you understood. Get 4 right to pass; every retry brings new questions.' },
]

export const audiences = [
  { who: 'College students', why: 'Study plans, notes, project help and interview practice, without copying or being fooled by made-up facts.' },
  { who: 'Shop and business owners', why: 'Customer messages, price lists, festival offers and replies on WhatsApp, in Tamil or English.' },
  { who: 'Teachers', why: 'Lesson plans, question papers and parent messages in minutes.' },
  { who: 'Office staff', why: 'Emails, reports, summaries and Excel help that save hours every week.' },
  { who: 'Parents and families', why: 'Understand what children use, spot AI scams and fake news, and use AI safely at home.' },
  { who: 'Job seekers', why: 'Resumes, cover letters and mock interviews, plus the AI skills employers now ask for.' },
]

export const faqs = [
  { q: 'What is the best AI course for beginners in India?', a: 'Look for a course that explains how AI works in simple words, lets you practise with real AI, and teaches you to check AI answers. The Guessing Machine by Aadhirai Innovations does all three, in English, Tamil, Hindi and Chinese, for ₹' + PRICE + ' for one year, and you can try two lessons free.' },
  { q: 'Is there an AI course in Tamil?', a: 'Yes. The whole course, including lessons, games, quizzes and the AI guide, is available in Tamil and in English. You choose the language when you start and can switch any time.' },
  { q: 'Do I need a laptop, coding or a ChatGPT account?', a: 'No. A phone is enough, no coding is needed, and you practise with real AI inside the course. What you learn works in ChatGPT, Gemini, Copilot and other AI apps.' },
  { q: 'How much does the course cost?', a: `₹${PRICE} for one year of full access to all 20 lessons, live AI practice, 50 ready-to-use prompts and the certificate. ${offerNote} Two lessons are free to try without signing up. Nothing renews automatically.`.replace('  ', ' ') },
  { q: 'Do I get a certificate?', a: 'Yes. After you finish every lesson and a short final project (your own prompt for real work), you get a certificate of completion from Aadhirai Innovations with your name, a unique number and a QR code. Anyone can verify it online, and you can add it to LinkedIn or share it on WhatsApp and Instagram.' },
  { q: 'How does AI like ChatGPT actually work?', a: 'It predicts the next word, one piece at a time, based on patterns from a huge amount of text it was trained on. It does not look up facts or think like a person, which is why it can be confidently wrong. Lesson 1 of the course shows this with a game.' },
  { q: 'What is a good prompt?', a: 'A good prompt has three parts: Role (who the AI should be), Task (exactly what you need, with the details only you know) and Limits (what it must not do, such as "if you are not sure, say so; do not guess"). The course teaches this as Role, Task, Limits.' },
  { q: 'Can I learn from anywhere in India?', a: 'Yes. The course is fully online and works on any phone with internet, in every state and district of India, at your own pace.' },
]

// ---- Tamil copy for /ai-course/tamil (same facts, written for Tamil readers) ----
export const modulesTa = [
  { n: 1, title: "யூகிக்கும் இயந்திரம்", sum: "AI யோசிப்பதில்லை. அடுத்த வார்த்தையை யூகிக்கிறது." },
  { n: 2, title: "AI-யின் கதை", sum: "1950 முதல் இன்று வரை, 15 எளிய படிகளில்" },
  { n: 3, title: "AI எப்படிப் படிக்கிறது", sum: "AI வார்த்தைகளை டோக்கன்கள் எனும் சிறு துண்டுகளாகப் படிக்கிறது." },
  { n: 4, title: "மீட்டர் ஓடிக்கொண்டே இருக்கிறது", sum: "AI-க்கு ஏன் டோக்கன் வரம்புகள் உள்ளன" },
  { n: 5, title: "படைப்பாற்றல் டயல்", sum: "டெம்பரேச்சர் (temperature) என்பது AI-யின் படைப்பாற்றல் டயல்." },
  { n: 6, title: "நம்பிக்கையுடன் தவறு", sum: "AI நம்பிக்கையுடன் பேசியும் தவறாக இருக்கலாம்." },
  { n: 7, title: "பங்கு, வேலை, வரம்பு", sum: "ஒவ்வொரு நல்ல ப்ராம்ப்டுக்கும் மூன்று பகுதிகள்: பங்கு (Role), வேலை (Task), வரம்பு (Limits)." },
  { n: 8, title: "குறைந்த வார்த்தைகளில் அதிகம்", sum: "டோக்கன்களைச் சேமிக்கும் ப்ராம்ப்டிங்" },
  { n: 9, title: "நிபுணர்கள் எப்படி ப்ராம்ப்ட் செய்கிறார்கள்", sum: "தொழில்துறை நுட்பங்கள்" },
  { n: 10, title: "AI எதை நினைவில் வைக்கிறது", sum: "நீண்ட உரையாடல்களின் தொடக்கத்தை AI மறந்துவிடுகிறது." },
  { n: 11, title: "நம்பும் முன் சரிபாருங்கள்", sum: "முக்கியமான விஷயங்களுக்கு ஒரு AI பதிலை மட்டும் நம்பாதீர்கள்." },
  { n: 12, title: "அன்றாட வாழ்க்கைக்கு AI", sum: "செய்திகள், கடிதங்கள், திட்டங்கள்: அன்றாட வேலைகளுக்கு AI." },
  { n: 13, title: "உங்கள் சொந்த AI உதவியாளர்", sum: "உங்கள் வேலைக்கு உங்கள் சொந்த AI உதவியாளரை உருவாக்கலாம்." },
  { n: 14, title: "AI-ஐ உங்களுக்காக வேலை செய்ய வையுங்கள்", sum: "AI ஏஜென்ட்கள், ஆட்டோமேஷன், AI வீடியோக்கள், கோட் இல்லாமல்" },
  { n: 15, title: "பார்க்கும் AI", sum: "AI புகைப்படங்களையும் படிக்க முடியும்." },
  { n: 16, title: "வேலையில் AI", sum: "சில வேலைகளில் AI உங்களை வேகமாக்கும், சிலவற்றில் மெதுவாக்கும்." },
  { n: 17, title: "பெரிய மூளை, சிறிய மூளை", sum: "LLM, SLM, இரண்டும் ஏன் தேவை" },
  { n: 18, title: "ஹார்ட்வேர் சுவர்", sum: "AI-ஐ உருவாக்கவும் இயக்கவும் என்ன தேவை" },
  { n: 19, title: "பாதுகாப்பு, நியாயம், மோசடி எச்சரிக்கை", sum: "AI-ஐப் பாதுகாப்பாகவும் நியாயமாகவும் பயன்படுத்துங்கள்; குரல் மோசடிகளைக் கண்டுபிடியுங்கள்." },
  { n: 20, title: "AI-யுடன் உங்கள் எதிர்காலம்", sum: "AI உலகை எப்படி நல்லதாக மாற்றுகிறது, புதிய வேலை வாய்ப்புகள்" }
]
export const keyFactsTa = [
  'ChatGPT, Gemini போன்ற AI யோசிப்பதில்லை. படித்தவற்றின் வடிவங்களை வைத்து அடுத்த வார்த்தையை மீண்டும் மீண்டும் யூகிக்கிறது.',
  'AI யூகிப்பதால், நம்பிக்கையுடன் பேசியும் தவறாக இருக்கலாம். AI சொல்வதை 5 நிமிடத்தில் சரிபார்க்கும் வழியைப் பாடநெறி கற்றுத்தருகிறது.',
  'ஒவ்வொரு நல்ல ப்ராம்ப்டுக்கும் மூன்று பகுதிகள்: பங்கு (AI யாராக இருக்க வேண்டும்), வேலை (சரியாக என்ன வேண்டும்), வரம்பு (என்ன செய்யக்கூடாது, "தெரியாவிட்டால் ஊகிக்காதே" உட்பட).',
  'செய்து கற்கிறீர்கள்: ஒவ்வொரு பாடத்திலும் ஒரு சிறு படம், முக்கியக் குறிப்புகள், ஒரு விளையாட்டு, உண்மையான AI-யுடன் (Google Gemini) நேரடிப் பயிற்சி, ஒரு சிறு வினாடி வினா.',
  'கோடிங் தெரியாதவர்களுக்காக உருவாக்கப்பட்டது: கல்லூரி மாணவர்கள், கடை மற்றும் தொழில் உரிமையாளர்கள், ஆசிரியர்கள், அலுவலக ஊழியர்கள், பெற்றோர், வேலை தேடுபவர்கள்.',
]
export const stepsTa = [
  { title: 'பாருங்கள்', text: 'குரலுடன் ஒரு சிறு படம் கருத்தை விளக்குகிறது.' },
  { title: 'கற்றுக்கொள்ளுங்கள்', text: 'மூன்று முக்கியக் குறிப்புகள், ஒவ்வொன்றும் உண்மை உதாரணத்துடன்.' },
  { title: 'விளையாடுங்கள்', text: 'ஒரு சிறு விளையாட்டு கருத்தைப் புரியவைக்கிறது.' },
  { title: 'AI-யுடன் முயலுங்கள்', text: 'பாடத்துக்குள்ளேயே உண்மையான AI-யுடன் பயிற்சி. ChatGPT கணக்கு தேவையில்லை.' },
  { title: 'வினாடி வினா', text: 'புரிந்ததைச் சரிபார்க்க ஐந்து கேள்விகள். 4 சரி என்றால் தேர்ச்சி; ஒவ்வொரு முறையும் புதிய கேள்விகள்.' },
]
export const audiencesTa = [
  { who: 'கல்லூரி மாணவர்கள்', why: 'படிப்புத் திட்டம், குறிப்புகள், ப்ராஜெக்ட் உதவி, நேர்காணல் பயிற்சி; பொய்த் தகவல்களில் ஏமாறாமல்.' },
  { who: 'கடை, தொழில் உரிமையாளர்கள்', why: 'வாடிக்கையாளர் செய்திகள், விலைப் பட்டியல், பண்டிகைச் சலுகைகள், WhatsApp பதில்கள், தமிழிலும் ஆங்கிலத்திலும்.' },
  { who: 'ஆசிரியர்கள்', why: 'பாடத் திட்டங்கள், வினாத்தாள்கள், பெற்றோருக்கான செய்திகள், சில நிமிடங்களில்.' },
  { who: 'அலுவலக ஊழியர்கள்', why: 'மின்னஞ்சல்கள், அறிக்கைகள், சுருக்கங்கள், Excel உதவி; வாரத்துக்குப் பல மணி நேரம் மிச்சம்.' },
  { who: 'பெற்றோர், குடும்பங்கள்', why: 'பிள்ளைகள் என்ன பயன்படுத்துகிறார்கள் என்று புரிந்து, AI மோசடிகளையும் பொய்ச் செய்திகளையும் கண்டறிய.' },
  { who: 'வேலை தேடுபவர்கள்', why: 'ரெஸ்யூம், கவர் லெட்டர், மாதிரி நேர்காணல்; நிறுவனங்கள் இப்போது கேட்கும் AI திறன்கள்.' },
]
export const faqsTa = [
  { q: 'தமிழில் AI பாடநெறி இருக்கிறதா?', a: 'ஆம். பாடங்கள், விளையாட்டுகள், வினாடி வினா, AI வழிகாட்டி எல்லாமே தமிழிலும் ஆங்கிலத்திலும் உள்ளன. தொடங்கும்போது மொழியைத் தேர்ந்தெடுக்கலாம், எப்போது வேண்டுமானாலும் மாற்றலாம்.' },
  { q: 'லேப்டாப், கோடிங் அல்லது ChatGPT கணக்கு தேவையா?', a: 'இல்லை. போன் போதும், கோடிங் தேவையில்லை. பாடத்துக்குள்ளேயே உண்மையான AI-யுடன் பயிற்சி செய்கிறீர்கள். கற்றது ChatGPT, Gemini போன்ற எல்லா AI செயலிகளிலும் வேலை செய்யும்.' },
  { q: 'கட்டணம் எவ்வளவு?', a: `ஒரு வருட முழு அணுகலுக்கு ₹${PRICE}: 20 பாடங்கள், நேரடி AI பயிற்சி, 50 தயார் ப்ராம்ப்ட்கள், சான்றிதழ். இரண்டு பாடங்கள் பதிவு இல்லாமல் இலவசம். தானாகப் புதுப்பிக்காது. ${offerNoteTa}`.trim() },
  { q: 'சான்றிதழ் கிடைக்குமா?', a: 'ஆம். எல்லாப் பாடங்களையும் ஒரு சிறு இறுதித் திட்டத்தையும் (உங்கள் வேலைக்கான உங்கள் சொந்த ப்ராம்ப்ட்) முடித்ததும் உங்கள் பெயர், தனி எண், QR குறியீடு கொண்ட Aadhirai Innovations சான்றிதழ் கிடைக்கும். யாரும் ஆன்லைனில் சரிபார்க்கலாம்; LinkedIn, WhatsApp, Instagram-ல் பகிரலாம்.' },
  { q: 'ChatGPT உண்மையில் எப்படி வேலை செய்கிறது?', a: 'பெரிய அளவு உரையில் கற்ற வடிவங்களை வைத்து, அடுத்த வார்த்தையை ஒவ்வொன்றாக யூகிக்கிறது. மனிதரைப் போல யோசிப்பதோ உண்மைகளைத் தேடுவதோ இல்லை; அதனால்தான் நம்பிக்கையுடன் தவறாகப் பேசலாம்.' },
  { q: 'இந்தியாவின் எந்த இடத்திலிருந்தும் படிக்கலாமா?', a: 'ஆம். பாடநெறி முழுவதும் ஆன்லைன். இணையம் உள்ள எந்த போனிலும், எந்த மாநிலம், மாவட்டத்திலிருந்தும் உங்கள் வேகத்தில் படிக்கலாம்.' },
]

// Main language(s) spoken in each state/UT, used to make state and district pages genuinely
// useful ("practise in your language"). The course itself is in English, Tamil, Hindi and Chinese; the AI practice
// accepts questions in any Indian language.
export const stateLanguages = {
  'Andhra Pradesh': 'Telugu', 'Arunachal Pradesh': 'English and Hindi', 'Assam': 'Assamese', 'Bihar': 'Hindi',
  'Chandigarh': 'Hindi and Punjabi', 'Chhattisgarh': 'Hindi', 'Dadra and Nagar Haveli': 'Gujarati and Hindi', 'Daman and Diu': 'Gujarati',
  'Delhi': 'Hindi', 'Goa': 'Konkani', 'Gujarat': 'Gujarati', 'Haryana': 'Hindi', 'Himachal Pradesh': 'Hindi',
  'Jammu and Kashmir': 'Kashmiri, Dogri and Urdu', 'Jharkhand': 'Hindi', 'Karnataka': 'Kannada', 'Kerala': 'Malayalam',
  'Ladakh': 'Ladakhi and Hindi', 'Lakshadweep': 'Malayalam', 'Madhya Pradesh': 'Hindi', 'Maharashtra': 'Marathi', 'Manipur': 'Manipuri',
  'Meghalaya': 'Khasi, Garo and English', 'Mizoram': 'Mizo', 'Nagaland': 'English and Nagamese', 'Odisha': 'Odia',
  'Puducherry': 'Tamil', 'Punjab': 'Punjabi', 'Rajasthan': 'Hindi', 'Sikkim': 'Nepali', 'Tamil Nadu': 'Tamil',
  'Telangana': 'Telugu', 'Tripura': 'Bengali', 'Uttar Pradesh': 'Hindi', 'Uttarakhand': 'Hindi', 'West Bengal': 'Bengali',
  'Andaman and Nicobar Islands': 'Hindi and Bengali',
}
export const languageOf = (state) => stateLanguages[state] || 'your language'

// Structured data for the main course page (Course + FAQPage + BreadcrumbList), shared by the
// React page and the server-rendered HTML so both say exactly the same thing.
export function courseSchema(url = `${SITE}${COURSE_PATH}`, { area, lang = 'en' } = {}) {
  const F = lang === 'ta' ? faqsTa : faqs, M = lang === 'ta' ? modulesTa : modules
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: course.name,
      description: course.oneLine,
      url,
      inLanguage: ['en-IN', 'ta-IN'],
      availableLanguage: course.languages,
      educationalLevel: 'Beginner',
      teaches: ['How AI chatbots work', 'Prompt writing (Role, Task, Limits)', 'Checking AI answers', 'Using AI for study, work and business', 'AI agents and automation without code'],
      provider: { '@type': 'Organization', name: course.provider, sameAs: SITE },
      offers: {
        '@type': 'Offer', price: String(course.priceINR), priceCurrency: 'INR', category: 'Paid', ...(offerOn ? { priceValidUntil: OFFER_ENDS.slice(0, 10) } : {}),
        availability: 'https://schema.org/InStock', url: course.buyUrl,
        ...(area ? { areaServed: area } : { areaServed: { '@type': 'Country', name: 'India' } }),
      },
      hasCourseInstance: {
        '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: `PT${course.hours}H`,
        courseSchedule: { '@type': 'Schedule', repeatFrequency: 'P1D', duration: 'PT15M', repeatCount: course.lessons },
        inLanguage: ['en-IN', 'ta-IN'],
      },
      educationalCredentialAwarded: 'Certificate of completion, verifiable online',
      syllabusSections: M.map((m) => ({ '@type': 'Syllabus', name: `${lang === 'ta' ? 'பாடம்' : 'Lesson'} ${m.n}: ${m.title}`, description: m.sum })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: F.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  }
}
