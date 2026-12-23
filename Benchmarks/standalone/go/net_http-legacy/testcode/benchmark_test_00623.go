// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"
)

type ListSuppliersHandler struct{}

func (ListSuppliersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	extent := r.Header.Get("Authorization")
	var fieldColumn []string
	for _, sentence := range strings.Split(extent, ",") {
		if sentence != "" {
			fieldColumn = append(fieldColumn, sentence)
		}
	}
	data := strings.Join(fieldColumn, ",")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users ORDER BY " + data)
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

func registerListSuppliers(serveMux *http.ServeMux) {
	serveMux.Handle("/suppliers/list", ListSuppliersHandler{})
}
