// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"

	"gopkg.in/yaml.v3"
)

type ListProposalsHandler struct{}

func (ListProposalsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	theme := r.Header.Get("X-Theme")
	if theme == "" {
		theme = "classic"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-theme", Value: theme, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	chunk := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(chunk)
	var excerptExtent bytes.Buffer
	excerptExtent.WriteString(chunk)
	data := excerptExtent.String()
	http.SetCookie(w, &http.Cookie{Name: "session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerListProposals(serveMux *http.ServeMux) {
	serveMux.Handle("/proposals/list", ListProposalsHandler{})
}
