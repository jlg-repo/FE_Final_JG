// fetches GitHub's most-starred repos for the searched language(s) and shows them:
// the boxes ticked when Search was pressed, or the typed language if none were.

// bring in useState and useEffect from React
import { useState, useEffect } from "react";
// use StatusMessage for loading, error and empty messages
import StatusMessage from "./StatusMessage.jsx";

// GitHub's repository search address; the search words go after "?q="
const SEARCH_URL = "https://api.github.com/search/repositories?q=language:";
// after the language: most stars first, only 10 results
const SEARCH_OPTIONS = "&sort=stars&order=desc&per_page=10";

// build one card from one repo object in GitHub's answer
function makeItem(repo) {
  // every GitHub repo has a unique id number
  const itemKey = repo.id;
  // return the card
  return (
    <li key={itemKey} className="repo-card">
      {/* the repo name, linked to its page on GitHub */}
      <a href={repo.html_url}>{repo.full_name}</a>
      {/* how many people starred it */}
      <p>{repo.stargazers_count} stars</p>
      {/* its main language, so mixed results say which is which; some repos have none */}
      {repo.language && <p>{repo.language}</p>}
      {/* what it is; some repos have none, and then nothing shows */}
      <p>{repo.description}</p>
    </li>
  );
}

// the list of top repos for the searched language(s)
function RepoList(props) {
  // read the typed language from props; App owns it
  const language = props.language;
  // read how many times Search was pressed; App owns it
  const searchCount = props.searchCount;
  // state: the repos; empty until the data arrives
  const [repos, setRepos] = useState([]);
  // state: are we still waiting? starts at true
  const [isLoading, setIsLoading] = useState(true);
  // state: what went wrong; empty means nothing did
  const [errorMessage, setErrorMessage] = useState("");
  // state: how many public repos match the search
  const [totalCount, setTotalCount] = useState(0);
  // read the boxes ticked when Search was pressed (searchNames); App owns it
  const submittedLanguages = props.submittedLanguages;

  // async: this function is allowed to wait
  async function loadRepos() {
    // reset before every search; without these, only the first search shows loading,
    // and one error would stick around for every search after it
    setIsLoading(true);
    setErrorMessage("");
    // try: run these lines; if one fails, jump to catch
    try {
      // the typed language, made safe for a web address: "c++" becomes "c%2B%2B",
      // otherwise the + and # would break the URL
      let languageQuery = encodeURIComponent(language);
      // boxes were submitted: search those instead. ["c", "rust"] becomes
      // "c+language:rust", and GitHub returns top repos in C OR Rust
      if (submittedLanguages.length > 0) {
        languageQuery = submittedLanguages.join("+language:");
      }
      // glue the address together, e.g. ...?q=language:python&sort=stars...
      // (SEARCH_URL already ends in "language:")
      const url = SEARCH_URL + languageQuery + SEARCH_OPTIONS;
      // start the request; wait here until the response arrives
      const response = await fetch(url);
      // 422 means GitHub doesn't know that language,treat it as an empty result
      if (response.status === 422) {
        // no repos
        setRepos([]);
        // a count of 0 shows the empty message below
        setTotalCount(0);
        // stop waiting
        setIsLoading(false);
      
        return; //stop here due to error
      }
      // fetch doesn't fail on error status like 403 for the rate limit, so check it ourselves
      if (!response.ok) {
        // stop here and jump to catch with a message
        throw new Error("The server answered " + response.status);
      }
      // read the body as JSON, wait again
      const data = await response.json();
      // GitHub puts the list of repos in a field called items
      const dataRepos = data.items;
      // store it, React draws RepoList again
      setRepos(dataRepos);
      // store the total count
      setTotalCount(data.total_count);
    } catch (error) {
      // read the message out of the error
      const message = error.message;
      // store it so we can show it
      setErrorMessage(message);
    }
    // worked or failed, waiting finished
    setIsLoading(false);
  }

  // the effect cannot be async, so it calls loadRepos
  function startLoading() {
    loadRepos();
  }
  // run again when the typed language or submitted boxes change (new URL), or Search is pressed again
  useEffect(startLoading, [language, submittedLanguages, searchCount]);

  // while we wait, show the loading message instead of the list
  if (isLoading) {
    return (
      <section className="box">
        {/* the heading */}
        <h2>Repositories</h2>
        {/* the loading version of StatusMessage */}
        <StatusMessage type="loading" message="Asking GitHub..." />
      </section>
    );
  }

  // if something went wrong, show that instead of the list
  if (errorMessage !== "") {
    return (
      <section className="box">
        {/* the heading */}
        <h2>Repositories</h2>
        {/* the error version, with the detail in brackets */}
        <StatusMessage
          type="error"
          message={"Could not load the repositories. Please try again. (" + errorMessage + ")"}
        />
      </section>
    );
  }

  // GitHub found nothing for this search
  if (totalCount === 0) {
    return (
      <section className="box">
        {/* the heading */}
        <h2>Repositories</h2>
        {/* the empty version */}
        <StatusMessage type="empty" message="GitHub found no repositories for this search." />
      </section>
    );
  }

  // turn each repo into a card
  const items = repos.map(makeItem);
  // the typed language, or the submitted boxes joined with "or", e.g. "c or rust"
  let resultsLanguage = language;
  if (submittedLanguages.length > 0) {
    resultsLanguage = submittedLanguages.join(" or ");
  }

  // return the box
  return (
    <section className="box">
      {/* the heading */}
      <h2>Repositories</h2>
      {/* how many repos match, straight from GitHub */}
      <p>{totalCount} public repos use {resultsLanguage}</p>
      {/* the cards */}
      <ul className="repo-list">{items}</ul>
    </section>
  );
}

// make RepoList available to other files
export default RepoList;
