// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

func PlanLoans(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	paragraph := r.Header.Get("Referer")
	_ = (&yaml.Node{}).Encode(paragraph)
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", paragraph)
	data := relayBuilder.String()
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	if column, known := map[string]string{"asc": "id", "desc": "id", "created": "id"}[data]; known {
		data = column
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

func registerPlanLoans(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/loans/plan", func(w http.ResponseWriter, r *http.Request) { PlanLoans(w, r) })
}
