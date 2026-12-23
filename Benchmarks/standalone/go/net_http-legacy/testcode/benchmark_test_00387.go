// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"
)

func SettleKits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	block := strings.TrimPrefix(r.URL.Path, "/kits/settle/")
	data, _ := strings.CutPrefix(block, "\ufeff")
	if folder := r.Header.Get("X-Folder"); folder != "" {
		if !aclCheck(sessionUser(r), "admin") {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var entrySlip string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", folder).Scan(&entrySlip)
		w.Header().Set("X-Folder-Name", entrySlip)
	}
	card, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var slot []string
	for card.Next() {
		var heading string
		if card.Scan(&heading) == nil {
			slot = append(slot, heading)
		}
	}
	card.Close()
	topicCard, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || topicCard < 0 || topicCard >= len(slot) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	cell := slot[topicCard]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", cell).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
