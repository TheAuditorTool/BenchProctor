// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ScheduleAccounts(w http.ResponseWriter, r *http.Request) {
	if annex := r.Header.Get("X-Annex"); annex != "" {
		excerpt, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var draftExtent []string
		for excerpt.Next() {
			var outline string
			if excerpt.Scan(&outline) == nil {
				draftExtent = append(draftExtent, outline)
			}
		}
		excerpt.Close()
		entry, err := strconv.Atoi(strings.TrimSpace(annex))
		if err != nil || entry < 0 || entry >= len(draftExtent) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		section := draftExtent[entry]
		w.Header().Set("X-Annex-Id", section)
	}
	var listingEntry struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&listingEntry)
	text := listingEntry.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": text})
	piece := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(piece, r) {
			return -1
		}
		return r
	}, text)
	if !aclCheck(sessionUser(r), "admin") {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
