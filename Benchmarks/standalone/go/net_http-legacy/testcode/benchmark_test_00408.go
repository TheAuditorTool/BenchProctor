// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
)

type SettlePlansHandler struct{}

func (SettlePlansHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	basicUser, _, _ := r.BasicAuth()
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(basicUser)[1]
	http.SetCookie(w, &http.Cookie{Name: "__Secure-session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSettlePlans(serveMux *http.ServeMux) {
	serveMux.Handle("/plans/settle", SettlePlansHandler{})
}
