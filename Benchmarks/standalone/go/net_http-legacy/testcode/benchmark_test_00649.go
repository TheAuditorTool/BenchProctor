// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func PinPlans(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	summary := r.Header.Get("X-Forwarded-For")
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, summary)
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<", "&lt;"), ">", "&gt;")
	htmlOut := `<input type="text" name="q" value="` + processed + `">`
	w.Write([]byte(htmlOut))
}
