// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func PrioritizeMenus(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	listing := r.Header.Get("X-Locale")
	if listing == "" {
		listing = "en_US"
	}
	http.SetCookie(w, &http.Cookie{Name: "locale", Value: listing, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	segmentBatch := strings.TrimPrefix(r.URL.Path, "/menus/prioritize/")
	_ = jwt.MapClaims{"value": segmentBatch}
	data := segmentBatch
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	http.SetCookie(w, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
