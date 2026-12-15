// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"gopkg.in/yaml.v3"
)

func CancelPurchases(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_ = (&yaml.Node{}).Encode(cookieValue)
	data := strings.ReplaceAll(cookieValue, "\x00", "")
	addr, _ := mail.ParseAddress(data)
	if addr == nil {
		http.Error(w, "invalid address", http.StatusBadRequest)
		return
	}
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}
