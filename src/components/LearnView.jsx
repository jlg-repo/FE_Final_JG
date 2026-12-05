// the Learn view. The main idea: different languages suit different kinds of programs.
// Two rows of cards from src/learnData.js: program types first, then languages.
// A search box above them hides the cards that don't match as you type.

// import the two cards this view reuses
import ProgramTypeCard from "./ProgramTypeCard.jsx";
import LanguageCard from "./LanguageCard.jsx";
// the card text, plus each card's tutorial links
import { programTypes, languages } from "../learnData.js";
// bring in the useState hook for the search text
import {useState} from "react";

// build one program type card from one object in programTypes
function makeProgramTypeCard(type) {
  return (
    <ProgramTypeCard
      key={type.name}
      name={type.name}
      what={type.what}
      who={type.who}
      why={type.why}
      commonLanguages={type.commonLanguages}
      alsoUsed={type.alsoUsed}
      videoUrl={type.videoUrl}
      siteUrl={type.siteUrl}
      siteName={type.siteName}
    />
  );
}

// build one language card from one object in languages
function makeLanguageCard(language) {
  return (
    <LanguageCard
      key={language.name}
      name={language.name}
      usedFor={language.usedFor}
      summary={language.summary}
      features={language.features}
      likeIt={language.likeIt}
      dislikeIt={language.dislikeIt}
      asFirstLanguage={language.asFirstLanguage}
      videoUrl={language.videoUrl}
      siteUrl={language.siteUrl}
      siteName={language.siteName}
    />
  );
} 

// the learn view
function LearnView() {
  // state: the search text. It lives here, not in App, because only this view uses it
  const [searchText, setSearchText] = useState("");
  // drop stray spaces and lowercase it, so "  Web" still matches "web"
  const searchTerm = searchText.trim().toLowerCase();

  // runs every time the search box changes
  function handleSearchChange(event) {
    setSearchText(event.target.value);
  }

  // does one language match? Its name OR its program type, so "web" finds JavaScript too
  function matchesLanguage(language) {
    return language.name.toLowerCase().includes(searchTerm) || language.usedFor.toLowerCase().includes(searchTerm);
  }

  // does one program type match? Checks its name
  function matchesType(type) {
    return type.name.toLowerCase().includes(searchTerm);
  }

  // keep only the matches, then turn them into cards. An empty search matches
  // everything, because every string includes ""
  const programTypeCards = programTypes.filter(matchesType).map(makeProgramTypeCard);
  const languageCards = languages.filter(matchesLanguage).map(makeLanguageCard);
  // true only when both rows came up empty
  const noMatches = programTypeCards.length === 0 && languageCards.length === 0;

  // return the view
  return (
    <section className="box">
      <h2>Learn</h2>
      {/* htmlFor and id link the label to the box; clicking the label focuses it */}
      <label htmlFor="learn-search">Search program types and languages</label>
      <div className="search-row">
        {/* a controlled input; no form or button, it filters as you type */}
        <input
          id="learn-search"
          type="text"
          value={searchText}
          onChange={handleSearchChange}
        />
      </div>
      {/* only when nothing matches */}
      {noMatches && <p>No matches found for "{searchText}"</p>}

      <h3 className="section-heading">Types of programs</h3>
      <div className="card-row">
        {programTypeCards}
      </div>

      <h3 className="section-heading">Languages</h3>
      <div className="card-row">
        {languageCards}
      </div>
    </section>
  );
}

// make LearnView available to other files
export default LearnView;
