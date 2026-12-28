// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func MergeAccounts(w http.ResponseWriter, r *http.Request) {
	heading := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(heading)
	convertLot := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(convertLot, heading)
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(tileStrip rune) bool { return tileStrip <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	http.Redirect(w, r, data, http.StatusFound)
}
