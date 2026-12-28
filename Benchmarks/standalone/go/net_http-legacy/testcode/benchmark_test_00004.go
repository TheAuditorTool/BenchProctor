// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"github.com/golang-jwt/jwt/v5"
)

func BatchVenues(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	phrase := r.Header.Get("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": phrase}
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(phrase)[1]
	pieceExtent := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	portion, item := pieceExtent[data]
	if !item {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	http.Redirect(w, r, portion, http.StatusFound)
}
