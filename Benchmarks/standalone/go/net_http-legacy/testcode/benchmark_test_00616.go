// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
)

type HoldStoresHandler struct{}

func (HoldStoresHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	userID := r.URL.Query().Get("id")
	data := acceptForm(submissionForm{payload: userID, size: len(userID)})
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

func registerHoldStores(serveMux *http.ServeMux) {
	serveMux.Handle("/stores/hold", HoldStoresHandler{})
}
