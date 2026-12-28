// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

func CloseShipments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	_, chunk, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	fragmentRecord := chunk.Filename
	_ = (&yaml.Node{}).Encode(fragmentRecord)
	memo := r.URL.Query().Get("sort")
	if memo == "" {
		memo = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(memo) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Sort", memo)
	paragraph := fmt.Sprintf("SELECT * FROM users WHERE id = '%s'", fragmentRecord)
	rows, err := DB.Query(paragraph)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
