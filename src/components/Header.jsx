// the site header: site name, tagline, and the problem statement.

// the header at the top of the page
function Header(props) {
  // read the site name from props
  const titleText = props.title;
  // read the tagline from props
  const subtitleText = props.subtitle;
  // return the header
  return (
    <header className="site-header">
      {/* a compass icon, then the site name */}
      <h1>🧭 {titleText}</h1>
      {/* tagline */}
      <h2>{subtitleText}</h2>
      {/* the problem statement: who it's for, the problem, why it matters */}
      <p>This app is for developers who want to see the most popular GitHub repositories for different programming languages and the types of programs written in that language. They face the problem of finding relevant and trending projects quickly, this matters because staying updated with popular repositories can help developers learn, contribute, and stay competitive in their field. This app provides live evidence of popular GitHub repositories for each language.
      </p>
    </header>
  );
}

// make Header available to other files
export default Header;
