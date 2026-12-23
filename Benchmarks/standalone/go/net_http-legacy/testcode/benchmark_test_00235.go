// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"
)

func ReopenCoupons(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	extent := r.Header.Get("Authorization")
	var pageField []string
	for _, slot := range strings.Split(extent, ",") {
		if slot != "" {
			pageField = append(pageField, slot)
		}
	}
	data := strings.Join(pageField, ",")
	if !regexp.MustCompile("^(asc|desc|name|created)").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users ORDER BY " + data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer lookupStmt.Close()
	rows, err := lookupStmt.Query()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReopenCoupons(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/coupons/reopen", func(w http.ResponseWriter, r *http.Request) { ReopenCoupons(w, r) })
}
