// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
)

func SubmitRatings(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	acceptValue := r.Header.Get("Accept")
	data := acceptValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
