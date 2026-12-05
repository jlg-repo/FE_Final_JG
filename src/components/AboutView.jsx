// the About view: what the site does, how to use it, and why it exists.
// Static JSX only, no props or state needed. This is the view a visitor lands on.

// the about view
function AboutView() {
  // return the view
  return (
    <section className="box about">
      {/* the heading for the whole view */}
      <h2>Welcome to Syntax Atlas</h2>
      {/* what the site is, in two sentences */}
      <p className="intro">
        Syntax Atlas is a starting point for people who are new to programming and
        wondering which language to learn. It won't tell you there's one right answer.
        Instead, it shows you that languages are tools built for different jobs, and
        gives you real data on how people use them.
      </p>

      {/* how to use the site: the buttons, in order */}
      <section>
        <h3>How to use this site</h3>
        <p>Use the buttons on the left, top to bottom:</p>
        {/* an ordered list, because the steps have an order */}
        <ol>
          <li>
            <strong>About</strong> (you are here): what the site is and why it exists.
          </li>
          <li>
            <strong>Learn</strong>: the main kinds of programming (systems, web, games,
            mobile, data and more) and the languages each one uses, then a card for each
            language: what it's like, and who might enjoy it. Use the search box to find a
            type or language quickly. Every card ends with a video tutorial and an
            interactive site, so you can start learning anything that catches your eye.
          </li>
          <li>
            <strong>Live Data Search</strong>: search any language and see the most-starred
            projects on GitHub right now, to find out what kinds of programs people are building with it.
            Tick several of the languages from the Learn page to compare their top projects side by side.
          </li>
        </ol>
      </section>

      {/* the problem statement: the problem and why it matters */}
      <section>
        <h3>Why this site exists</h3>
        <p>
          Most advice about programming languages is either strongly opinionated
          ("just learn X") or too technical for someone who's just starting. Syntax
          Atlas is meant to sit in between: a plain-language bridge from knowing nothing
          about languages to being ready for deeper reading. My hope is that visitors will begin to think about what kinds of programs they want to build, and be guided towards the best tools for that job.
        </p>
        <p>
          Choosing a language matters more than it might seem. It shapes how fast your
          program runs, which kinds of bugs you'll run into, and what tools and jobs are
          open to you, and it stays with you for the whole life of a project.
        </p>
        <p>
          That's still true in the age of AI coding tools. It's tempting to let an AI
          pick everything and never think about the language underneath, but the
          language still decides how fast and how safe the result is, and you'll have an easier time of things if you're not fighting your tools. Some languages
          even help keep AI on track: strict type systems, like Rust's or Haskell's, catch many
          mistakes before the code ever runs, and the more specific debugging information this provides is useful to both programmers and agents, however this comes at the cost of increased complexity. Other times, Python or JavaScript really
          is the best tool for the job. Knowing the difference helps you avoid common
          pitfalls, and hopefully makes you curious to learn more.
        </p>
      </section>

      {/* the problem statement: who it's for */}
      <section>
        <h3>Who it's for</h3>
        <p>
          New programmers: students, self-learners and career switchers who want to pick
          a first or second language (and maybe a specialty) without falling down a
          research rabbit hole or relying on hype and hearsay.
        </p>
      </section>

      {/* the persona: the author three years ago */}
      <section>
        <h3>Why I built it</h3>
        <p>
          I built this because I wish I had found a site like this when I was first starting out. I wanted to learn to program but
          knew nothing about languages, so I started with Python because that's where
          everyone seemed to start. It was months before I learned about things like
          memory management vs. garbage collection, type systems and how a computer
          actually runs code, and those ideas finally explained the bugs I'd been
          hitting all along. This site is the overview I wish I'd had: enough to get you
          up to speed on the different languages and what they're for, without
          requiring a deep dive.
        </p>
      </section>

    </section>
  );
}

// make AboutView available to other files
export default AboutView;
