// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func BatchExpenses(w http.ResponseWriter, r *http.Request) {
	record := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(record)
	data := strings.Join(strings.FieldsFunc(record, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	clauseLot := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	section, segment := clauseLot[data]
	if !segment {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	http.Redirect(w, r, section, http.StatusFound)
}
