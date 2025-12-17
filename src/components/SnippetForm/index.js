import { Component } from "react"
import { highlightCode } from "../Utils/highlight"
import "./index.css"

class SnippetForm extends Component {
  state = {
    title: "",
    code: "",
    language: "javascript",
    tags: "",
    isPublic: false,
    errorMsg: "",
    isSubmitting: false,
  }

  onSubmitSnippet = async e => {
    e.preventDefault()
    const token = localStorage.getItem("token")

    if (!token) {
      this.setState({ errorMsg: "Login required" })
      return
    }

    const { title, code, language, tags, isPublic } = this.state
    this.setState({ isSubmitting: true, errorMsg: "" })
    
    const tagArray = tags
      .split(",")
      .map(t => t.trim())
      .filter(Boolean)

    try {
      const response = await fetch("https://fullstack-project-6dnk.onrender.com/api/snippets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({
          title,
          code,
          language,
          tags: tagArray,
          is_public: isPublic,
        }),
      })

      if (!response.ok) throw new Error()

      window.location.href = isPublic ? "/home" : "/my-snippets"
    } catch {
      this.setState({
        errorMsg: "Failed to save snippet",
        isSubmitting: false,
      })
    }
  }

  render() {
    const { title, code, language, tags, isPublic, errorMsg, isSubmitting } =
      this.state

    return (
      <div className="snippet-form-container">
        <form className="snippet-form" onSubmit={this.onSubmitSnippet}>
          <h1 className="form-title">Create Snippet</h1>

          <label className="label">Title</label>
          <input
            className="input"
            value={title}
            onChange={e => this.setState({ title: e.target.value })}
            required
          />

          <label className="label">Language</label>
          <select
            className="input"
            value={language}
            onChange={e => this.setState({ language: e.target.value })}
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="c">C</option>
            <option value="cpp">C++</option>
          </select>

          <label className="label">Tags (comma separated)</label>
          <input
            className="input"
            value={tags}
            onChange={e => this.setState({ tags: e.target.value })}
            placeholder="e.g., javascript, array, sorting"
          />

          <label className="label">Code</label>
          <textarea
            className="textarea"
            value={code}
            onChange={e => this.setState({ code: e.target.value })}
            required
          />

          {code && (
            <>
              <label className="label">Preview</label>
              <pre className="code-preview">
                <code
                  dangerouslySetInnerHTML={{
                    __html: highlightCode(code, language),
                  }}
                />
              </pre>
            </>
          )}

          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={isPublic}
              onChange={e => this.setState({ isPublic: e.target.checked })}
            />
            {isPublic
              ? " Public snippet (visible to everyone)"
              : " Private snippet (only you)"}
          </label>

          <button
            type="submit"
            className="submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving..." : "Save Snippet"}
          </button>

          {errorMsg && <p className="error-msg">{errorMsg}</p>}
        </form>
      </div>
    )
  }
}

export default SnippetForm
