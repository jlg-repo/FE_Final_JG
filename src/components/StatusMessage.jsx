// one box for "loading", "error" and "empty" messages.
// RepoList uses it three times with different props, ie.
//   <StatusMessage type="loading" message="Asking GitHub..." />
//   <StatusMessage type="error"   message="Could not reach GitHub." />
//   <StatusMessage type="empty"   message="GitHub has no language by that name." />

// a loading, error or empty message
function StatusMessage(props) {
  // read which kind of message this is
  const type = props.type;
  // read the words to show
  const message = props.message;

  // start with the loading look; the ifs below change it for the other two types
  let className = "status-loading";
  // the icon before the title
  let icon = "⏳";
  // the bold title
  let title = "Loading";

  // an error gets its own look
  if (type === "error") {
    className = "status-error";
    icon = "⚠️";
    title = "Something went wrong";
  }
  // so does an empty result
  if (type === "empty") {
    className = "status-empty";
    icon = "🔍";
    title = "No results";
  }

  // return the box
  return (
    <section className={className}>
      {/* the icon and the title */}
      <p>{icon} <strong>{title}</strong></p>
      {/* the message from the parent */}
      <p>{message}</p>
    </section>
  );
}

// make StatusMessage available to other files
export default StatusMessage;
