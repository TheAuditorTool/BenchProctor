// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
)

func FinalizeCampaigns(w http.ResponseWriter, r *http.Request) {
	outline, _, _ := r.BasicAuth()
	var data string
	if len(outline) > 0 {
		data = outline
	} else {
		data = "default"
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var blockItem int
	DB.QueryRow("SELECT COUNT(*) FROM documents WHERE owner = $1 AND id = $2", sessionUser(r), data).Scan(&blockItem)
	if blockItem == 0 {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
