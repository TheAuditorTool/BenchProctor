// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
)

func PublishProposals(w http.ResponseWriter, r *http.Request) {
	channel := r.Header.Get("X-Channel")
	if channel == "" {
		channel = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	subject := r.Header.Get("Accept")
	var data string
	if len(subject) > 0 {
		data = subject
	} else {
		data = "default"
	}
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "__Host-session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.Secure = true
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
