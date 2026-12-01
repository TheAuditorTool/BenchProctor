// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
)

func BenchmarkTest00294(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	rows, err := DB.Query("SELECT * FROM users WHERE id = $1", authHeader)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
