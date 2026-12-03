// one program type (systems, web, games etc) as a card, reused once per type in LearnView.
// The data's shape is described at the top of src/learnData.js.
// Class pattern: week10/tuesday/final/src/MarketCard.jsx (one card, different props)

// one program type card
function ProgramTypeCard(props) {
  // read the program type's name

  // props come from LearnView, which maps programTypes (and languages, in LanguageCard) to cards. Each type has name, what, who, why, commonLanguages and alsoUsed. These are all strings.
  const name = props.name;
  const what = props.what;
  const who = props.who;
  const why = props.why;
  const commonLanguages = props.commonLanguages;
  const alsoUsed = props.alsoUsed;

  // return the card
  return (
    <article className="type-card">
      <h3>{name}</h3>
      {/* an <h4> label + <p> each for subsections from props */}
               <h4>What is it?</h4>
               <p>{what}</p>
               <h4>Who does it?</h4>
               <p>{who}</p>
               <h4>Common languages</h4>
               <p>{commonLanguages}</p>
               <h4>Why these languages?</h4>
               <p>{why}</p>
               <h4>Also used</h4>
               <p>{alsoUsed}</p>
    </article>
  );
}


// make ProgramTypeCard available to other files
export default ProgramTypeCard;
