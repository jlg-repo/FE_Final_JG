// search form: App owns the text and both handlers
function SearchBox(props) {
  // the text to show in the box, from App's state
  const currentText = props.value;
  // the function to call on every keystroke, from App
  const handleChange = props.onSearchChange;
  // the function to call when Search is pressed, from App
  const handleSubmit = props.onSearchSubmit;
  // the language that App holds
  const language = props.language;
  // return the form
  return (
    <form className="box" onSubmit={handleSubmit}>
      {/* the label for the search box */}
      <label>Language</label>
      {/* the flexbox-like region: the box and the button side by side */}
      <div className="search-row">
        {/* a controlled input; the handler lives in App */}
        <input value={currentText} onChange={handleChange} />
        {/* pressing this or enter submits the form */}
        <button type="submit">Search</button>
      </div>
      <p className="hint"> Showing results for: {language}</p>

      {/* C++ and C# can't go in a web address as typed, unlike python javascript doesn't automatically encode them. Probably a better way to do this than relying on the user but I don't know it yet*/}
      <p className="hint">For C++ or C#, type cpp or csharp. Try searching for python (automation), javascript (web), java (enterprise), cpp (games), swift (mobile), and C (systems)</p>
    </form>
  );
}

// make SearchBox available to other files
export default SearchBox;
