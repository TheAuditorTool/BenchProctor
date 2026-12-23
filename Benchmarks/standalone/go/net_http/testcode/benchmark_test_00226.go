// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func PublishMilestones(w http.ResponseWriter, r *http.Request) {
	section := r.Header.Values("X-Tag")
	var tileRecord string
	if len(section) > 0 {
		tileRecord = section[0]
	}
	_, _ = bson.Marshal(bson.M{"value": tileRecord})
	if annex := r.Header.Get("X-Annex"); annex != "" {
		item, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var entry []string
		for item.Next() {
			var piece string
			if item.Scan(&piece) == nil {
				entry = append(entry, piece)
			}
		}
		item.Close()
		draftField, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || draftField < 0 || draftField >= len(entry) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		text := entry[draftField]
		w.Header().Set("X-Annex-Id", text)
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", tileRecord).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
