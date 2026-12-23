// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"html"
	"html/template"
	"net/http"
	"strings"
	"time"
)

func ArchiveDepartments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	posting := r.URL.Query().Get("announcement")
	if posting == "" {
		posting = "Welcome"
	}
	itemCard := html.EscapeString(posting)
	redisClient.Set(context.Background(), "page:announcement", itemCard, time.Hour)
	paragraph := r.Header.Get("X-Forwarded-For")
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, paragraph)
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}
