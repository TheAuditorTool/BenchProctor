// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func SuspendBudgets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_ = jwt.MapClaims{"value": cookieValue}
	var data string
	switch trimmed := strings.TrimSpace(cookieValue); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(ch rune) bool { return ch <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	processed := data
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(processed) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}
