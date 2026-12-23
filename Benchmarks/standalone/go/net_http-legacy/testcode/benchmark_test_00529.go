// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
)

func SettleDrivers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	heading := r.Header.Get("Accept")
	_ = jwt.MapClaims{"value": heading}
	w.Header().Set("Refresh", fmt.Sprintf("0; url=%s", heading))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
