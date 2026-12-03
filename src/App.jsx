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
  const [darkMode, setDarkMode] = useState(true);
  const themeLabel = darkMode ? "Light Mode" : "Dark Mode";
  const [view, setView] = useState("about");

  function handleViewChange(newView) {
    setView(newView);
  }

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
    // store searchText as the new language
    setLanguage(searchText);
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
        {/* searchbox contains 4 props, the text, language and the handlers */}
        {view === "livecheck" && (
          <SearchBox
            value={searchText}
            language = {language}
        
            onSearchChange={handleSearchChange}
            onSearchSubmit={handleSearchSubmit}
          />
        )}
        {/* repository list */}
        {view === "livecheck" && <RepoList language={language} searchCount={searchCount} />}
      </main>
      <Footer />
    </div>
  </div>
  );
}
export default App;
