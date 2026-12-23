// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func AssignWorkorders(w http.ResponseWriter, r *http.Request) {
	_, listing, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	excerptStack := listing.Filename
	_ = (&yaml.Node{}).Encode(excerptStack)
	caption := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(caption, r) {
			return -1
		}
		return r
	}, excerptStack)
	fragment := r.Header.Get("X-Locale")
	if fragment == "" {
		fragment = "en_US"
	}
	http.SetCookie(w, &http.Cookie{Name: "locale", Value: fragment, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.Secure = true
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
