// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func PricePledges(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": forwardedHost}
	data := strings.TrimFunc(forwardedHost, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}
