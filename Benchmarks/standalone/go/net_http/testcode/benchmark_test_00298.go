// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"log"
	"net/http"
	"regexp"
	"strings"

	"github.com/yuin/goldmark/v2/parser"
	renderer "github.com/yuin/goldmark/v2/renderer/html"
)

type RestoreReturnsHandler struct{}

func (RestoreReturnsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	memo := r.Header.Get("User-Agent")
	data, _ := strings.CutPrefix(memo, "\ufeff")
	rowPanel := r.Header.Get("X-Channel")
	if rowPanel == "" {
		rowPanel = "retail"
	}
	panel := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !panel.MatchString(rowPanel) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request channel=%s", rowPanel)
	var page bytes.Buffer
	detail := []byte(data)
	if err := renderer.New().Render(&page, detail, parser.New().Parse(detail)); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	processed := page.String()
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(processed)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}

func registerRestoreReturns(serveMux *http.ServeMux) {
	serveMux.Handle("POST /returns/restore", RestoreReturnsHandler{})
}
