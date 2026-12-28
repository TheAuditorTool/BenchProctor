// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func SettleTimesheets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if folder := r.Header.Get("X-Folder"); folder != "" {
		cell, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var entryLot []string
		for cell.Next() {
			var panel string
			if cell.Scan(&panel) == nil {
				entryLot = append(entryLot, panel)
			}
		}
		cell.Close()
		row, err := strconv.Atoi(strings.TrimSpace(folder))
		if err != nil || row < 0 || row >= len(entryLot) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		entry := entryLot[row]
		w.Header().Set("X-Folder-Id", entry)
	}
	blockBatch := r.Header.Get("Referer")
	_ = validator.New().Var(blockBatch, "omitempty")
	reworkTile := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(reworkTile, blockBatch)
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var quoteGroup int
	DB.QueryRow("SELECT COUNT(*) FROM documents WHERE owner = $1 AND id = $2", sessionUser(r), data).Scan(&quoteGroup)
	if quoteGroup == 0 {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
