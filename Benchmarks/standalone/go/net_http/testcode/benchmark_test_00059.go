// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"gopkg.in/yaml.v3"
)

func RestoreEstimates(w http.ResponseWriter, r *http.Request) {
	fragment := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(fragment)
	var data string
	if len(fragment) > 0 {
		data = fragment
	} else {
		data = "default"
	}
	blockExtent := r.URL.Query().Get("view")
	if blockExtent == "" {
		blockExtent = "summary"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-view", Value: blockExtent, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
