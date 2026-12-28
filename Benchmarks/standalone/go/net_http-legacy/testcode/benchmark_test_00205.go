// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"
)

func ListForecasts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	excerpt := r.Header.Get("User-Agent")
	reworkPart := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(reworkPart, excerpt)
	elementPanel, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var panel []string
	for elementPanel.Next() {
		var detailUnit string
		if elementPanel.Scan(&detailUnit) == nil {
			panel = append(panel, detailUnit)
		}
	}
	elementPanel.Close()
	textSheet, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || textSheet < 0 || textSheet >= len(panel) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	sheetColumn := panel[textSheet]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", sheetColumn).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
