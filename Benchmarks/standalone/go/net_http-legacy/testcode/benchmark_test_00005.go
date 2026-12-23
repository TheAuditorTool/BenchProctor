// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"

	"github.com/go-playground/validator/v10"
)

func PublishVendors(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	chunk := r.Header.Get("Referer")
	_ = validator.New().Var(chunk, "omitempty")
	var noticeExtent bytes.Buffer
	noticeExtent.WriteString(chunk)
	data := noticeExtent.String()
	locale := r.URL.Query().Get("locale")
	if locale == "" {
		locale = "en_US"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-locale", Value: locale, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	http.SetCookie(w, &http.Cookie{Name: "__Host-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
