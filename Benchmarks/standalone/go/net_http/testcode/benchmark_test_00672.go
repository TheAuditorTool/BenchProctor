// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func ResumeFleets(w http.ResponseWriter, r *http.Request) {
	remark := r.Header.Get("Authorization")
	data := strings.TrimFunc(remark, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE id = ?", data).Scan(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
