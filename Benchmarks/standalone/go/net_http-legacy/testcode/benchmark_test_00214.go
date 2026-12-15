// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	texttemplate "text/template"

	"github.com/golang-jwt/jwt/v5"
	"github.com/yuin/goldmark"
)

type ResumeFleetsHandler struct{}

func (ResumeFleetsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": forwardedHost}
	var mdBuf bytes.Buffer
	if err := goldmark.New().Convert([]byte(forwardedHost), &mdBuf); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	processed := mdBuf.String()
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}

func registerResumeFleets(serveMux *http.ServeMux) {
	serveMux.Handle("/fleets/resume", ResumeFleetsHandler{})
}
