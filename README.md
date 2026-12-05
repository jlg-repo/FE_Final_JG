Problem Statement:

A user needs somewhere to go to get general information on programming languages as well as detailed real world data on how languages are being used. Much of the discourse around programming languages is highly opinionated and that which is not, is often too technically dense for a newcomer to fully understand. I hope to make a site that acts as an icebreaker/bridge between total unawareness and more detailed dives. The other more complex problem I hope to address with the site is more general than personal: the rise of AI is leading to a de-emphasizing of language as a lower layer of abstraction to many move-fast-and-break-things types, when I think this choice is actually fundamental and will follow you throughout the entire project. There are also interesting intersections of the usage of AI and programming language theory/design that can be explored: for example, AIs can make usage of type systems like those found in Rust and Haskell which can help to constrain their more nondeterministic/hallucinatory tendencies, and if a user simply vibe codes with AI with no knowledge of programming languages, they may be making slower and more unsafe applications than they would if they even used AI to program in a more inherently fast or safe language. However, there are also cases where python and javascript simply are the best tool for the job. I want to help new programmers begin their journey with these nuances in mind to prevent pitfalls and spark some curiosity.


Sources:

Live data from the GitHub repository search API

https://docs.github.com/en/rest/search/search?apiVersion=2026-03-10#search-repositories

Tutorial links on the Learn page: one YouTube video and one interactive site per program type and language. Every link is listed in src/learnData.js (videoUrl, siteUrl).

Videos: freeCodeCamp.org on YouTube (https://www.youtube.com/@freecodecamp)

Interactive sites: Nand to Tetris, freeCodeCamp, Spring Guides, Unity Learn, Android Basics, Kaggle Learn, learn-c.org, Rust by Example, javascript.info, learnjavaonline.org, learncpp.com, learncs.org, Swift Playgrounds, Kotlin Koans, learnpython.org

Test Users:

William Brown (nontechnical), Benjamin Foss (technical)

Nontechnical user said that I should add tutorials at the bottom of the programming language cards so a user can just click on something and immediately start learning it if that sounds interesting to them. Technical user also said this, and extended it to that I should also do this for program type, not just for programming languages, ie. tutorials on systems programming, tutorials on web development, as this can include advice on how to use deployment tools like Railway and Vercel which is useful to know. That way, Syntax Atlas becomes a "one stop shop" because it can start a new programmer on their way to learning an entire stack from just the hyperlinks.

Changes made after user testing:

- Learn page: every program type and language card now ends with two tutorial links, a YouTube video and an interactive site.
- Learn page: a search box filters the cards as you type. It matches program type names, language names, and the program type each language is used for (so "web" also finds JavaScript).
- Live Data Search: a checkbox for each language on the Learn page. Tick one or more and press Search to see the most-starred repos across all of them; with none ticked, the typed search works as before. Typed searches for C++ and C# now work without spelling them cpp or csharp.