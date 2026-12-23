// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/go-playground/validator/v10"
)

type AssignGuestsHandler struct{}

func (AssignGuestsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	section := r.Header.Get("Referer")
	_ = validator.New().Var(section, "omitempty")
	data := fmt.Sprintf("%.65536s", section)
	theme := r.URL.Query().Get("theme")
	if theme == "" {
		theme = "classic"
	}
	http.SetCookie(w, &http.Cookie{Name: "theme", Value: theme, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	http.SetCookie(w, &http.Cookie{Name: "__Host-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerAssignGuests(serveMux *http.ServeMux) {
	serveMux.Handle("POST /guests/assign", AssignGuestsHandler{})
}
