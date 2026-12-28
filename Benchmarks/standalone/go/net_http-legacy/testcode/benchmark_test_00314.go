// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func ConfirmClinics(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	notice, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	textItem := notice.Value
	_ = (&yaml.Node{}).Encode(textItem)
	data := strings.Join(strings.FieldsFunc(textItem, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	region := r.URL.Query().Get("region")
	if region == "" {
		region = "emea"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-region", Value: region, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	http.SetCookie(w, &http.Cookie{Name: "__Host-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
