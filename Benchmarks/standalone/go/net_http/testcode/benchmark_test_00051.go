// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"gopkg.in/yaml.v3"
)

func AssignInstallments(w http.ResponseWriter, r *http.Request) {
	fragment := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(fragment)
	summaryPart := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(summaryPart, r) {
			return -1
		}
		return r
	}, fragment)
	section := r.URL.Query().Get("locale")
	if section == "" {
		section = "en_US"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-locale", Value: section, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
