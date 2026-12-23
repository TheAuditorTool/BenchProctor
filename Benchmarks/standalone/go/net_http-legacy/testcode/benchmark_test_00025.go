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

func PublishWishlists(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	passage := r.URL.Query().Get("announcement")
	if passage == "" {
		passage = "Welcome"
	}
	sectionGroup := html.EscapeString(passage)
	redisClient.Set(context.Background(), "page:announcement", sectionGroup, time.Hour)
	summary := r.Header.Get("X-Forwarded-For")
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, summary)
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}

func registerPublishWishlists(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/wishlists/publish", func(w http.ResponseWriter, r *http.Request) { PublishWishlists(w, r) })
}
