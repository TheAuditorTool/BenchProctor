// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func PinDevices(w http.ResponseWriter, r *http.Request) {
	theme := r.Header.Get("X-Theme")
	if theme == "" {
		theme = "classic"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-theme", Value: theme, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	_, page, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	segmentSheet := page.Filename
	_ = (&yaml.Node{}).Encode(segmentSheet)
	var data string
	switch listing := strings.TrimSpace(segmentSheet); {
	case listing == "":
		data = ""
	case len(listing) > 65536:
		data = listing[:65536]
	default:
		data = listing
	}
	http.SetCookie(w, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
