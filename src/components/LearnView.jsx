// the Learn view. The main idea: different languages suit different kinds of programs.
// Two rows of cards from src/learnData.js: program types first, then languages

// import the two cards this view reuses
import ProgramTypeCard from "./ProgramTypeCard.jsx";
import LanguageCard from "./LanguageCard.jsx";
import { programTypes, languages } from "../learnData.js";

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
    />
  );
}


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
    />
  );
} 

// the learn view
function LearnView() {
  // map programTypes to cards 

  const programTypeCards = programTypes.map(makeProgramTypeCard);

    // map languages to cards 

  const languageCards = languages.map(makeLanguageCard);

  // return the view
  return (
    <section className="box">
      <h2>Learn</h2>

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
