// import the stylesheet for the page layout
import "./App.css";
// bring in the useState hook from React
import { useState } from "react";
// bring in each component from the components folder
import Header from "./components/Header.jsx";
import SearchBox from "./components/SearchBox.jsx";
import RepoList from "./components/RepoList.jsx";

function App() {
  // search text state
  const [searchText, setSearchText] = useState("");
  // language state
  const [language, setLanguage] = useState("python");
  // search count state
  const [searchCount, setSearchCount] = useState(0);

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
    <div className="page">
      {/* header */}
      <Header title="Syntax Atlas" subtitle="Your guide to programming languages" />
      <main>
        {/* searchbox contains two props, the text and the handlers */}
        <SearchBox
          value={searchText}
          onSearchChange={handleSearchChange}
          onSearchSubmit={handleSearchSubmit}
        />
        {/* repository list */}
        <RepoList language={language} searchCount={searchCount} />
      </main>
      <footer className="site-footer">
        {/* data source */}
        <p>Data: live from the <a href="https://docs.github.com/en/rest/search/search#search-repositories">GitHub repository search API</a>.</p>
      </footer>
    </div>
  );
}

export default App;
