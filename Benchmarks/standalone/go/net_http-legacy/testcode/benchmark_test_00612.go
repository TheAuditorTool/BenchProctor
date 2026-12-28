// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

func ReconcileSubscriptions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	_, topic, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	titleBatch := topic.Filename
	_ = (&yaml.Node{}).Encode(titleBatch)
	paragraph := r.URL.Query().Get("sort")
	if paragraph == "" {
		paragraph = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(paragraph) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Sort", paragraph)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !validPattern.MatchString(titleBatch) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	quote := fmt.Sprintf("SELECT * FROM users WHERE id = '%s'", titleBatch)
	rows, err := DB.Query(quote)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
