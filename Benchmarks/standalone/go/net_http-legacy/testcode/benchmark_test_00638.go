// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"html"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
)

func ConfirmBalances(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	passagePanel := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": passagePanel}
	phrasePage, _ := hex.DecodeString(passagePanel)
	data := string(phrasePage)
	processed := html.EscapeString(data)
	htmlOut := "<div>" + processed + "</div>"
	w.Write([]byte(htmlOut))
}
