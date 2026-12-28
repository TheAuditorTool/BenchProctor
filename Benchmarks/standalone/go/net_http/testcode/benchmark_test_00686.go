// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/go-playground/validator/v10"
)

func ReopenJobs(w http.ResponseWriter, r *http.Request) {
	content := r.URL.Query().Get("id")
	_ = validator.New().Var(content, "omitempty")
	var data string
	if len(content) > 0 {
		data = content
	} else {
		data = "default"
	}
	portionGroup := r.URL.Query().Get("locale")
	if portionGroup == "" {
		portionGroup = "en_US"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-locale", Value: portionGroup, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := &http.Cookie{Name: "__Host-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
