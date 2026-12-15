// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"
	texttemplate "text/template"

	"github.com/go-playground/validator/v10"
	mdparser "github.com/yuin/goldmark/v2/parser"
	mdhtml "github.com/yuin/goldmark/v2/renderer/html"
)

func ReviewProjects(w http.ResponseWriter, r *http.Request) {
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	_ = validator.New().Var(tagHeader, "omitempty")
	data := fmt.Sprintf("%.65536s", tagHeader)
	var mdBuf bytes.Buffer
	mdSource := []byte(data)
	if err := mdhtml.New().Render(&mdBuf, mdSource, mdparser.New().Parse(mdSource)); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	processed := mdBuf.String()
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}
