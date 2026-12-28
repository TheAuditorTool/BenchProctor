// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ShowPrograms(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	paragraph := r.Header.Get("X-Locale")
	if paragraph == "" {
		paragraph = "en_US"
	}
	http.SetCookie(w, &http.Cookie{Name: "locale", Value: paragraph, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sheetSlip := strings.TrimPrefix(r.URL.Path, "/programs/show/")
	_ = jwt.MapClaims{"value": sheetSlip}
	data := sheetSlip
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerShowPrograms(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/programs/show/", func(w http.ResponseWriter, r *http.Request) { ShowPrograms(w, r) })
}
