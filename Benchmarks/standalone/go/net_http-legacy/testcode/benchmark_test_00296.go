// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
)

func PauseAssets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sample := r.URL.Query().Get("region")
	if sample == "" {
		sample = "emea"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-region", Value: sample, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	draftPanel := r.Header.Values("X-Tag")
	var portion string
	if len(draftPanel) > 0 {
		portion = draftPanel[0]
	}
	data, err := strconv.Unquote(portion)
	if err != nil {
		data = portion
	}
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
