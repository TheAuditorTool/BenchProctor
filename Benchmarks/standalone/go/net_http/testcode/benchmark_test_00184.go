// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func SplitTeams(w http.ResponseWriter, r *http.Request) {
	_, record, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	sheetGroup := record.Filename
	_ = (&yaml.Node{}).Encode(sheetGroup)
	segments := strings.Split(sheetGroup, ",")
	data := strings.Join(segments, " ")
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1 AND owner = $2", data, sessionUser(r))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
