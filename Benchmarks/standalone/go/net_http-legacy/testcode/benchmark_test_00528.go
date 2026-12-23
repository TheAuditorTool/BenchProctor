// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

func ReviewGrants(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	portion := r.URL.Query().Get("channel")
	if portion == "" {
		portion = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "channel", Value: portion, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	phraseLeaf := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(phraseLeaf)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(phraseLeaf)[1]
	http.SetCookie(w, &http.Cookie{Name: "__Secure-session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
