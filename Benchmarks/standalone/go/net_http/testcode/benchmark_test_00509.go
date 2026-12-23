// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func RestorePartners(w http.ResponseWriter, r *http.Request) {
	page := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(page)
	sectionUnit := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(sectionUnit, r) {
			return -1
		}
		return r
	}, page)
	var remark *string
	content := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var summary string
	if err := content.Scan(&summary); err == nil {
		remark = &summary
	}
	RespondJSON(w, http.StatusOK, map[string]string{"name": *remark})
}
