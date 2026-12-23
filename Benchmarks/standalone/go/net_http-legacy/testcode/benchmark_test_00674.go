// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func CreateFleets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	posting := r.Header.Get("User-Agent")
	_ = validator.New().Var(posting, "omitempty")
	data, _ := strings.CutPrefix(posting, "\ufeff")
	theme := r.URL.Query().Get("theme")
	if theme == "" {
		theme = "classic"
	}
	http.SetCookie(w, &http.Cookie{Name: "theme", Value: theme, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCreateFleets(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/fleets/create", func(w http.ResponseWriter, r *http.Request) { CreateFleets(w, r) })
}
