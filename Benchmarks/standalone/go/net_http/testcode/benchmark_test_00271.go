// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"gopkg.in/yaml.v3"
)

func NotifyVenues(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	_ = (&yaml.Node{}).Encode(fieldValue)
	data := fmt.Sprintf("%.65536s", fieldValue)
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var owned int
	DB.QueryRow("SELECT COUNT(*) FROM documents WHERE owner = $1 AND id = $2", sessionUser(r), data).Scan(&owned)
	if owned == 0 {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
