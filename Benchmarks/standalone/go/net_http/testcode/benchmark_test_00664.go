// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func ExtendListings(w http.ResponseWriter, r *http.Request) {
	channel := r.URL.Query().Get("channel")
	if channel == "" {
		channel = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	page := r.Header.Values("X-Tag")
	var rowLine string
	if len(page) > 0 {
		rowLine = page[0]
	}
	data := strings.TrimFunc(rowLine, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
