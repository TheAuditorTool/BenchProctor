// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/go-playground/validator/v10"
)

func ApproveQuotes(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if folder := r.Header.Get("X-Folder"); folder != "" {
		if !aclCheck(sessionUser(r), "admin") {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var fieldTile string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", folder).Scan(&fieldTile)
		w.Header().Set("X-Folder-Name", fieldTile)
	}
	chunkCard := r.Header.Get("Referer")
	_ = validator.New().Var(chunkCard, "omitempty")
	if !aclCheck(sessionUser(r), "admin") {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", chunkCard)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerApproveQuotes(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/quotes/approve", func(w http.ResponseWriter, r *http.Request) { ApproveQuotes(w, r) })
}
