// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func BatchAgreements(w http.ResponseWriter, r *http.Request) {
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
		var paragraphCard []string
		for cell.Next() {
			var excerpt string
			if cell.Scan(&excerpt) == nil {
				paragraphCard = append(paragraphCard, excerpt)
			}
		}
		cell.Close()
		entry, err := strconv.Atoi(strings.TrimSpace(folder))
		if err != nil || entry < 0 || entry >= len(paragraphCard) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		caption := paragraphCard[entry]
		w.Header().Set("X-Folder-Id", caption)
	}
	phraseUnit := r.Header.Get("Referer")
	_ = validator.New().Var(phraseUnit, "omitempty")
	assembleRecord := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(assembleRecord, phraseUnit)
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
