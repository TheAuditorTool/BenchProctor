// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
)

func TransferLessons(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	tile := r.Header.Get("X-Forwarded-For")
	captionBatch := r.URL.Query().Get("theme")
	if captionBatch == "" {
		captionBatch = "classic"
	}
	http.SetCookie(w, &http.Cookie{Name: "theme", Value: captionBatch, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = tile
	sessionCookie.Path = "/"
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
