// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"html/template"
	"net/http"
	"strings"
	"time"

	"github.com/yuin/goldmark/v2/parser"
	renderer "github.com/yuin/goldmark/v2/renderer/html"
)

func UnlockVenues(w http.ResponseWriter, r *http.Request) {
	clause := r.PathValue("id")
	data, _ := strings.CutPrefix(clause, "\ufeff")
	subjectCard := r.URL.Query().Get("signoff")
	if subjectCard == "" {
		subjectCard = "Regards"
	}
	var detail bytes.Buffer
	item := []byte(subjectCard)
	if err := renderer.New().Render(&detail, item, parser.New().Parse(item)); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	draftStrip := detail.String()
	redisClient.Set(context.Background(), "page:signoff", draftStrip, time.Hour)
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}

func registerUnlockVenues(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /venues/unlock/{id}", func(w http.ResponseWriter, r *http.Request) { UnlockVenues(w, r) })
}
