// import the stylesheet for the page layout
import "./App.css";
// bring in the useState hook from React
import { useState } from "react";
// bring in each component from the components folder
import Header from "./components/Header.jsx";
import SearchBox from "./components/SearchBox.jsx";
import RepoList from "./components/RepoList.jsx";
import NavBar from "./components/NavBar.jsx";
// the view components; Live Data Search has no file of its own (SearchBox + RepoList)
import LearnView from "./components/LearnView.jsx";
import AboutView from "./components/AboutView.jsx";
import Footer from "./components/Footer.jsx";

// the main App component


function App() {
  // search text state
  const [searchText, setSearchText] = useState("");
  // language state
  const [language, setLanguage] = useState("python");
  // search count state
  const [searchCount, setSearchCount] = useState(0);
  // dark mode state: starts on
  const [darkMode, setDarkMode] = useState(true);
  // the toggle button names the mode you'd switch TO
  const themeLabel = darkMode ? "Light Mode" : "Dark Mode";
  // which view is showing: "about", "learn" or "livecheck"; visitors land on About
  const [view, setView] = useState("about");
  // the boxes ticked right now, as searchNames (e.g. ["c", "cpp"]); changes on every click
  const [checkedLanguages, setCheckedLanguages] = useState([]);
  // a copy of checkedLanguages taken when Search is pressed. RepoList fetches from this one,
  // so ticking boxes doesn't fire a new GitHub request on every click, only on Search
  const [submittedLanguages, setSubmittedLanguages] = useState([]);

  // runs when any checkbox is ticked or unticked
  function handleCheckChange(event) {
    // the box's value is the language's searchName
    const name = event.target.value;
    // checked is the box's NEW state: true if it was just ticked
    if (event.target.checked) {
      // ticked: a new array with the old names plus this one (never .push into state)
      setCheckedLanguages([...checkedLanguages, name]);
    } else {
      // keeps every name except the one just unticked
      function keepOthers(item) {
        return item !== name;
      }
      // unticked: a new array without it
      setCheckedLanguages(checkedLanguages.filter(keepOthers));
    }
  }

  // runs when a NavBar button is pressed
  function handleViewChange(newView) {
    setView(newView);
  }

  // flips between dark and light mode
  function toggleDarkMode() {
    setDarkMode(!darkMode);
  }



  // runs every time the search box changes
  function handleSearchChange(event) {
    // read the text that is now in the box
    const typedText = event.target.value;
    // store it, React draws App and its children again
    setSearchText(typedText);
  }



  // runs when the Search button is pressed
  function handleSearchSubmit(event) {
    // stop the browser from reloading the page
    event.preventDefault();
    // lock in the ticked boxes; RepoList searches these if there are any
    setSubmittedLanguages(checkedLanguages);
    // no boxes ticked: search the typed text instead. Ticked boxes win over typed text
    if (checkedLanguages.length ===0) {
      // store searchText as the new language
      setLanguage(searchText);
    }
    // count this search, so RepoList fetches again even if the language is the same. This is here because when an error occured, and the language wasn't changed before searching again, nothing happened.
    setSearchCount(searchCount + 1);
  }

  // return the page
  return (
    <div className={darkMode ? "App dark-mode" : "App light-mode"}>
      <button className="theme-toggle" onClick={toggleDarkMode}>
        {themeLabel}
      </button>
    <div className="page">
      {/* header */}
      <Header title="Syntax Atlas" subtitle="Your guide to programming languages" />
            {/* navigation bar */}
      <NavBar onViewChange={handleViewChange} />

      <main>
        {/* show the view that is selected */}
        {view === "learn" && <LearnView />}
        {view === "about" && <AboutView />}
        {/* searchbox: the typed text, the checkboxes, and the handlers for both */}
        {view === "livecheck" && (
          <SearchBox
            value={searchText}
            language={language}
            onSearchChange={handleSearchChange}
            onSearchSubmit={handleSearchSubmit}
            checkedLanguages={checkedLanguages}
            submittedLanguages={submittedLanguages}
            onCheckChange={handleCheckChange}
          />
        )}
        {/* repository list: fetches for the submitted boxes, or the typed language if none */}
        {view === "livecheck" && (
          <RepoList
            language={language}
            searchCount={searchCount}
            submittedLanguages={submittedLanguages}
          />
        )}
      </main>
      <Footer />
    </div>
  </div>
  );
}
export default App;
