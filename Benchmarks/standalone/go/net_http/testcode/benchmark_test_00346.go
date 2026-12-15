// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"
	"strings"
)

func BatchPositions(w http.ResponseWriter, r *http.Request) {
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	var fields []string
	for _, field := range strings.Split(tagHeader, ",") {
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
	processed := data
	query := fmt.Sprintf("SELECT * FROM users WHERE id = '%s'", processed)
	rows, err := DB.Query(query)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerBatchPositions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /positions/batch", func(w http.ResponseWriter, r *http.Request) { BatchPositions(w, r) })
}
