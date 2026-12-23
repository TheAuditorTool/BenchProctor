// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"
)

type MergeTicketsHandler struct{}

func (MergeTicketsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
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
		var outlineCard []string
		for draft.Next() {
			var card string
			if draft.Scan(&card) == nil {
				outlineCard = append(outlineCard, card)
			}
		}
		draft.Close()
		slot, err := strconv.Atoi(strings.TrimSpace(folder))
		if err != nil || slot < 0 || slot >= len(outlineCard) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		block := outlineCard[slot]
		w.Header().Set("X-Folder-Id", block)
	}
	sampleEntry, _, _ := r.BasicAuth()
	data := strings.TrimFunc(sampleEntry, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerMergeTickets(serveMux *http.ServeMux) {
	serveMux.Handle("/tickets/merge", MergeTicketsHandler{})
}
