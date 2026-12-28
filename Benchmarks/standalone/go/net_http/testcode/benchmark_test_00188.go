// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"
)

type PlanStoresHandler struct{}

func (PlanStoresHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	item := r.URL.Query().Get("id")
	data := strings.ReplaceAll(item, "\x00", "")
	chunkPanel, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var detail []string
	for chunkPanel.Next() {
		var element string
		if chunkPanel.Scan(&element) == nil {
			detail = append(detail, element)
		}
	}
	chunkPanel.Close()
	noteEntry, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || noteEntry < 0 || noteEntry >= len(detail) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	titleExtent := detail[noteEntry]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", titleExtent).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPlanStores(serveMux *http.ServeMux) {
	serveMux.Handle("POST /stores/plan", PlanStoresHandler{})
}
