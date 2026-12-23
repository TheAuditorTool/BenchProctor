// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
)

type EstimateCustomersHandler struct{}

func (EstimateCustomersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	hostValue := r.Host
	theme := r.URL.Query().Get("theme")
	if theme == "" {
		theme = "classic"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-theme", Value: theme, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := &http.Cookie{Name: "session", Value: hostValue, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerEstimateCustomers(serveMux *http.ServeMux) {
	serveMux.Handle("/customers/estimate", EstimateCustomersHandler{})
}
