// learnData.js: the text for the Learn view, as plain data.
// programTypes: one object per kind of programming (top row of cards)
//   name             the type, e.g. "Systems"
//   videoUrl         a YouTube video tutorial
//   siteUrl          an interactive site to practice on
//   siteName         the interactive site's name, for the link text
//   what             what this kind of programming is
//   who              who does it (jobs, hobbies)
//   why              why these languages are the usual choice
//   commonLanguages  the main languages, as one string (each has its own card below)
//   alsoUsed         other languages you'll see here, as one string
// languages: one object per language (second row of cards)
//   name             the language
//   searchName       how GitHub spells it in a search (C++ is cpp, C# is csharp)
//   videoUrl         a YouTube video tutorial
//   siteUrl          an interactive site to practice on
//   siteName         the interactive site's name, for the link text
//   usedFor          which program type(s) it's known for, as one string
//   summary          where it came from, and where it's used today
//   features         an array of short strings (key features)
//   likeIt           you might like it if...
//   dislikeIt        you might not if...
//   asFirstLanguage  is it a good place to start?

export const programTypes = [
  {
    name: "Systems",
    videoUrl: "https://www.youtube.com/watch?v=yK1uBHPdp30",
    siteUrl: "https://www.nand2tetris.org/",
    siteName: "Nand to Tetris",
    what: "The software that other software runs on: operating systems, device drivers, the firmware inside cars, routers and microwaves, databases, and the engines inside web browsers. Systems code talks to the hardware and manages memory directly, so it has to be fast and very reliable.",
    who: "Operating system and embedded engineers, people who build devices and hardware, and teams writing databases, browsers and other performance-critical tools. Computer science courses also use it to teach how computers work underneath.",
    why: "Systems languages compile straight to machine code and let you control memory yourself, with nothing running in the background to slow things down. C has been the standard for 50 years; Rust is the modern alternative built to prevent C's most common bugs.",
    commonLanguages: "C and Rust",
    alsoUsed: "C++, Go (for servers and tools), Zig, Assembly",
  },
  {
    name: "Web",
    videoUrl: "https://www.youtube.com/watch?v=zJSY8tbf_ys",
    siteUrl: "https://www.freecodecamp.org/learn/",
    siteName: "freeCodeCamp",
    what: "Websites and web apps. The front end is what runs in the browser: the page you see, click and type into. The back end runs on a server: it stores data, handles logins and sends pages to the browser.",
    who: "Front-end, back-end and full-stack (both) developers. Web development is the largest area of programming jobs, and common for freelancers and startups.",
    why: "Browsers only run one programming language, JavaScript, so every front end uses it (or TypeScript, which turns into JavaScript). The back end can be written in almost anything, but Node.js lets you use JavaScript there too, so one language covers both.",
    commonLanguages: "JavaScript",
    alsoUsed: "TypeScript, PHP, Python, Ruby, Java, C#. HTML and CSS describe the page and its style; they aren't programming languages, but every web developer needs them.",
  },
  {
    name: "Enterprise",
    videoUrl: "https://www.youtube.com/watch?v=vtPkZShrvXQ",
    siteUrl: "https://spring.io/guides",
    siteName: "Spring Guides",
    what: "Large business software: banking, insurance, airline booking, hospital records, inventory, and the internal tools big companies run on. These systems are worked on by many developers and kept running for years or decades, so reliability matters more than novelty.",
    who: "Developers at banks, large companies and government agencies, consultants, and back-end engineers.",
    why: "Java and C# are strict (they check types before the program runs), mature, and backed by large companies (Oracle and Microsoft). They have huge libraries and tools for big teams, and new versions rarely break old code.",
    commonLanguages: "Java",
    alsoUsed: "C#, Kotlin, Python, and COBOL (decades-old systems still running in banks and government)",
  },
  {
    name: "Games",
    videoUrl: "https://www.youtube.com/watch?v=gB1F9G0JXOo",
    siteUrl: "https://learn.unity.com/",
    siteName: "Unity Learn",
    what: "Video games, and the engines that run them. An engine (Unreal, Unity, Godot) is the reusable foundation: it draws graphics, runs physics and plays sound 60 or more times a second. Game code sits on top: the rules, characters and levels.",
    who: "Game programmers at studios, indie developers, hobbyists and modders, and people building simulations and VR.",
    why: "Engines need every bit of speed, so they're written in C++. The game itself is usually written in whatever language the engine uses: C# for Unity, C++ (or visual Blueprints) for Unreal, GDScript for Godot. Picking an engine often picks your language.",
    commonLanguages: "C++ and C#",
    alsoUsed: "GDScript (Godot), Lua and Luau (Roblox, and many games' mods), Python (tools)",
  },
  {
    name: "Mobile",
    videoUrl: "https://www.youtube.com/watch?v=fis26HvvDII",
    siteUrl: "https://developer.android.com/courses",
    siteName: "Android Basics",
    what: "Apps for phones and tablets. Mobile development deals with touch screens, small displays, battery life and publishing through the App Store or Google Play.",
    who: "Mobile developers at app companies and startups, and freelancers building apps for clients.",
    why: "Each platform has an official language and toolset: Swift and Xcode for Apple, Kotlin and Android Studio for Android. Cross-platform frameworks (React Native with JavaScript, Flutter with Dart) let one codebase run on both, at some cost in polish and control.",
    commonLanguages: "Swift and Kotlin",
    alsoUsed: "Java (older Android apps), Dart (Flutter), JavaScript (React Native), Objective-C (older iPhone apps)",
  },
  {
    name: "Data and automation",
    videoUrl: "https://www.youtube.com/watch?v=r-uOLxNrNk8",
    siteUrl: "https://www.kaggle.com/learn",
    siteName: "Kaggle Learn",
    what: "Finding patterns in data (spreadsheets, databases, survey results), making charts, training machine learning and AI models, and writing small scripts that do repetitive work for you: renaming files, cleaning spreadsheets, pulling reports.",
    who: "Data analysts, data scientists, machine learning engineers and researchers, and many non-programmers (accountants, marketers, office staff) who automate parts of their job.",
    why: "Python dominates because it's easy to read and has mature libraries for nearly every data task (pandas, NumPy, scikit-learn, PyTorch), plus notebooks that mix code, notes and charts. SQL is essential for getting data out of databases. R is popular in statistics and academia.",
    commonLanguages: "Python",
    alsoUsed: "SQL, R, Julia",
  },
];

export const languages = [
  {
    name: "C",
    searchName: "c",
    videoUrl: "https://www.youtube.com/watch?v=KJgsSFOSQv0",
    siteUrl: "https://www.learn-c.org/",
    siteName: "learn-c.org",
    usedFor: "Systems",
    summary: "Created in 1972 at Bell Labs to write the Unix operating system. Still underneath Linux, much of Windows and macOS, and most embedded devices.",
    features: [
      "Manual memory management: you ask for memory and you give it back",
      "Pointers: variables that hold memory addresses",
      "A tiny language with few keywords and little built in",
      "Compiles to very fast machine code that runs on almost any chip",
    ],
    likeIt: "You want to understand how computers really work, you like small and simple tools, or you're interested in hardware and electronics.",
    dislikeIt: "You don't want mistakes to crash your program with little explanation (\"segmentation fault\"), or you'd rather have lists, text and other conveniences built in.",
    asFirstLanguage: "Common in university computer science, where it teaches the fundamentals. Hard going for self-learners who want to build something visible quickly.",
  },
  {
    name: "Rust",
    searchName: "rust",
    videoUrl: "https://www.youtube.com/watch?v=BpPEoZW5IiY",
    siteUrl: "https://doc.rust-lang.org/rust-by-example/",
    siteName: "Rust by Example",
    usedFor: "Systems",
    summary: "Reached version 1.0 in 2015, starting at Mozilla. Now used in the Linux kernel, Windows, Firefox, and at companies like Amazon and Cloudflare.",
    features: [
      "Ownership and the \"borrow checker\": the compiler catches memory bugs before the program runs",
      "Speed comparable to C and C++",
      "Cargo: one built-in tool for building, testing and adding libraries",
      "Unusually helpful error messages that often suggest the fix",
    ],
    likeIt: "You want C-level speed with far fewer crashes, and you like a strict compiler that catches your mistakes early.",
    dislikeIt: "You want quick results: the rules take weeks to click (people call it \"fighting the borrow checker\"), and there are fewer Rust jobs than C++ or Java jobs, though the number is growing.",
    asFirstLanguage: "Usually better as a second language, once you know the basics somewhere easier.",
  },
  {
    name: "JavaScript",
    searchName: "javascript",
    videoUrl: "https://www.youtube.com/watch?v=PkZNo7MFNFg",
    siteUrl: "https://javascript.info/",
    siteName: "javascript.info",
    usedFor: "Web",
    summary: "Created in 10 days in 1995 at Netscape. It runs in every web browser, and since Node.js (2009) on servers too. This site is written in it, with React.",
    features: [
      "Runs in any browser: nothing to install to get started",
      "Event-driven: code runs when the user clicks, types or scrolls",
      "async/await for waiting on the network without freezing the page",
      "The largest library collection of any language (npm), and frameworks like React, Vue and Angular",
    ],
    likeIt: "You want to see results on screen right away, build something you can share with a link, or have the most job openings to choose from.",
    dislikeIt: "Quirks bother you (\"5\" + 1 is \"51\", but \"5\" - 1 is 4), or you'd rather tools didn't change every year. Many teams use TypeScript to catch type mistakes JavaScript lets through.",
    asFirstLanguage: "One of the most common first languages, and you already have it in your browser.",
  },
  {
    name: "Java",
    searchName: "java",
    videoUrl: "https://www.youtube.com/watch?v=GoXwIVyNvX0",
    siteUrl: "https://www.learnjavaonline.org/",
    siteName: "learnjavaonline.org",
    usedFor: "Enterprise",
    summary: "Released by Sun Microsystems in 1995 with the slogan \"write once, run anywhere.\" A standard for big-business back ends, and the main Android language before Kotlin.",
    features: [
      "Static typing: you declare what type each value is, and the compiler checks it",
      "Object-oriented: code is organized into classes",
      "Garbage collection: memory is cleaned up for you",
      "The Java Virtual Machine runs the same program on Windows, Mac and Linux",
      "Big, stable frameworks such as Spring",
    ],
    likeIt: "You like structure and clear rules, want stable and plentiful jobs, or expect to work on large teams.",
    dislikeIt: "You dislike typing a lot of code for simple things (newer versions have trimmed this), or the formal, corporate feel.",
    asFirstLanguage: "A common first language in schools; AP Computer Science A uses it. It teaches good habits, but it feels slow going at first.",
  },
  {
    name: "C++",
    searchName: "cpp",
    videoUrl: "https://www.youtube.com/watch?v=vLnPwxZdW4Y",
    siteUrl: "https://www.learncpp.com/",
    siteName: "learncpp.com",
    usedFor: "Games",
    summary: "Released in 1985 as \"C with classes.\" The core of Unreal Engine and most big-budget games, and also browsers, Adobe software and financial trading systems.",
    features: [
      "The speed of C, plus classes and reusable templates",
      "Manual memory control, with \"smart pointers\" to help",
      "Huge: there are many ways to do the same thing",
      "Mostly compatible with C code",
    ],
    likeIt: "You want to work on big-budget games or engines, care about performance, and enjoy mastering a deep tool over years.",
    dislikeIt: "You want a small language you can learn fully: C++ is large and complex, compiles slowly, has C's crash risks, and its error messages can run for pages.",
    asFirstLanguage: "Hard, though some universities start with it.",
  },
  {
    name: "C#",
    searchName: "csharp",
    videoUrl: "https://www.youtube.com/watch?v=GhQdlIFylQ8",
    siteUrl: "https://www.learncs.org/",
    siteName: "learncs.org",
    usedFor: "Games, enterprise software",
    summary: "Introduced by Microsoft in 2000. The language of the Unity engine, and widely used for Windows apps and business websites (ASP.NET).",
    features: [
      "Static typing and garbage collection, like Java, with more modern conveniences",
      "Built into Unity: write a script, attach it to a game object",
      "The .NET platform runs on Windows, Mac and Linux",
      "Excellent tools (Visual Studio)",
    ],
    likeIt: "You want to make games quickly, especially indie or mobile games in Unity, or like Java's structure with fewer rough edges. The same skills carry over to business software jobs.",
    dislikeIt: "You want engine-level control (that's C++ territory), or would rather avoid a language closely tied to one company.",
    asFirstLanguage: "A good choice if games are what motivate you.",
  },
  {
    name: "Swift",
    searchName: "swift",
    videoUrl: "https://www.youtube.com/watch?v=comQ1-x2a1Q",
    siteUrl: "https://www.apple.com/swift/playgrounds/",
    siteName: "Swift Playgrounds",
    usedFor: "Mobile",
    summary: "Introduced by Apple in 2014 to replace Objective-C. Used for iPhone, iPad, Mac and Apple Watch apps.",
    features: [
      "Clean, modern syntax",
      "Optionals: the compiler makes you handle \"no value\", which prevents many crashes",
      "SwiftUI: describe a screen in a few lines of code",
      "Swift Playgrounds: an app for trying code and seeing results instantly",
    ],
    likeIt: "You use Apple devices, want to publish on the App Store, and like polished tools.",
    dislikeIt: "You want your skills to work everywhere: Swift is mostly Apple-only, building iPhone apps needs a Mac, and publishing costs $99 a year.",
    asFirstLanguage: "Good: Swift Playgrounds was designed for beginners.",
  },
  {
    name: "Kotlin",
    searchName: "kotlin",
    videoUrl: "https://www.youtube.com/watch?v=F9UC9DY-vIU",
    siteUrl: "https://play.kotlinlang.org/koans/overview",
    siteName: "Kotlin Koans",
    usedFor: "Mobile",
    summary: "Created by JetBrains (version 1.0 in 2016). Google's preferred language for Android since 2019. It runs alongside Java and can use any Java library.",
    features: [
      "Concise: often much less code than Java for the same job",
      "Null safety, like Swift's optionals",
      "Works with existing Java code and libraries",
      "Jetpack Compose for building screens; also used on servers",
    ],
    likeIt: "You want to build Android apps, or you know Java and want something shorter. The skills carry over to Java back-end jobs.",
    dislikeIt: "You want the biggest community outside Android (that's still Java), or have an older computer: Android Studio is heavy.",
    asFirstLanguage: "Workable, but most tutorials assume you've programmed before.",
  },
  {
    name: "Python",
    searchName: "python",
    videoUrl: "https://www.youtube.com/watch?v=rfscVS0vtbw",
    siteUrl: "https://www.learnpython.org/",
    siteName: "learnpython.org",
    usedFor: "Data and automation",
    summary: "Created by Guido van Rossum in 1991 with readability as the top goal. The leading language for data science and AI, and also used for web back ends (Django, Flask) and everyday scripts.",
    features: [
      "Reads close to plain English; indentation replaces curly braces",
      "No type declarations needed (dynamic typing)",
      "A big standard library plus hundreds of thousands of add-on packages",
      "Interactive: try a line and see the result immediately, or use Jupyter notebooks",
      "Slower than compiled languages, but its heavy math libraries run C code underneath",
    ],
    likeIt: "You want quick results with little setup, are interested in data, AI or science, want to automate everyday tasks, or are switching careers.",
    dislikeIt: "You need raw speed or want to build browser front ends or phone apps (Python isn't ideal there), or prefer a compiler that catches type mistakes before the program runs.",
    asFirstLanguage: "One of the most common first languages; many intro courses use it.",
  },
];
