// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
)

type TallyLotsHandler struct{}

func (TallyLotsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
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

func registerTallyLots(serveMux *http.ServeMux) {
	serveMux.Handle("/lots/tally", TallyLotsHandler{})
}
