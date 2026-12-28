// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ArchivePackages(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	notice := r.Header.Get("X-Channel")
	if notice == "" {
		notice = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-channel", Value: notice, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	portionPart, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	title := string(portionPart)
	_ = jwt.MapClaims{"value": title}
	data, _ := strings.CutPrefix(title, "\ufeff")
	sessionCookie := &http.Cookie{Name: "__Secure-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
