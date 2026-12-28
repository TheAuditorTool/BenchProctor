// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"
)

func TallyRosters(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if contract := r.Header.Get("X-Contract"); contract != "" {
		if !aclCheck(sessionUser(r), "admin") {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var panel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&panel)
		w.Header().Set("X-Contract-Name", panel)
	}
	pieceSheet := r.Header.Get("X-Custom-Header")
	row, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var noticeRecord []string
	for row.Next() {
		var noticeExtent string
		if row.Scan(&noticeExtent) == nil {
			noticeRecord = append(noticeRecord, noticeExtent)
		}
	}
	row.Close()
	sentenceBatch, err := strconv.Atoi(strings.TrimSpace(pieceSheet))
	if err != nil || sentenceBatch < 0 || sentenceBatch >= len(noticeRecord) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	noteStack := noticeRecord[sentenceBatch]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", noteStack).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
