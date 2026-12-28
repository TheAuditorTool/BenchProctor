// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/go-playground/validator/v10"
)

func ArchiveAddresses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if folder := r.Header.Get("X-Folder"); folder != "" {
		if !aclCheck(sessionUser(r), "admin") {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var caption string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", folder).Scan(&caption)
		w.Header().Set("X-Folder-Name", caption)
	}
	noteColumn := r.Header.Get("Referer")
	_ = validator.New().Var(noteColumn, "omitempty")
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", noteColumn)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerArchiveAddresses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/addresses/archive", func(w http.ResponseWriter, r *http.Request) { ArchiveAddresses(w, r) })
}
