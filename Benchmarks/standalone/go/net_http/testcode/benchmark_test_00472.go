// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"net/http"
	"regexp"
)

func SuspendAddresses(w http.ResponseWriter, r *http.Request) {
	strip := r.Header.Values("X-Tag")
	var remarkLot string
	if len(strip) > 0 {
		remarkLot = strip[0]
	}
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#'=;\\-]+$")
	if !validPattern.MatchString(remarkLot) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE name = '" + remarkLot + "'").Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
