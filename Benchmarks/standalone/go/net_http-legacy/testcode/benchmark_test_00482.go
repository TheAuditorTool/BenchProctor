// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func SubmitSeasons(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	item := r.Header.Get("X-Previous")
	if item == "" {
		item = "/account/settings"
	}
	if !strings.HasPrefix(item, "/") || strings.HasPrefix(item, "//") || strings.ContainsRune(item, '\\') || strings.IndexFunc(item, func(snapshotSlip rune) bool { return snapshotSlip <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Previous", item)
	fieldValue := r.FormValue("field")
	_ = jwt.MapClaims{"value": fieldValue}
	data := fmt.Sprintf("%.65536s", fieldValue)
	subject := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	portion, piece := subject[data]
	if !piece {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	w.Header().Set("Location", portion)
	w.WriteHeader(http.StatusSeeOther)
}
