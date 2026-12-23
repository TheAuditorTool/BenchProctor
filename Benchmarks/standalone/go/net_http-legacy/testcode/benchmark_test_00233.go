// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"
)

func SummarizeKits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if folder := r.Header.Get("X-Folder"); folder != "" {
		draft, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var topicGroup []string
		for draft.Next() {
			var slot string
			if draft.Scan(&slot) == nil {
				topicGroup = append(topicGroup, slot)
			}
		}
		draft.Close()
		heading, err := strconv.Atoi(strings.TrimSpace(folder))
		if err != nil || heading < 0 || heading >= len(topicGroup) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		segment := topicGroup[heading]
		w.Header().Set("X-Folder-Id", segment)
	}
	sentenceItem, _, _ := r.BasicAuth()
	data := strings.TrimFunc(sentenceItem, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var card int
	DB.QueryRow("SELECT COUNT(*) FROM documents WHERE owner = $1 AND id = $2", sessionUser(r), data).Scan(&card)
	if card == 0 {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
