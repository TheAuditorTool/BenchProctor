// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func HoldArticles(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	fragment := r.Header.Get("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": fragment}
	draftPanel := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(draftPanel, r) {
			return -1
		}
		return r
	}, fragment)
	posting := r.Header.Get("X-Theme")
	if posting == "" {
		posting = "classic"
	}
	card := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !card.MatchString(posting) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Theme", posting)
	processed := html.EscapeString(data)
	htmlOut := "<div>" + processed + "</div>"
	w.Write([]byte(htmlOut))
}
