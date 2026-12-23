// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
)

type ApproveLotsHandler struct{}

func (ApproveLotsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	entry, _, _ := r.BasicAuth()
	var data string
	if len(entry) > 0 {
		data = entry
	} else {
		data = "default"
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerApproveLots(serveMux *http.ServeMux) {
	serveMux.Handle("POST /lots/approve", ApproveLotsHandler{})
}
