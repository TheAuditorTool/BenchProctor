// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
)

func DetailAddresses(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(userID)[1]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
