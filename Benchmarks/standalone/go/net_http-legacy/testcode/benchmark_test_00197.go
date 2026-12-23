// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"log"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
)

func TrackItineraries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	portion := r.Header.Get("Origin")
	_ = jwt.MapClaims{"value": portion}
	var extentCard bytes.Buffer
	extentCard.WriteString(portion)
	data := extentCard.String()
	item := r.URL.Query().Get("landing")
	if item == "" {
		item = "home"
	}
	clause := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	heading, blockPanel := clause[item]
	if !blockPanel {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	log.Printf("request landing=%s", heading)
	http.Redirect(w, r, data, http.StatusFound)
}
