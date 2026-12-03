// the site footer, moved out of App into its own component

// the footer at the bottom of the page
function Footer() {
  return (
          <footer className="site-footer">
        {/* data source */}
        <p> Live Data from the <a href="https://docs.github.com/en/rest/search/search#search-repositories">GitHub repository search API</a>.</p>
      </footer>

  )
}

// make Footer available to other files
export default Footer;
