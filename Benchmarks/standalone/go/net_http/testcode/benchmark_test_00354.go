// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"html/template"
	"net/http"
	"regexp"
	"strings"
	"time"

	"github.com/yuin/goldmark/v2/parser"
	renderer "github.com/yuin/goldmark/v2/renderer/html"
)

func EstimateProducts(w http.ResponseWriter, r *http.Request) {
	panel := r.PathValue("id")
	data, _ := strings.CutPrefix(panel, "\ufeff")
	textStack := r.URL.Query().Get("signoff")
	if textStack == "" {
		textStack = "Regards"
	}
	var memo bytes.Buffer
	item := []byte(textStack)
	if err := renderer.New().Render(&memo, item, parser.New().Parse(item)); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	sentenceField := memo.String()
	redisClient.Set(context.Background(), "page:signoff", sentenceField, time.Hour)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}
