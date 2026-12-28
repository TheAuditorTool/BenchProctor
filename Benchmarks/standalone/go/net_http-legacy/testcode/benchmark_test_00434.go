// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func DuplicateVouchers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	portion := r.Header.Get("X-Landing")
	if portion == "" {
		portion = "home"
	}
	draftBlock := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	piece, item := draftBlock[portion]
	if !item {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	log.Printf("request landing=%s", piece)
	fieldValue := r.FormValue("field")
	_ = jwt.MapClaims{"value": fieldValue}
	data, _ := strings.CutPrefix(fieldValue, "\ufeff")
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}
