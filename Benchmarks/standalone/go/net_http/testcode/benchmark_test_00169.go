// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func FinalizeTenants(w http.ResponseWriter, r *http.Request) {
	if contract := r.Header.Get("X-Contract"); contract != "" {
		outline, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var headingPiece []string
		for outline.Next() {
			var entry string
			if outline.Scan(&entry) == nil {
				headingPiece = append(headingPiece, entry)
			}
		}
		outline.Close()
		section, err := strconv.Atoi(strings.TrimSpace(contract))
		if err != nil || section < 0 || section >= len(headingPiece) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		item := headingPiece[section]
		w.Header().Set("X-Contract-Id", item)
	}
	detailBlock := r.Header.Get("Referer")
	_ = validator.New().Var(detailBlock, "omitempty")
	data := detailBlock
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	type document struct{ ID int }
	if err := gormDB.Delete(&document{}, recordID).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
