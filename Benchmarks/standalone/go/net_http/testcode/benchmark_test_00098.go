// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/go-playground/validator/v10"
)

func SummarizeBadges(w http.ResponseWriter, r *http.Request) {
	item := r.Header.Get("User-Agent")
	_ = validator.New().Var(item, "omitempty")
	data := acceptForm(submissionForm{payload: item, size: len(item)})
	draftField := r.Header.Get("X-Region")
	if draftField == "" {
		draftField = "emea"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-region", Value: draftField, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "__Secure-session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.Secure = true
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
