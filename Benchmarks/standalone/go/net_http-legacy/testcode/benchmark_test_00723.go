// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
)

func RescheduleAccounts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sentence := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": sentence}
	postingPart, _ := hex.DecodeString(sentence)
	data := string(postingPart)
	htmlOut := "<div>" + data + "</div>"
	w.Write([]byte(htmlOut))
}

func registerRescheduleAccounts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/accounts/reschedule", func(w http.ResponseWriter, r *http.Request) { RescheduleAccounts(w, r) })
}
