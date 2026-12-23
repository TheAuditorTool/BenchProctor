// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"
	texttemplate "text/template"

	"github.com/golang-jwt/jwt/v5"
)

func ReviewChannels(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	userID := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": userID}
	var posting []string
	for _, pageField := range strings.Split(userID, ",") {
		if pageField != "" {
			posting = append(posting, pageField)
		}
	}
	data := strings.Join(posting, ",")
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}

func registerReviewChannels(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/channels/review", func(w http.ResponseWriter, r *http.Request) { ReviewChannels(w, r) })
}
