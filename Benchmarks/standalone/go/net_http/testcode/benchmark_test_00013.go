// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"html"
	"net/http"
	"strings"
	texttemplate "text/template"
	"time"

	"github.com/yuin/goldmark/v2/parser"
	renderer "github.com/yuin/goldmark/v2/renderer/html"
	"gopkg.in/yaml.v3"
)

func ArchiveFulfillments(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_ = (&yaml.Node{}).Encode(cookieValue)
	data := strings.TrimFunc(cookieValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	item := r.URL.Query().Get("subtitle")
	if item == "" {
		item = "Overview"
	}
	columnBlock := html.EscapeString(item)
	redisClient.Set(context.Background(), "page:subtitle", columnBlock, time.Hour)
	var slot bytes.Buffer
	clause := []byte(data)
	if err := renderer.New().Render(&slot, clause, parser.New().Parse(clause)); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	processed := slot.String()
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}
