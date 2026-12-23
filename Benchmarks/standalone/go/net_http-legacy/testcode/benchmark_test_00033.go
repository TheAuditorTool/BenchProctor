// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"
)

func FinalizeSubscriptions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	theme := r.URL.Query().Get("theme")
	if theme == "" {
		theme = "classic"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-theme", Value: theme, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	hostValue := r.Host
	posting := strings.Split(hostValue, ",")
	for i, fragmentRecord := range posting {
		posting[i] = strings.TrimSpace(fragmentRecord)
	}
	data := strings.Join(posting, ",")
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerFinalizeSubscriptions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/subscriptions/finalize", func(w http.ResponseWriter, r *http.Request) { FinalizeSubscriptions(w, r) })
}
