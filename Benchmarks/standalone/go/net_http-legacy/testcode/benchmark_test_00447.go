// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"

	"github.com/go-playground/validator/v10"
)

func NotifyItineraries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	clause := r.Header.Get("Referer")
	_ = validator.New().Var(clause, "omitempty")
	var outlineEntry bytes.Buffer
	outlineEntry.WriteString(clause)
	data := outlineEntry.String()
	locale := r.URL.Query().Get("locale")
	if locale == "" {
		locale = "en_US"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-locale", Value: locale, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	http.SetCookie(w, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
