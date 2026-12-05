// search form: a text box, plus a checkbox for each language on the Learn page.
// App owns the text, the checked boxes and all three handlers

// the same language list the Learn page uses, so the boxes always match its cards
import { languages } from "../learnData.js";

function SearchBox(props) {
  // the text to show in the box, from App's state
  const currentText = props.value;
  // the function to call on every keystroke, from App
  const handleChange = props.onSearchChange;
  // the function to call when Search is pressed, from App
  const handleSubmit = props.onSearchSubmit;
  // the language that App holds
  const language = props.language;
  // the boxes ticked right now, from App's state
  const checkedLanguages = props.checkedLanguages;
  // the boxes that were ticked when Search was last pressed, from App's state
  const submittedLanguages = props.submittedLanguages;
  // the function to call when a box is ticked or unticked, from App
  const handleCheckChange = props.onCheckChange;

  // build one checkbox from one language. It's inside SearchBox so it can see
  // checkedLanguages and handleCheckChange
  function makeCheckbox(language) {
    return (
      // wrapping the input in its label makes the name clickable too
      <label key={language.searchName}>
        {/* a controlled checkbox: checked plays the part value plays for a text box */}
        <input type="checkbox" value={language.searchName}
               checked={checkedLanguages.includes(language.searchName)}
               onChange={handleCheckChange} />
        {language.name}
      </label>
    );
  }

  // was this language one of the submitted boxes?
  function wasSubmitted(language) {
    return submittedLanguages.includes(language.searchName);
  }

  // the name to show people: "C++", not GitHub's "cpp"
  function getDisplayName(language) {
    return language.name;
  }

  // the display names of the submitted languages, in Learn-page order
  const submittedNames = languages.filter(wasSubmitted).map(getDisplayName);

  // the typed language, unless boxes were submitted; then list them, e.g. "C, C++"
  let showingResultsFor = language;
  if (submittedNames.length > 0) {
    showingResultsFor = submittedNames.join(", ");
  }
  // return the form
  return (
    <form className="box" onSubmit={handleSubmit}>
      {/* the label for the search box */}
      <label htmlFor="repo-search">Language</label>
      {/* the flexbox-like region: the box and the button side by side */}
      <div className="search-row">
        {/* a controlled input; the handler lives in App */}
        <input id="repo-search" value={currentText} onChange={handleChange} />
        {/* pressing this or enter submits the form */}
        <button type="submit">Search</button>
      </div>

      {/* one checkbox per Learn-page language */}
      <h3 className="language-options-heading">Commonly Used Languages</h3>
      <div className="languages">
        {languages.map(makeCheckbox)}
      </div>
      {/* what the results below are for */}
      <p className="hint">Showing results for: {showingResultsFor}</p>

      {/* how the two ways of searching fit together */}
      <p className="hint">Tick one or more languages and press Search to compare them, or untick them all and type any other language (go, ruby, zig...). Ticked boxes are used instead of typed text.</p>
    </form>
  );
}

// make SearchBox available to other files
export default SearchBox;
