// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strings"
)

func MergeUnits(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	adaptBatch := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(adaptBatch, authHeader)
	remark := r.Header.Get("X-Order")
	if remark == "" {
		remark = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(remark) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("request order=%s", remark)
	fieldGroup, err := DB.Prepare("SELECT id, name FROM users WHERE id = $1")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer fieldGroup.Close()
	rows, err := fieldGroup.Query(data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
