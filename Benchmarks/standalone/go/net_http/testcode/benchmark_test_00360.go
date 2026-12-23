// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"gopkg.in/yaml.v3"
)

func ShowVendors(w http.ResponseWriter, r *http.Request) {
	section := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(section)
	stripUnit := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(stripUnit, r) {
			return -1
		}
		return r
	}, section)
	passage := r.URL.Query().Get("locale")
	if passage == "" {
		passage = "en_US"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-locale", Value: passage, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	w.Header().Add("Set-Cookie", "__Host-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
