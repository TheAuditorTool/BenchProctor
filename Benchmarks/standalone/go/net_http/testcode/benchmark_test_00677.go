// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ResumeVendorsHandler struct{}

func (ResumeVendorsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	piece := r.Header.Values("X-Tag")
	var panelRecord string
	if len(piece) > 0 {
		panelRecord = piece[0]
	}
	_, _ = bson.Marshal(bson.M{"value": panelRecord})
	item := strings.Split(panelRecord, ",")
	for i, entry := range item {
		item[i] = strings.TrimSpace(entry)
	}
	data := strings.Join(item, ",")
	excerpt, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var portionPiece []string
	for excerpt.Next() {
		var text string
		if excerpt.Scan(&text) == nil {
			portionPiece = append(portionPiece, text)
		}
	}
	excerpt.Close()
	outline, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || outline < 0 || outline >= len(portionPiece) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	section := portionPiece[outline]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(section)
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

func registerResumeVendors(serveMux *http.ServeMux) {
	serveMux.Handle("POST /vendors/resume", ResumeVendorsHandler{})
}
