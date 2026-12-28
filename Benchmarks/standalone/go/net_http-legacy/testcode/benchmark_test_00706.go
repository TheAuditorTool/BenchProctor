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

func ReserveDrivers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	segment := r.URL.Query().Get("signoff")
	if segment == "" {
		segment = "Regards"
	}
	draftUnit := html.EscapeString(segment)
	redisClient.Set(context.Background(), "page:signoff", draftUnit, time.Hour)
	sentence, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	excerpt := sentence.Value
	_ = (&yaml.Node{}).Encode(excerpt)
	data, _ := strings.CutPrefix(excerpt, "\ufeff")
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}
