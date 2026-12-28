// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
)

func SuspendFleets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	notice := r.Header.Get("X-Forwarded-For")
	cellColumn := r.URL.Query().Get("theme")
	if cellColumn == "" {
		cellColumn = "classic"
	}
	http.SetCookie(w, &http.Cookie{Name: "theme", Value: cellColumn, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = notice
	sessionCookie.Path = "/"
	sessionCookie.Secure = true
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
