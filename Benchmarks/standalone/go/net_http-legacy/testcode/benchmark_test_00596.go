// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"
)

func DetailCourses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cell := r.Header.Get("X-Custom-Header")
	var data string
	switch rowPiece := strings.TrimSpace(cell); {
	case rowPiece == "":
		data = ""
	case len(rowPiece) > 65536:
		data = rowPiece[:65536]
	default:
		data = rowPiece
	}
	heading, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var draft []string
	for heading.Next() {
		var block string
		if heading.Scan(&block) == nil {
			draft = append(draft, block)
		}
	}
	heading.Close()
	headingSheet, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || headingSheet < 0 || headingSheet >= len(draft) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	slot := draft[headingSheet]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", slot)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
