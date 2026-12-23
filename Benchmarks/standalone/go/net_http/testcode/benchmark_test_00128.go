// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"gopkg.in/yaml.v3"
)

func TransferVenues(w http.ResponseWriter, r *http.Request) {
	section := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(section)
	var data string
	if len(section) > 0 {
		data = section
	} else {
		data = "default"
	}
	excerptTile := r.URL.Query().Get("view")
	if excerptTile == "" {
		excerptTile = "summary"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-view", Value: excerptTile, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
