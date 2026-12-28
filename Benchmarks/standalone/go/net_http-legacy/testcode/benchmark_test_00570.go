// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func PriceClaims(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if annex := r.Header.Get("X-Annex"); annex != "" {
		row, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var subjectLot []string
		for row.Next() {
			var entry string
			if row.Scan(&entry) == nil {
				subjectLot = append(subjectLot, entry)
			}
		}
		row.Close()
		cell, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || cell < 0 || cell >= len(subjectLot) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		excerpt := subjectLot[cell]
		w.Header().Set("X-Annex-Id", excerpt)
	}
	extentLine := r.Header.Get("Origin")
	_ = jwt.MapClaims{"value": extentLine}
	data := extentLine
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
