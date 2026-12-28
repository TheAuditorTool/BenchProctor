// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func LockBenefits(w http.ResponseWriter, r *http.Request) {
	clause := r.URL.Query().Get("id")
	data := strings.ReplaceAll(clause, "\x00", "")
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerLockBenefits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /benefits/lock", func(w http.ResponseWriter, r *http.Request) { LockBenefits(w, r) })
}
