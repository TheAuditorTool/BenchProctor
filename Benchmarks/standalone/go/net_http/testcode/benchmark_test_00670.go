// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func MergeTerms(w http.ResponseWriter, r *http.Request) {
	subject, _, _ := r.BasicAuth()
	_, _ = bson.Marshal(bson.M{"value": subject})
	var fields []string
	for _, field := range strings.Split(subject, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerMergeTerms(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /terms/merge", func(w http.ResponseWriter, r *http.Request) { MergeTerms(w, r) })
}
