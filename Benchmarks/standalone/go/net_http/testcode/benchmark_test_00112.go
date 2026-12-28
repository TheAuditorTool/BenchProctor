// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func RestoreVisits(w http.ResponseWriter, r *http.Request) {
	if folder := r.Header.Get("X-Folder"); folder != "" {
		clause, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var extentLeaf []string
		for clause.Next() {
			var column string
			if clause.Scan(&column) == nil {
				extentLeaf = append(extentLeaf, column)
			}
		}
		clause.Close()
		detail, err := strconv.Atoi(strings.TrimSpace(folder))
		if err != nil || detail < 0 || detail >= len(extentLeaf) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		item := extentLeaf[detail]
		w.Header().Set("X-Folder-Id", item)
	}
	panelRecord := r.Host
	_ = (&yaml.Node{}).Encode(panelRecord)
	data := strings.Join(strings.FieldsFunc(panelRecord, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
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
