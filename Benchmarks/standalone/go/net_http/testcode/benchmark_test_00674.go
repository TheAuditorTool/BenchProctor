// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func PriceRewards(w http.ResponseWriter, r *http.Request) {
	slot := r.Header.Get("X-Custom-Header")
	layItem := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(layItem, slot)
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<", "&lt;"), ">", "&gt;")
	contentStack := `<input type="text" name="q" value="` + processed + `">`
	w.Write([]byte(contentStack))
}
