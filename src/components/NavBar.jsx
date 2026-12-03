// the row of view buttons (About, Learn, Live Data Search).
// App owns the `view` state; NavBar only shows buttons and tells App which one was pressed.
// Class pattern: lifting state up, Week13/thursday/final/src/App.jsx (parent state + handler, child calls it)

// the navigation bar
function NavBar(props) {
  // read App's handler that changes the view
  const onViewChange = props.onViewChange;

  // one named handler per button; each tells App which view to show
  function handleLearnClick() {
    onViewChange("learn");
  }

  function handleLiveCheckClick() {
    onViewChange("livecheck");
  }

  function handleAboutClick() {
    onViewChange("about");
  }

  // return the nav
  return (
    <nav className="nav-bar">
      {/* one button per view; onClick gets the function, not a call */}

      <button onClick={handleAboutClick}>About</button>

      <button onClick={handleLearnClick}>Learn</button>
      <button onClick={handleLiveCheckClick}>Live Data Search</button>
    </nav>
  );
}

// make NavBar available to other files
export default NavBar;
