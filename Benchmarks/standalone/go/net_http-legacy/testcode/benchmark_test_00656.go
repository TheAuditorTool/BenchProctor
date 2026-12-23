// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"

	"github.com/go-playground/validator/v10"
)

func RescheduleDonations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	locale := r.URL.Query().Get("locale")
	if locale == "" {
		locale = "en_US"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-locale", Value: locale, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	chunk := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(chunk, "omitempty")
	data := chunk
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
