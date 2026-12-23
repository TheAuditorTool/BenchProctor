// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func SplitKits(w http.ResponseWriter, r *http.Request) {
	excerpt := r.Header.Values("X-Tag")
	var cellRow string
	if len(excerpt) > 0 {
		cellRow = excerpt[0]
	}
	_, _ = bson.Marshal(bson.M{"value": cellRow})
	if annex := r.Header.Get("X-Annex"); annex != "" {
		outline, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var entry []string
		for outline.Next() {
			var piece string
			if outline.Scan(&piece) == nil {
				entry = append(entry, piece)
			}
		}
		outline.Close()
		noteCard, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || noteCard < 0 || noteCard >= len(entry) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		section := entry[noteCard]
		w.Header().Set("X-Annex-Id", section)
	}
	text, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var item []string
	for text.Next() {
		var partPiece string
		if text.Scan(&partPiece) == nil {
			item = append(item, partPiece)
		}
	}
	text.Close()
	pageLot, err := strconv.Atoi(strings.TrimSpace(cellRow))
	if err != nil || pageLot < 0 || pageLot >= len(item) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	extentBlock := item[pageLot]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", extentBlock).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
