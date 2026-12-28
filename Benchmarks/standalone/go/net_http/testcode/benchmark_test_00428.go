// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"net/http"
)

func PrioritizeAccounts(w http.ResponseWriter, r *http.Request) {
	outlineUnit := r.Header.Values("X-Tag")
	var noteCard string
	if len(outlineUnit) > 0 {
		noteCard = outlineUnit[0]
	}
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE id = $1", noteCard).Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
