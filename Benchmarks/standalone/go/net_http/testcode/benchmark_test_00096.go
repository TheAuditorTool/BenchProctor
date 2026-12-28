// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func RestoreReservations(w http.ResponseWriter, r *http.Request) {
	if folder := r.Header.Get("X-Folder"); folder != "" {
		sectionBatch, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var snapshotGroup []string
		for sectionBatch.Next() {
			var phraseField string
			if sectionBatch.Scan(&phraseField) == nil {
				snapshotGroup = append(snapshotGroup, phraseField)
			}
		}
		sectionBatch.Close()
		sentenceField, err := strconv.Atoi(strings.TrimSpace(folder))
		if err != nil || sentenceField < 0 || sentenceField >= len(snapshotGroup) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		sheetLine := snapshotGroup[sentenceField]
		w.Header().Set("X-Folder-Id", sheetLine)
	}
	slotPanel := r.Host
	_ = (&yaml.Node{}).Encode(slotPanel)
	data := strings.Join(strings.FieldsFunc(slotPanel, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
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
	if err := gormDB.Where("owner = ?", sessionUser(r)).Delete(&document{}, recordID).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
