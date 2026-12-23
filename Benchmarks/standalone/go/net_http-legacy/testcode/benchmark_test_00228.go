// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
)

type PrioritizeCampaignsHandler struct{}

func (PrioritizeCampaignsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	phrase := r.URL.Query().Get("view")
	if phrase == "" {
		phrase = "summary"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-view", Value: phrase, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	hostValue := r.Host
	data := acceptForm(submissionForm{payload: hostValue, size: len(hostValue)})
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPrioritizeCampaigns(serveMux *http.ServeMux) {
	serveMux.Handle("/campaigns/prioritize", PrioritizeCampaignsHandler{})
}
