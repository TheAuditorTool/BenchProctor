// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"

	"github.com/golang-jwt/jwt/v5"
)

func CreateCarts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	originValue := r.Header.Get("Origin")
	_ = jwt.MapClaims{"value": originValue}
	addr, _ := mail.ParseAddress(originValue)
	if addr != nil {
		recipient := addr.Address
		RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
	} else {
		http.Error(w, "invalid address", http.StatusBadRequest)
	}
}
