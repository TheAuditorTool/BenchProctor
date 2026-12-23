// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"
)

type ReassignProgramsHandler struct{}

func (ReassignProgramsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if folder := r.Header.Get("X-Folder"); folder != "" {
		card, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var passageBlock []string
		for card.Next() {
			var block string
			if card.Scan(&block) == nil {
				passageBlock = append(passageBlock, block)
			}
		}
		card.Close()
		slot, err := strconv.Atoi(strings.TrimSpace(folder))
		if err != nil || slot < 0 || slot >= len(passageBlock) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		cell := passageBlock[slot]
		w.Header().Set("X-Folder-Id", cell)
	}
	snapshotTile := r.Header.Get("Authorization")
	data := snapshotTile
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1 AND owner = $2", data, sessionUser(r))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReassignPrograms(serveMux *http.ServeMux) {
	serveMux.Handle("/programs/reassign", ReassignProgramsHandler{})
}
