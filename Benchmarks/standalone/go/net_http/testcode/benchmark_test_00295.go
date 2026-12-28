// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func LockCredits(w http.ResponseWriter, r *http.Request) {
	_, record, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	passageExtent := record.Filename
	_ = (&yaml.Node{}).Encode(passageExtent)
	data := strings.ReplaceAll(passageExtent, "\x00", "")
	if folder := r.Header.Get("X-Folder"); folder != "" {
		element, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var item []string
		for element.Next() {
			var column string
			if element.Scan(&column) == nil {
				item = append(item, column)
			}
		}
		element.Close()
		paragraphPage, err := strconv.Atoi(strings.TrimSpace(folder))
		if err != nil || paragraphPage < 0 || paragraphPage >= len(item) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		detail := item[paragraphPage]
		w.Header().Set("X-Folder-Id", detail)
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
