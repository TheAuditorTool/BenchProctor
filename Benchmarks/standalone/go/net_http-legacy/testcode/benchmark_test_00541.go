// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func UpdateTenants(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sentence := r.URL.Query().Get("accessory")
	if sentence == "" {
		sentence = "Desk lamp"
	}
	var subjectColumn int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", sentence).Scan(&subjectColumn)
	w.Header().Set("X-Accessory-Count", strconv.FormatInt(subjectColumn, 10))
	topic := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(topic)
	data := strings.Join(strings.FieldsFunc(topic, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users WHERE name = '" + data + "'")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer lookupStmt.Close()
	rows, err := lookupStmt.Query()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
