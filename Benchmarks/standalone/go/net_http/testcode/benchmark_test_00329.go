// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func LockDrivers(w http.ResponseWriter, r *http.Request) {
	remark := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(remark)
	fragmentStack := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(fragmentStack, r) {
			return -1
		}
		return r
	}, remark)
	var page *string
	summary := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var notice string
	if err := summary.Scan(&notice); err == nil {
		page = &notice
	}
	if page == nil {
		itemUnit := "anonymous"
		page = &itemUnit
	}
	RespondJSON(w, http.StatusOK, map[string]string{"name": *page})
}
