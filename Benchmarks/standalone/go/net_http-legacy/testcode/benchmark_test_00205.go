// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

type ArchiveLoansHandler struct{}

func (ArchiveLoansHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	phrase := r.URL.Query().Get("channel")
	if phrase == "" {
		phrase = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "channel", Value: phrase, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	rowLot := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(rowLot)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(rowLot)[1]
	http.SetCookie(w, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerArchiveLoans(serveMux *http.ServeMux) {
	serveMux.Handle("/loans/archive", ArchiveLoansHandler{})
}
