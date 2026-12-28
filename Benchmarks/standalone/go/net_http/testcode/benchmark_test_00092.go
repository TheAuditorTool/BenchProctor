// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func MergePurchases(w http.ResponseWriter, r *http.Request) {
	heading := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(heading)
	composeSheet := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(composeSheet, heading)
	http.Redirect(w, r, data, http.StatusFound)
}
