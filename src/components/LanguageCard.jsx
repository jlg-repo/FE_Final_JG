// one language (C, Rust, Python...) as a card, reused once per language in LearnView.
// The data's shape is described at the top of src/learnData.js.

// A function that builds one <li>
// from one feature string. The string itself is unique, so it can be the key.
function makeFeatureItem(feature) {
  return (
    <li key={feature}>{feature}</li>
  );
}

// one language card
function LanguageCard(props) {
  // read the language's name
  const name = props.name;
  // read usedFor, summary, features, likeIt, dislikeIt and asFirstLanguage from props
  const usedFor = props.usedFor;
  const summary = props.summary;
  const features = props.features;
  const likeIt = props.likeIt;
  const dislikeIt = props.dislikeIt;
  const asFirstLanguage = props.asFirstLanguage;

  // map features to <li>s with the function above
  const featureItems = features.map(makeFeatureItem);


  // return the card
  return (
    <article className="type-card language-card">
      <h3>{name}</h3>
      {/* usedFor as a small tag */}
      <p className="tag">{usedFor}</p>
      {/* the summary in a <p> */}
      <p>{summary}</p>
      {/* an <h4> "Key features" + a <ul> of the mapped features */}
      <h4>Key features</h4>
      <ul>
        {featureItems}
      </ul>
      {/* an <h4> label + <p> each for subsection from props */}
      <h4>You might like it if</h4>
      <p>{likeIt}</p>
      <h4>You might not like it if</h4>
      <p>{dislikeIt}</p>
      <h4>As a first language</h4>
      <p>{asFirstLanguage}</p>
    </article>
  );
}

// make LanguageCard available to other files
export default LanguageCard;
