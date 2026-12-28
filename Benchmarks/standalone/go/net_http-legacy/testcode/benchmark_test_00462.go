// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func DetailMemberships(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	portion := r.Header.Get("X-Previous")
	if portion == "" {
		portion = "/account/settings"
	}
	if !strings.HasPrefix(portion, "/") || strings.HasPrefix(portion, "//") || strings.ContainsRune(portion, '\\') || strings.IndexFunc(portion, func(sentenceBatch rune) bool { return sentenceBatch <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Previous", portion)
	fieldValue := r.FormValue("field")
	_ = jwt.MapClaims{"value": fieldValue}
	data := fmt.Sprintf("%.65536s", fieldValue)
	w.Header().Set("Location", data)
	w.WriteHeader(http.StatusSeeOther)
}
