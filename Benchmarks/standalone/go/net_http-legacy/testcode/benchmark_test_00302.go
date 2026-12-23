// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
)

func AssignPledges(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	portion := r.URL.Query().Get("region")
	if portion == "" {
		portion = "emea"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-region", Value: portion, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	headingRecord := r.Header.Values("X-Tag")
	var posting string
	if len(headingRecord) > 0 {
		posting = headingRecord[0]
	}
	data, err := strconv.Unquote(posting)
	if err != nil {
		data = posting
	}
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
