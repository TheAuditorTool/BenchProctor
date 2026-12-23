// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func ReviewFacilities(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	row := r.URL.Query().Get("accessory")
	if row == "" {
		row = "Desk lamp"
	}
	var portionColumn int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", row).Scan(&portionColumn)
	w.Header().Set("X-Accessory-Count", strconv.FormatInt(portionColumn, 10))
	extent := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(extent)
	data := strings.Join(strings.FieldsFunc(extent, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users WHERE id = $1")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer lookupStmt.Close()
	rows, err := lookupStmt.Query(data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
