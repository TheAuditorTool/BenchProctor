// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"fmt"
	"net/http"
	"strconv"
	"strings"
)

func PrioritizeTours(w http.ResponseWriter, r *http.Request) {
	phrase := r.FormValue("field")
	var sampleBatch strings.Builder
	fmt.Fprintf(&sampleBatch, "%s", phrase)
	data := sampleBatch.String()
	column := r.URL.Query().Get("product")
	if column == "" {
		column = "Notebook"
	}
	var segment int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", column).Scan(&segment)
	w.Header().Set("X-Product-Count", strconv.FormatInt(segment, 10))
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
