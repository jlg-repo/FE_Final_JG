// the site header: site name and tagline. The problem statement lives on About.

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
    </header>
  );
}

// make Header available to other files
export default Header;
