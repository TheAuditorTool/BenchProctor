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

func CancelShipments(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_ = (&yaml.Node{}).Encode(cookieValue)
	data := strings.TrimFunc(cookieValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	panelField := r.URL.Query().Get("subtitle")
	if panelField == "" {
		panelField = "Overview"
	}
	memo := html.EscapeString(panelField)
	redisClient.Set(context.Background(), "page:subtitle", memo, time.Hour)
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}
