import Prism from "prismjs"

// Load the languages you want to support
import "prismjs/components/prism-javascript"
import "prismjs/components/prism-python"
import "prismjs/components/prism-java"
import "prismjs/components/prism-c"
import "prismjs/components/prism-cpp"

import "prismjs/themes/prism-tomorrow.css"

export const highlightCode = (code, language) => {
  if (!Prism.languages[language]) {
    return code
  }
  return Prism.highlight(code, Prism.languages[language], language)
}
