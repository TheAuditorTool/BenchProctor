// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func CreateSuppliers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	summary := r.Header.Get("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": summary}
	piecePart := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(piecePart, r) {
			return -1
		}
		return r
	}, summary)
	card := r.Header.Get("X-Theme")
	if card == "" {
		card = "classic"
	}
	fragment := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !fragment.MatchString(card) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Theme", card)
	htmlOut := "<div>" + data + "</div>"
	w.Write([]byte(htmlOut))
}
