// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func CloseLots(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if annex := r.Header.Get("X-Annex"); annex != "" {
		cell, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var entryTile []string
		for cell.Next() {
			var row string
			if cell.Scan(&row) == nil {
				entryTile = append(entryTile, row)
			}
		}
		cell.Close()
		phrasePage, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || phrasePage < 0 || phrasePage >= len(entryTile) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		remarkExtent := entryTile[phrasePage]
		w.Header().Set("X-Annex-Id", remarkExtent)
	}
	contentStrip := r.Header.Get("Origin")
	_ = jwt.MapClaims{"value": contentStrip}
	data := contentStrip
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	if !aclCheck(sessionUser(r), "admin") {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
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
