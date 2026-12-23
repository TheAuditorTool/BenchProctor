// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
)

func RateDevices(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	portion := r.URL.Query().Get("view")
	if portion == "" {
		portion = "summary"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-view", Value: portion, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	hostValue := r.Host
	data := acceptForm(submissionForm{payload: hostValue, size: len(hostValue)})
	sessionCookie := &http.Cookie{Name: "__Secure-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
