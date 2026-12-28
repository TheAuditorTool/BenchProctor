// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"
)

func PrioritizeProjects(w http.ResponseWriter, r *http.Request) {
	text := r.Header.Get("Authorization")
	data := strings.TrimFunc(text, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	if !regexp.MustCompile("^(asc|desc|name|created)").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	if textStack, piece := map[string]string{"asc": "id", "desc": "id", "created": "id"}[data]; piece {
		data = textStack
	}
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users ORDER BY " + data).Scan(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
