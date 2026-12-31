export const me = {
  email: 'chandhru1506@gmail.com',
  phone: '+91 95972 96160',
  tel: 'tel:+919597296160',
  linkedin: 'https://www.linkedin.com/in/chandhru-veeramalai-689215219',
  resume: './Chandhru_iOS_Developer_Resume.pdf',
};

// Pasted into an ATS, email or chat by the "Copy summary" button.
export const summary = `Chandhru V, Senior Software Engineer (iOS)
Chennai, Tamil Nadu | 3.5+ years
Core: Swift, SwiftUI, UIKit, MVVM, Clean Architecture, Firebase, REST APIs. Also Flutter.
Current: Savyasasy Software Solutions, SchoolChimes (900+ schools, 200,000+ users)
Highlight: reduced app crash rate by 80-90%
Previous: MacAppStudio, digital exam platform and a three-app healthcare suite
Education: Master of Science, St. Joseph's College, Tiruchirappalli (2023)
Contact: ${me.email} | ${me.phone}
LinkedIn: ${me.linkedin}`;

// Headline numbers under the hero.
export const facts = [
  { to: 200000, suffix: '+', label: 'people use the app I work on' },
  { to: 900, suffix: '+', label: 'schools on SchoolChimes' },
  { text: '80–90%', label: 'reduction in app crash rate' },
  { to: 3.5, suffix: '+', label: 'years in mobile development' },
];

export const jobs = [
  { dates: 'Nov 2024 – Present', role: 'Senior Software Engineer, iOS', company: 'Savyasasy Software Solutions, Chennai',
    note: 'Promoted to Senior within two years. Employee of the Month.',
    points: ['Own iOS module development and performance for SchoolChimes, a school ERP and communication platform.', 'Reduced the crash rate by 80–90% by hardening exception handling and API integrations.', 'Optimised UI rendering and large-data handling for faster screens.', 'Designed and built two Flutter apps independently, both live.'] },
  { dates: 'May 2023 – Sep 2024', role: 'iOS Developer', company: 'MacAppStudio, Chennai',
    points: ['Built the iOS modules of Happy Testing, where students write exams with Apple Pencil on iPad and staff evaluate them. Handed over to the client.', 'Improved exam-submission reliability under high concurrent load.', 'Delivered the MediYoga Front Office iPad app end to end, from UI to API integration, and handed it over to the client.'] },
];

export const education = [
  { dates: '2021 – 2023', title: 'Master of Science', place: "St. Joseph's College (Autonomous), Tiruchirappalli" },
  { dates: '2018 – 2021', title: 'Bachelor of Science', place: 'Aadhavan College of Arts & Science, Tiruchirappalli' },
];

// One chapter per screen of the 3D phone, in the order of src/screens.js.
export const apps = [
  { name: 'SchoolChimes', line: 'School ERP and communication platform for students, teachers and parents.',
    points: ['Attendance, homework, announcements and performance tracking, used daily.', 'Instant updates and push notifications with Firebase Realtime Database and APNs.', 'Automation features that reduce manual work for teachers.'],
    live: true, status: 'Live app', where: 'Savyasasy, 2024 to present', tech: 'Swift, Firebase, APNs, REST APIs' },
  { name: 'Happy Testing', line: 'Exam app for iPad and iPhone: students write the exam, staff evaluate it.',
    points: ['Students write answers with Apple Pencil on iPad, alongside MCQ questions.', 'Staff create papers, evaluate answers and award marks, with multi-level evaluation.', 'Question banks, exam history and analytics for examiners.'],
    status: 'Client project, handed over', where: 'MacAppStudio', tech: 'Swift, iPad, iPhone, Apple Pencil, FastAPI, REST APIs' },
  { name: 'MediYoga', line: 'Healthcare suite of three connected apps: patients on iPhone, doctors and front office on iPad.',
    points: ['Front Office iPad app delivered end to end.', 'Real-time appointment tracking, patient status and payments.', 'Letter generation with digital signatures.'],
    status: 'Client project, handed over', where: 'MacAppStudio', tech: 'Swift, iPad, iPhone, REST APIs' },
  { name: 'Flutter apps', line: 'Two company tools, designed and built independently.',
    points: ['Voice Calling: record a message once and send it to a group as a call.', 'Business Management: sales, payments, invoices and bills in one place.', 'Built with AI-assisted development to deliver faster.'],
    live: true, status: 'Live apps', where: 'Savyasasy', tech: 'Flutter, Dart' },
];

export const side = [
  ['Construction Ecosystem', 'In testing', 'Quotations, approvals, attendance, salaries, materials and billing for construction companies. The web version is live for testing.'],
  ['AgriMithra', 'Personal project', 'Connects farmers, buyers and new growers: seed and plant sales, mandi prices and equipment rental.'],
  ['Zyra Marketplace', 'On hold', 'A Flutter marketplace that combines product listings with buyer and seller chat.'],
];

// [label, pattern to find in a job description]. Everyday words such as
// "Combine", "Swift" and "REST" are case-sensitive to avoid false matches.
export const skills = {
  'Languages and UI': [
    ['Swift', /\b(Swift|SWIFT)\b/], ['SwiftUI', /\bswift ?ui\b/i], ['UIKit', /\bui ?kit\b/i], ['Flutter', /\bflutter\b/i], ['Dart', /\bdart\b/i],
    ['Combine', /\bCombine\b/], ['Auto Layout', /\bauto ?layout\b/i], ['Storyboard/XIB', /\b(storyboards?|xibs?)\b/i], ['Diffable Data Source', /\bdiffable\b/i],
  ],
  Architecture: [
    ['MVVM', /\bmvvm/i], ['MVC', /\bmvc\b/i], ['Clean Architecture', /\bclean (code )?architecture\b/i], ['Coordinator', /\bcoordinator (pattern|architecture)|\bmvvm-c\b/i],
    ['Repository', /\brepository pattern\b/i], ['Dependency Injection', /\bdependency injection\b/i], ['SOLID', /\bSOLID\b/],
  ],
  Concurrency: [
    ['async/await', /\basync ?[/-]? ?await\b|\b(swift|structured) concurrency\b/i], ['TaskGroup', /\btask ?groups?\b/i], ['Actors', /\bactors?\b/i],
    ['@MainActor', /@?mainactor\b/i], ['GCD', /\bgcd\b|grand central dispatch/i], ['OperationQueue', /\boperation ?queues?\b/i],
  ],
  'Data and networking': [
    ['Core Data', /\bcore ?data\b/i], ['SwiftData', /\bswift ?data\b/i], ['Keychain', /\bkeychain\b/i], ['NSCache', /\bnscache\b/i],
    ['REST APIs', /\bREST(ful)?\b|\brestful\b|\brest apis?\b/], ['URLSession', /\burl ?session\b/i], ['Codable', /\bcodable\b/i], ['SSL Pinning', /\b(ssl|certificate)[ -]pinning\b/i],
    ['APNs', /\bapns?\b|push notifications?/i], ['FastAPI', /\bfastapi\b/i],
  ],
  Frameworks: [
    ['AVFoundation', /\bav ?foundation\b/i], ['Core Animation', /\bcore ?animation\b/i], ['Core Image', /\bcore ?image\b/i], ['MapKit', /\bmap ?kit\b/i],
    ['Core Location', /\bcore ?location\b/i], ['ARKit', /\bar ?kit\b/i], ['Core ML', /\bcore ?ml\b/i], ['Face ID', /\bface ?id\b|local ?authentication|biometric/i],
  ],
  Cloud: [
    ['Firebase', /\bfirebase\b/i], ['Firestore', /\bfirestore\b/i], ['Cloud Messaging', /\bcloud messaging\b|\bfcm\b/i], ['Crashlytics', /\bcrashlytics\b/i], ['AWS S3', /\bs3\b/i],
  ],
  'Testing and tools': [
    ['XCTest', /\bxctest\b|\bunit test/i], ['UI Testing', /\bui (tests?|testing)\b|\bxcuitest\b/i], ['Instruments', /\bInstruments\b|\bprofiling\b/], ['Xcode', /\bxcode\b/i],
    ['Git/GitHub', /\bgit(hub)?\b/i], ['TestFlight', /\btest ?flight\b/i], ['App Store Connect', /\bapp ?store\b/i], ['Postman', /\bpostman\b/i],
    ['Charles Proxy', /\bcharles\b/i], ['Figma', /\bfigma\b/i], ['Jira', /\bjira\b/i],
  ],
  Practice: [
    ['AI-assisted development', /\bai[- ](assisted|powered|driven)\b|\bclaude\b|\bcopilot\b|\bcursor\b/i], ['Apple HIG', /\bhig\b|human interface guidelines/i], ['Accessibility', /\baccessibility\b|\bvoiceover\b/i],
    ['Localization', /\blocali[sz]ation\b/i], ['Offline-first', /\boffline\b/i], ['Real-time chat', /\breal[- ]?time (chat|messaging)\b/i],
  ],
};

// Common in iOS job posts, not on the résumé. Shown openly so the match is honest.
export const others = [
  ['Objective-C', /\bobjective[- ]?c\b|\bobj-?c\b/i], ['CI/CD', /\bci ?\/ ?cd\b|continuous integration/i], ['Fastlane', /\bfastlane\b/i], ['GraphQL', /\bgraphql\b/i],
  ['RxSwift', /\brx ?swift\b/i], ['TCA', /\btca\b|composable architecture/i], ['VIPER', /\bviper\b/i], ['React Native', /\breact native\b/i], ['Kotlin', /\bkotlin\b/i],
  ['Realm', /\bRealm\b/], ['Alamofire', /\balamofire\b/i], ['WebSockets', /\bwebsockets?\b/i], ['StoreKit', /\bstore ?kit\b|in-app purchases?/i], ['WidgetKit', /\bwidget ?kit\b/i],
  ['HealthKit', /\bhealth ?kit\b/i], ['Core Bluetooth', /\bcore ?bluetooth\b|\bble\b/i], ['watchOS', /\bwatch ?os\b/i], ['visionOS', /\bvision ?os\b/i],
  ['Swift Package Manager', /\bspm\b|swift package manager/i], ['CocoaPods', /\bcocoa ?pods\b/i],
];

export const sampleJD = `Senior iOS Engineer
We need someone strong in Swift, SwiftUI and UIKit who has shipped to the App Store. You will work with MVVM, async/await, REST APIs, Core Data and push notifications, write unit tests, and use Instruments to keep the app fast. Firebase and CI/CD experience is a plus.`;
