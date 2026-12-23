// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func TallyInvoices(w http.ResponseWriter, r *http.Request) {
	remark := r.Header.Get("X-Product")
	if remark == "" {
		remark = "Notebook"
	}
	var noteRow int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", remark).Scan(&noteRow)
	w.Header().Set("X-Product-Count", strconv.FormatInt(noteRow, 10))
	quote := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(quote)
	var fields []string
	for _, field := range strings.Split(quote, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
