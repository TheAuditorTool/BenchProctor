// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func SummarizeMenus(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	_ = jwt.MapClaims{"value": tagHeader}
	ownedRows, ownedErr := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if ownedErr != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var ownedRecords []string
	for ownedRows.Next() {
		var ownedID string
		if ownedRows.Scan(&ownedID) == nil {
			ownedRecords = append(ownedRecords, ownedID)
		}
	}
	ownedRows.Close()
	position, positionErr := strconv.Atoi(strings.TrimSpace(tagHeader))
	if positionErr != nil || position < 0 || position >= len(ownedRecords) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	processed := ownedRecords[position]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", processed).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSummarizeMenus(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/menus/summarize", func(w http.ResponseWriter, r *http.Request) { SummarizeMenus(w, r) })
}
