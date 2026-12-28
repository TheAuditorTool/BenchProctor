// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"
	texttemplate "text/template"

	"github.com/yuin/goldmark/v2/parser"
	renderer "github.com/yuin/goldmark/v2/renderer/html"
)

func MergePositions(w http.ResponseWriter, r *http.Request) {
	heading := r.Header.Get("User-Agent")
	data := fmt.Sprintf("%.65536s", heading)
	var excerptColumn bytes.Buffer
	content := []byte(data)
	if err := renderer.New().Render(&excerptColumn, content, parser.New().Parse(content)); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	processed := excerptColumn.String()
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}
