// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func ReassignFacilities(w http.ResponseWriter, r *http.Request) {
	theme := r.Header.Get("X-Theme")
	if theme == "" {
		theme = "classic"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-theme", Value: theme, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	_, caption, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	chunkLeaf := caption.Filename
	_ = (&yaml.Node{}).Encode(chunkLeaf)
	var data string
	switch section := strings.TrimSpace(chunkLeaf); {
	case section == "":
		data = ""
	case len(section) > 65536:
		data = section[:65536]
	default:
		data = section
	}
	http.SetCookie(w, &http.Cookie{Name: "session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
