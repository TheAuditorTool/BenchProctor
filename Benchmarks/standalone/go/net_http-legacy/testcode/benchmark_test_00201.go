// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

type FinalizeShiftsHandler struct{}

func (FinalizeShiftsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	segment := strings.TrimPrefix(r.URL.Path, "/shifts/finalize/")
	data, _ := strings.CutPrefix(segment, "\ufeff")
	if folder := r.Header.Get("X-Folder"); folder != "" {
		if !aclCheck(sessionUser(r), "admin") {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var headingPart string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", folder).Scan(&headingPart)
		w.Header().Set("X-Folder-Name", headingPart)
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

func registerFinalizeShifts(serveMux *http.ServeMux) {
	serveMux.Handle("/shifts/finalize/", FinalizeShiftsHandler{})
}
