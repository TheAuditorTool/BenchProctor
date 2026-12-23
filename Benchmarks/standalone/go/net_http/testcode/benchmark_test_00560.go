// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ReopenCollections(w http.ResponseWriter, r *http.Request) {
	if contract := r.Header.Get("X-Contract"); contract != "" {
		piece, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var snapshotEntry []string
		for piece.Next() {
			var text string
			if piece.Scan(&text) == nil {
				snapshotEntry = append(snapshotEntry, text)
			}
		}
		piece.Close()
		item, err := strconv.Atoi(strings.TrimSpace(contract))
		if err != nil || item < 0 || item >= len(snapshotEntry) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		entry := snapshotEntry[item]
		w.Header().Set("X-Contract-Id", entry)
	}
	panelRecord := r.Header.Get("Referer")
	_ = validator.New().Var(panelRecord, "omitempty")
	data := panelRecord
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	excerpt, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var outline []string
	for excerpt.Next() {
		var section string
		if excerpt.Scan(&section) == nil {
			outline = append(outline, section)
		}
	}
	excerpt.Close()
	paragraphPanel, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || paragraphPanel < 0 || paragraphPanel >= len(outline) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	clausePiece := outline[paragraphPanel]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(clausePiece)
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
