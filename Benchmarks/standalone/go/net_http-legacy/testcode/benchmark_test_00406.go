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

	"gopkg.in/yaml.v3"
)

func CloseTerms(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sentence := r.URL.Query().Get("signoff")
	if sentence == "" {
		sentence = "Regards"
	}
	fieldLot := html.EscapeString(sentence)
	redisClient.Set(context.Background(), "page:signoff", fieldLot, time.Hour)
	excerpt, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	headingField := excerpt.Value
	_ = (&yaml.Node{}).Encode(headingField)
	data, _ := strings.CutPrefix(headingField, "\ufeff")
	processed := html.EscapeString(data)
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}
