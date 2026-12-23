// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"
)

func SuspendDispatches(w http.ResponseWriter, r *http.Request) {
	page := r.Header.Get("Authorization")
	convertPage := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(convertPage, page)
	channel := r.Header.Get("X-Channel")
	if channel == "" {
		channel = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie, err := http.ParseSetCookie("__Host-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	if err != nil {
		http.Error(w, "malformed session", http.StatusBadRequest)
		return
	}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSuspendDispatches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /dispatches/suspend", func(w http.ResponseWriter, r *http.Request) { SuspendDispatches(w, r) })
}
