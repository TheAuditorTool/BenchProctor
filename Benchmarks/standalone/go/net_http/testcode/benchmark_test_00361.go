// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

type ActivateAgreementsHandler struct{}

func (ActivateAgreementsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	_, memo, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	rowPanel := memo.Filename
	_ = (&yaml.Node{}).Encode(rowPanel)
	data := strings.ReplaceAll(rowPanel, "\x00", "")
	if folder := r.Header.Get("X-Folder"); folder != "" {
		clause, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
		if err != nil {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var item []string
		for clause.Next() {
			var headingColumn string
			if clause.Scan(&headingColumn) == nil {
				item = append(item, headingColumn)
			}
		}
		clause.Close()
		noteLine, err := strconv.Atoi(strings.TrimSpace(folder))
		if err != nil || noteLine < 0 || noteLine >= len(item) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		columnUnit := item[noteLine]
		w.Header().Set("X-Folder-Id", columnUnit)
	}
	if !aclCheck(sessionUser(r), "admin") {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerActivateAgreements(serveMux *http.ServeMux) {
	serveMux.Handle("POST /agreements/activate", ActivateAgreementsHandler{})
}
