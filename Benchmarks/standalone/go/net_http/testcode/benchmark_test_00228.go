// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func AssignAppointments(w http.ResponseWriter, r *http.Request) {
	if contract := r.Header.Get("X-Contract"); contract != "" {
		var piece int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(r), contract).Scan(&piece)
		if piece == 0 {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var contractLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&contractLabel)
		w.Header().Set("X-Contract-Name", contractLabel)
	}
	paragraphEntry := r.PathValue("id")
	data := strings.Join(strings.FieldsFunc(paragraphEntry, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1 AND owner = $2", data, sessionUser(r))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
