import { Component } from "react"
import { highlightCode } from "../Utils/highlight"
import "./index.css"

class SnippetList extends Component {
  state = {
    snippets: [],
    searchInput: "",
    languageFilter: "",
    tagFilter: "",
  }

  componentDidMount() {
    this.fetchSnippets()
  }

  fetchSnippets = async () => {
    const { isPrivate } = this.props
    const token = localStorage.getItem("token")

    const url = isPrivate
      ? "https://fullstack-project-6dnk.onrender.com/api/snippets/me"
      : "https://fullstack-project-6dnk.onrender.com/api/snippets"

    const options = isPrivate ? { headers: { Authorization: token } } : {}

    try {
      const response = await fetch(url, options)
      const data = await response.json()
      this.setState({ snippets: data })
    } catch (error) {
      console.error("Failed to fetch snippets", error)
    }
  }

  onChangeSearch = event => this.setState({ searchInput: event.target.value })
  onChangeLanguage = event => this.setState({ languageFilter: event.target.value })
  onChangeTag = event => this.setState({ tagFilter: event.target.value })

  render() {
    const { snippets, searchInput, languageFilter, tagFilter } = this.state

    const filteredSnippets = snippets.filter(snippet => {
      const matchesTitle = snippet.title.toLowerCase().includes(searchInput.toLowerCase())
      const matchesLanguage = languageFilter
        ? snippet.language.toLowerCase() === languageFilter.toLowerCase()
        : true
      const matchesTag = tagFilter
        ? snippet.tags && snippet.tags.some(tag => tag.toLowerCase().includes(tagFilter.toLowerCase()))
        : true

      return matchesTitle && matchesLanguage && matchesTag
    })

    return (
      <div className="snippet-list-container">
        <h1 className="list-title">
          {this.props.isPrivate ? "My Snippets" : "Public Snippets"}
        </h1>

        <div className="filters">
          <input
            className="search-input"
            type="search"
            placeholder="Search by title"
            onChange={this.onChangeSearch}
          />

          <select
            className="search-input"
            value={languageFilter}
            onChange={this.onChangeLanguage}
          >
            <option value="">All Languages</option>
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="c">C</option>
            <option value="cpp">C++</option>
          </select>

          <input
            className="search-input"
            type="text"
            placeholder="Filter by tag"
            value={tagFilter}
            onChange={this.onChangeTag}
          />
        </div>

        <ul className="snippet-list">
          {filteredSnippets.map(snippet => (
            <li key={snippet.id} className="snippet-card">
              <div className="snippet-header">
                <h3>{snippet.title}</h3>
                <span className="language">{snippet.language}</span>
              </div>

              <pre className="code-block">
                <code
                  dangerouslySetInnerHTML={{
                    __html: highlightCode(snippet.code, snippet.language),
                  }}
                />
              </pre>

              {snippet.tags && snippet.tags.length > 0 && (
                <div className="tag-container">
                  {snippet.tags.map(tag => (
                    <span key={tag} className="tag">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    )
  }
}

export default SnippetList
