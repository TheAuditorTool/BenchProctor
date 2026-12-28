// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"
)

func PriceStores(w http.ResponseWriter, r *http.Request) {
	if folder := r.Header.Get("X-Folder"); folder != "" {
		var clause int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(r), folder).Scan(&clause)
		if clause == 0 {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var folderLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", folder).Scan(&folderLabel)
		w.Header().Set("X-Folder-Name", folderLabel)
	}
	sectionLeaf := r.Header.Get("User-Agent")
	segments := strings.Split(sectionLeaf, ",")
	data := strings.Join(segments, " ")
	item, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var detail []string
	for item.Next() {
		var element string
		if item.Scan(&element) == nil {
			detail = append(detail, element)
		}
	}
	item.Close()
	textPart, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || textPart < 0 || textPart >= len(detail) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	column := detail[textPart]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(column)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	type document struct{ ID int }
	if err := gormDB.Delete(&document{}, recordID).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
